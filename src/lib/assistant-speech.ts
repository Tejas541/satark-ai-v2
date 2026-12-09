// SATARK Saathi — Native Web Speech API Integration
import type { SupportedLanguage } from "@/data/assistantKnowledge";

// Check if browser supports Web Speech API speech recognition
export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition
  );
}

// Check if browser supports SpeechSynthesis
export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(
    window.speechSynthesis &&
    typeof (window as any).SpeechSynthesisUtterance !== "undefined"
  );
}

// Get appropriate speech recognition locale code
export function getRecognitionLocale(lang: SupportedLanguage): string {
  switch (lang) {
    case "hindi":
      return "hi-IN";
    case "marathi":
      return "mr-IN";
    case "english":
    default:
      return "en-IN";
  }
}

// Prepare text for speech synthesis by removing markdown artifacts,
// URLs, and sensitive credentials
export function cleanTextForSpeech(text: string): string {
  if (!text) return "";

  // Remove redaction notices
  if (text.includes("[REDACTED SENSITIVE DATA]")) {
    text = text.replace(/\[REDACTED SENSITIVE DATA\]/g, "");
  }

  // Strip sensitive credentials if unredacted
  text = text
    .replace(/\b(?:\d[ -]?){15,16}\b/g, "")
    .replace(/\b(?:otp|pin|cvv|password|passcode)[:\s=]+[a-zA-Z0-9]{4,10}\b/gi, "")
    .replace(/\b(?:my\s+(?:otp|pin|password)\s+is\s+)[a-zA-Z0-9]+\b/gi, "");

  return (
    text
      // Remove URLs or replace with "link"
      .replace(/https?:\/\/[^\s]+/g, "link")
      // Remove markdown bold/italics
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/_([^_]+)_/g, "$1")
      // Remove bullet symbols
      .replace(/^[•\-\*]\s+/gm, "")
      // Remove header markers
      .replace(/^#{1,6}\s+/gm, "")
      // Clean duplicate whitespace
      .replace(/\n{2,}/g, ". ")
      .replace(/\n/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim()
  );
}

// Select best matching voice for the target language
export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: SupportedLanguage
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const targetCode = getRecognitionLocale(lang);
  const langPrefix = targetCode.split("-")[0].toLowerCase();

  // Prefer Microsoft Kalpana for Hindi when available locally
  if (lang === "hindi") {
    const preferredVoice = voices.find(
      (v) =>
        v.name.toLowerCase().includes("kalpana") &&
        v.lang.toLowerCase().startsWith("hi") &&
        v.localService
    );

    if (preferredVoice) return preferredVoice;
  }

  // 1. Exact language match
  const exact = voices.find(
    (v) =>
      v.lang &&
      v.lang.toLowerCase().replace("_", "-") ===
        targetCode.toLowerCase()
  );

  if (exact) return exact;

  // 2. Language prefix match
  const prefixMatch = voices.find(
    (v) =>
      v.lang &&
      v.lang.toLowerCase().startsWith(langPrefix)
  );

  if (prefixMatch) return prefixMatch;

  // 3. Marathi fallback when native Marathi voice is unavailable
  if (lang === "marathi") {
    const hindiVoice = voices.find(
      (v) =>
        v.lang &&
        v.lang.toLowerCase().startsWith("hi")
    );

    if (hindiVoice) return hindiVoice;
  }

  // 4. Default system voice
  const defaultVoice = voices.find((v) => v.default);

  if (defaultVoice) return defaultVoice;

  // 5. Fallback to first available voice
  return voices[0] || null;
}

// Speak text using browser speech synthesis
export function speakText(
  text: string,
  lang: SupportedLanguage,
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
  }
): SpeechSynthesisUtterance | null {
  if (!isSpeechSynthesisSupported()) {
    options?.onError?.(
      new Error("Speech synthesis not supported")
    );
    return null;
  }

  const cleaned = cleanTextForSpeech(text);

  if (!cleaned) {
    options?.onEnd?.();
    return null;
  }

  try {
    // Cancel any ongoing speech first
    window.speechSynthesis.cancel();

    const UtteranceClass =
      (typeof window !== "undefined" &&
        (window as any).SpeechSynthesisUtterance) ||
      (typeof globalThis !== "undefined" &&
        (globalThis as any).SpeechSynthesisUtterance);

    if (!UtteranceClass) {
      options?.onError?.(
        new Error("SpeechSynthesisUtterance unavailable")
      );
      return null;
    }

    const utterance = new UtteranceClass(cleaned);
    const voices = window.speechSynthesis.getVoices();
    const voice = selectBestVoice(voices, lang);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = getRecognitionLocale(lang);
    }

    // Set language-specific speech pace
    utterance.rate = lang === "hindi" ? 0.90 : 0.95;
    utterance.pitch = 1.0;

    if (options?.onStart) {
      utterance.onstart = options.onStart;
    }

    if (options?.onEnd) {
      utterance.onend = options.onEnd;
    }

    if (options?.onError) {
      utterance.onerror = options.onError;
    }

    window.speechSynthesis.speak(utterance);

    return utterance;
  } catch (err) {
    console.warn(
      "[SATARK Saathi Speech] Synthesis error:",
      err
    );

    options?.onError?.(err);

    return null;
  }
}

// Stop any currently ongoing speech
export function stopSpeech(): void {
  if (
    typeof window !== "undefined" &&
    window.speechSynthesis
  ) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      // Ignore cancellation exceptions
    }
  }
}