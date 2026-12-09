import { describe, expect, it, beforeEach, vi } from "vitest";
import {
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  getRecognitionLocale,
  cleanTextForSpeech,
  selectBestVoice,
  speakText,
  stopSpeech,
} from "../src/lib/assistant-speech";
import { ASSISTANT_UI_TEXT, type SupportedLanguage } from "../src/data/assistantKnowledge";

describe("SATARK Saathi — Voice Input & Spoken Responses", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe("Feature Detection", () => {
    it("detects speech recognition when available or unavailable", () => {
      // Missing
      (globalThis as any).window = {};
      expect(isSpeechRecognitionSupported()).toBe(false);

      // Standard SpeechRecognition
      (globalThis as any).window = { SpeechRecognition: class {} };
      expect(isSpeechRecognitionSupported()).toBe(true);

      // Webkit prefix
      (globalThis as any).window = { webkitSpeechRecognition: class {} };
      expect(isSpeechRecognitionSupported()).toBe(true);
    });

    it("detects speech synthesis when available or unavailable", () => {
      // Missing
      (globalThis as any).window = {};
      expect(isSpeechSynthesisSupported()).toBe(false);

      // Available
      (globalThis as any).window = {
        speechSynthesis: { speak: vi.fn(), cancel: vi.fn(), getVoices: () => [] },
        SpeechSynthesisUtterance: class {},
      };
      expect(isSpeechSynthesisSupported()).toBe(true);
    });
  });

  describe("Recognition Locale Mapping", () => {
    it("maps languages to their proper Indian locale codes", () => {
      expect(getRecognitionLocale("english")).toBe("en-IN");
      expect(getRecognitionLocale("hindi")).toBe("hi-IN");
      expect(getRecognitionLocale("marathi")).toBe("mr-IN");
    });
  });

  describe("Text Cleaning for Natural Speech & Sensitive Redaction", () => {
    it("removes markdown formatting, headers, and bullet points", () => {
      const raw = "• **0–20 (SAFE):** Ordinary conversations.\n• **21–49 (SPAM):** Ambiguous urgency.";
      const cleaned = cleanTextForSpeech(raw);
      expect(cleaned).not.toContain("**");
      expect(cleaned).not.toContain("•");
      expect(cleaned).toContain("0–20 (SAFE): Ordinary conversations");
    });

    it("replaces URLs with 'link' so screen readers and TTS do not read gibberish", () => {
      const raw = "Report online at https://cybercrime.gov.in/ or call 1930.";
      const cleaned = cleanTextForSpeech(raw);
      expect(cleaned).not.toContain("https://cybercrime.gov.in/");
      expect(cleaned).toContain("Report online at link or call 1930.");
    });

    it("strips out redacted sensitive content so credentials are never spoken aloud", () => {
      const raw = "Here is your saved message: [REDACTED SENSITIVE DATA] was received.";
      const cleaned = cleanTextForSpeech(raw);
      expect(cleaned).not.toContain("[REDACTED SENSITIVE DATA]");
      expect(cleaned).toBe("Here is your saved message: was received.");
    });
  });

  describe("Voice Selection Strategy", () => {
    const mockVoices: any[] = [
      { name: "Google UK English Female", lang: "en-GB", default: false },
      { name: "Google US English", lang: "en-US", default: true },
      { name: "Google हिन्दी", lang: "hi-IN", default: false },
      { name: "Google मराठी", lang: "mr-IN", default: false },
    ];

    it("selects Hindi voice when available", () => {
      const selected = selectBestVoice(mockVoices, "hindi");
      expect(selected?.lang).toBe("hi-IN");
    });

    it("selects Marathi voice when available", () => {
      const selected = selectBestVoice(mockVoices, "marathi");
      expect(selected?.lang).toBe("mr-IN");
    });

    it("falls back to Hindi voice for Marathi when Marathi voice is absent", () => {
      const withoutMarathi = mockVoices.filter((v) => v.lang !== "mr-IN");
      const selected = selectBestVoice(withoutMarathi, "marathi");
      expect(selected?.lang).toBe("hi-IN");
    });

    it("selects English voice when requested", () => {
      const selected = selectBestVoice(mockVoices, "english");
      expect(selected?.lang).toMatch(/en/);
    });
  });

  describe("Speech Synthesis Execution & Cancellation", () => {
    it("calls window.speechSynthesis.speak with an utterance and calm rate", () => {
      const speakMock = vi.fn();
      const cancelMock = vi.fn();

      class MockUtterance {
        text: string;
        lang: string = "";
        rate: number = 1;
        pitch: number = 1;
        voice: any = null;
        constructor(text: string) {
          this.text = text;
        }
      }

      (globalThis as any).window = {
        speechSynthesis: {
          speak: speakMock,
          cancel: cancelMock,
          getVoices: () => [{ name: "hi-IN voice", lang: "hi-IN" }],
        },
        SpeechSynthesisUtterance: MockUtterance,
      };

      const result = speakText("नमस्ते, मैं आपकी सहायता करूँगा।", "hindi");
      expect(cancelMock).toHaveBeenCalled();
      expect(speakMock).toHaveBeenCalled();
      expect(result).not.toBeNull();
      expect(result?.rate).toBe(0.90);
      expect(result?.pitch).toBe(1.0);
    });

    it("stops speech via stopSpeech()", () => {
      const cancelMock = vi.fn();
      (globalThis as any).window = {
        speechSynthesis: {
          cancel: cancelMock,
        },
      };

      stopSpeech();
      expect(cancelMock).toHaveBeenCalled();
    });
  });

  describe("Localization of Speech UI Controls", () => {
    const languages: SupportedLanguage[] = ["english", "hindi", "marathi"];

    for (const lang of languages) {
      it(`provides complete speech UI strings in ${lang}`, () => {
        expect(ASSISTANT_UI_TEXT.micButtonLabel[lang].length).toBeGreaterThan(5);
        expect(ASSISTANT_UI_TEXT.micListening[lang].length).toBeGreaterThan(5);
        expect(ASSISTANT_UI_TEXT.micPermissionDenied[lang].length).toBeGreaterThan(15);
        expect(ASSISTANT_UI_TEXT.micUnsupported[lang].length).toBeGreaterThan(15);
        expect(ASSISTANT_UI_TEXT.micNoSpeech[lang].length).toBeGreaterThan(10);
        expect(ASSISTANT_UI_TEXT.micError[lang].length).toBeGreaterThan(10);
        expect(ASSISTANT_UI_TEXT.speakerEnable[lang].length).toBeGreaterThan(5);
        expect(ASSISTANT_UI_TEXT.speakerDisable[lang].length).toBeGreaterThan(5);
        expect(ASSISTANT_UI_TEXT.replayAudio[lang].length).toBeGreaterThan(3);
        expect(ASSISTANT_UI_TEXT.stopAudio[lang].length).toBeGreaterThan(3);
        expect(ASSISTANT_UI_TEXT.speechPrivacyNotice[lang].length).toBeGreaterThan(20);
      });
    }
  });
});
