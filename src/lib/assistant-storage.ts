// SATARK Saathi — Versioned Local Chat History Storage
import type { SupportedLanguage } from "@/data/assistantKnowledge";

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  action?: {
    tab: "check" | "learn" | "report" | "history" | "about";
    buttonText: string;
  };
  timestamp: number;
}

export interface AssistantSavedChat {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  language: SupportedLanguage;
  messages: AssistantMessage[];
  hasRedactedSensitiveData?: boolean;
}

export const ASSISTANT_STORAGE_KEY = "satark_saathi_chats_v1";

/**
 * Patterns for detecting sensitive information that should not be saved:
 * - 4-6 digit standalone OTP/PINs with explicit keywords
 * - 16-digit credit/debit card numbers
 * - Explicit password/PIN mentions
 */
const SENSITIVE_PATTERNS = [
  /\b(?:\d[ -]?){15,16}\b/, // 16 digit card numbers
  /\b(?:otp|pin|cvv|password|passcode)[:\s=]+[a-zA-Z0-9]{4,10}\b/i, // Explicit credential assignment
  /\b(?:my\s+(?:otp|pin|password)\s+is\s+)[a-zA-Z0-9]+\b/i,
];

export function sanitizeMessagesForSaving(messages: AssistantMessage[]): {
  sanitized: AssistantMessage[];
  hasRedacted: boolean;
} {
  let hasRedacted = false;

  const sanitized = messages.map((msg) => {
    let content = msg.content;
    let modified = false;

    for (const pattern of SENSITIVE_PATTERNS) {
      if (pattern.test(content)) {
        content = content.replace(pattern, "[REDACTED SENSITIVE DATA]");
        modified = true;
        hasRedacted = true;
      }
    }

    if (modified) {
      return { ...msg, content };
    }
    return msg;
  });

  return { sanitized, hasRedacted };
}

export function getSavedChats(): AssistantSavedChat[] {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return [];
    }
    const raw = localStorage.getItem(ASSISTANT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (chat) =>
        chat &&
        typeof chat.id === "string" &&
        Array.isArray(chat.messages) &&
        chat.messages.length > 0
    );
  } catch (err) {
    console.warn("[SATARK Saathi Storage] Failed to load saved chats:", err);
    return [];
  }
}

export function saveChat(chat: AssistantSavedChat): { success: boolean; error?: string } {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return { success: false, error: "Storage is not available in this browser environment." };
    }

    const { sanitized, hasRedacted } = sanitizeMessagesForSaving(chat.messages);
    const chatToSave: AssistantSavedChat = {
      ...chat,
      messages: sanitized,
      hasRedactedSensitiveData: hasRedacted || chat.hasRedactedSensitiveData,
      updatedAt: Date.now(),
    };

    const existing = getSavedChats();
    const index = existing.findIndex((c) => c.id === chatToSave.id);

    let updated: AssistantSavedChat[];
    if (index >= 0) {
      updated = [...existing];
      updated[index] = chatToSave;
    } else {
      updated = [chatToSave, ...existing];
    }

    // Limit saved chats to 30 most recent to prevent quota exhaustion
    if (updated.length > 30) {
      updated = updated.slice(0, 30);
    }

    localStorage.setItem(ASSISTANT_STORAGE_KEY, JSON.stringify(updated));
    return { success: true };
  } catch (err: any) {
    console.error("[SATARK Saathi Storage] Save error:", err);
    if (err && (err.name === "QuotaExceededError" || err.code === 22)) {
      return {
        success: false,
        error: "Browser storage quota exceeded. Please delete some previous chats to save new ones.",
      };
    }
    return {
      success: false,
      error: "Unable to save conversation locally. Your messages remain accessible in this window.",
    };
  }
}

export function deleteSavedChat(id: string): { success: boolean; error?: string } {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return { success: false, error: "Storage not available." };
    }
    const existing = getSavedChats();
    const filtered = existing.filter((c) => c.id !== id);
    localStorage.setItem(ASSISTANT_STORAGE_KEY, JSON.stringify(filtered));
    return { success: true };
  } catch (err) {
    console.error("[SATARK Saathi Storage] Delete error:", err);
    return { success: false, error: "Failed to delete chat from storage." };
  }
}

export function clearAllSavedChats(): { success: boolean; error?: string } {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return { success: false, error: "Storage not available." };
    }
    localStorage.removeItem(ASSISTANT_STORAGE_KEY);
    return { success: true };
  } catch (err) {
    console.error("[SATARK Saathi Storage] Clear error:", err);
    return { success: false, error: "Failed to clear assistant chat history." };
  }
}
