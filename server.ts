import "dotenv/config";
import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "./server/routers";
import { createContext } from "./server/_core/context";
import { registerOAuthRoutes } from "./server/_core/oauth";
import { registerStorageProxy } from "./server/_core/storageProxy";
import { analyzeSuspiciousText } from "./server/scam-analysis";
import { transcribeAudio } from "./server/_core/voiceTranscription";
import { handleAssistantChat } from "./server/assistant";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.set("trust proxy", 1);

  // In-memory rate limiter to prevent API abuse with auto-pruning
  const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
  function isRateLimited(key: string, limit: number, windowMs: number): boolean {
    const now = Date.now();
    if (rateLimitMap.size > 2000) {
      for (const [k, v] of rateLimitMap.entries()) {
        if (v.resetAt <= now) rateLimitMap.delete(k);
      }
    }
    const entry = rateLimitMap.get(key);
    if (!entry || entry.resetAt <= now) {
      rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
      return false;
    }
    if (entry.count >= limit) return true;
    entry.count++;
    return false;
  }

  app.use((req, res, next) => {
    const origin = req.headers.origin;
    const host = req.headers.host;
    const isAllowedOrigin = !origin ||
      origin.includes("localhost") ||
      origin.includes("127.0.0.1") ||
      (typeof host === "string" && origin.includes(host));

    if (origin) {
      res.header("Access-Control-Allow-Origin", isAllowedOrigin ? origin : "null");
    }
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    );
    if (isAllowedOrigin) {
      res.header("Access-Control-Allow-Credentials", "true");
    }

    if (req.method === "OPTIONS") {
      res.sendStatus(200);
      return;
    }
    next();
  });

  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ limit: "25mb", extended: true }));

  // Gracefully handle malformed JSON to prevent stack trace leaks
  app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err instanceof SyntaxError && "body" in err) {
      return res.status(400).json({ error: "Invalid JSON payload in request." });
    }
    next(err);
  });

  registerStorageProxy(app);
  registerOAuthRoutes(app);

  // Health endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: Date.now() });
  });

  // REST endpoints for direct convenience
  app.post("/api/analyze", async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "client";
      if (isRateLimited(`analyze:${clientIp}`, 60, 60_000)) {
        return res.status(429).json({ error: "Too many requests. Please slow down and try again shortly." });
      }

      const { content, language } = req.body;
      if (!content || typeof content !== "string" || content.trim().length < 6) {
        return res.status(400).json({ error: "Add a little more text to check." });
      }
      if (content.length > 5000) {
        return res.status(400).json({ error: "Keep the check under 5,000 characters." });
      }
      const lang = ["hindi", "marathi", "english"].includes(language) ? language : "english";
      const result = await analyzeSuspiciousText(content, lang);
      return res.json(result);
    } catch (err: any) {
      console.error("[API] /api/analyze error:", err);
      return res.status(500).json({ error: "Failed to analyze message. Please try again later." });
    }
  });

  app.post("/api/assistant/chat", async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "client";
      if (isRateLimited(`assistant:${clientIp}`, 60, 60_000)) {
        return res.status(429).json({ error: "Too many requests. Please slow down and try again shortly." });
      }

      const { message, language, history } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required." });
      }
      if (message.length > 1000) {
        return res.status(400).json({ error: "Message exceeds maximum length (1,000 characters)." });
      }

      const lang = ["hindi", "marathi", "english"].includes(language) ? language : "english";
      const result = await handleAssistantChat({ message, language: lang, history });
      return res.json(result);
    } catch (err: any) {
      console.error("[API] /api/assistant/chat error:", err);
      return res.status(500).json({ error: "Assistant service temporarily unavailable. Please try again later." });
    }
  });

  app.post("/api/transcribe-and-analyze", async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "client";
      if (isRateLimited(`audio:${clientIp}`, 15, 60_000)) {
        return res.status(429).json({ error: "Too many audio requests. Please slow down and try again shortly." });
      }

      const { audioBase64, mimeType, speechLanguage, analysisLanguage } = req.body;
      if (!audioBase64 || typeof audioBase64 !== "string" || !mimeType || typeof mimeType !== "string") {
        return res.status(400).json({ error: "Audio data is required" });
      }
      if (audioBase64.length > 17_000_000) {
        return res.status(400).json({ error: "Audio payload exceeds maximum size" });
      }
      const transcription = await transcribeAudio({
        audioUrl: `data:${mimeType};base64,${audioBase64}`,
        language: speechLanguage || "en",
        prompt: "Transcribe a suspicious call recording accurately. Preserve any phone numbers, OTP, KYC, UPI, money amounts, website links, and names.",
      });

      if ("error" in transcription) {
        return res.status(400).json({
          success: false,
          message: "We could not transcribe that recording. Try a shorter, clearer audio file and try again.",
        });
      }

      const lang = ["hindi", "marathi", "english"].includes(analysisLanguage) ? analysisLanguage : "english";
      const analysis = await analyzeSuspiciousText(transcription.text, lang);
      return res.json({ success: true, transcript: transcription.text, analysis });
    } catch (err: any) {
      console.error("[API] /api/transcribe-and-analyze error:", err);
      return res.status(500).json({ error: "Audio processing failed. Please try again later." });
    }
  });

  // Mount tRPC router with rate limiting
  app.use(
    "/api/trpc",
    (req, res, next) => {
      const clientIp = req.ip || req.socket.remoteAddress || "client";
      if (isRateLimited(`trpc:${clientIp}`, 120, 60_000)) {
        return res.status(429).json({ error: "Too many requests. Please slow down and try again shortly." });
      }
      next();
    },
    createExpressMiddleware({
      router: appRouter,
      createContext,
    }),
  );

  // Mount Vite or serve static assets
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist/client");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const port = parseInt(process.env.PORT || "3000", 10);
  server.listen(port, "0.0.0.0", () => {
    console.log(`[Satark AI] server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch(console.error);
