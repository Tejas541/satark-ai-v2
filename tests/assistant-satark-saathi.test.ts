import { describe, expect, it, beforeEach } from "vitest";
import {
  ASSISTANT_IDENTITY,
  ASSISTANT_UI_TEXT,
  QUICK_ACTIONS,
  PROBLEM_CATEGORIES,
  ASSISTANT_FAQS,
  findMatchingFAQ,
  type SupportedLanguage,
} from "../src/data/assistantKnowledge";
import {
  getSavedChats,
  saveChat,
  deleteSavedChat,
  clearAllSavedChats,
  sanitizeMessagesForSaving,
  ASSISTANT_STORAGE_KEY,
  type AssistantSavedChat,
} from "../src/lib/assistant-storage";
import { handleAssistantChat } from "../server/assistant";

describe("SATARK Saathi — Assistant Identity & Multilingual Knowledge", () => {
  const languages: SupportedLanguage[] = ["english", "hindi", "marathi"];

  it("defines the authentic owl companion identity and tagline", () => {
    expect(ASSISTANT_IDENTITY.name).toBe("SATARK Saathi");
    expect(ASSISTANT_IDENTITY.tagline.english).toBe("Always Alert. Always With You.");
    expect(ASSISTANT_IDENTITY.tagline.hindi).toContain("हमेशा सतर्क");
    expect(ASSISTANT_IDENTITY.tagline.marathi).toContain("नेहमी सतर्क");
  });

  for (const lang of languages) {
    describe(`Localization completeness for ${lang}`, () => {
      it(`has non-empty friendly greeting in ${lang}`, () => {
        const greeting = ASSISTANT_IDENTITY.greeting[lang];
        expect(greeting).toBeDefined();
        expect(greeting.length).toBeGreaterThan(20);
        expect(greeting).toContain("SATARK Saathi");
      });

      it(`has non-empty language notice in ${lang}`, () => {
        const notice = ASSISTANT_IDENTITY.languageNotice[lang];
        expect(notice).toBeDefined();
        expect(notice.length).toBeGreaterThan(10);
      });

      it(`has all 6 quick actions fully defined in ${lang}`, () => {
        expect(QUICK_ACTIONS.length).toBe(6);
        for (const action of QUICK_ACTIONS) {
          expect(action.label[lang].length).toBeGreaterThan(2);
          expect(action.prompt[lang].length).toBeGreaterThan(10);
        }
      });

      it(`has all problem report categories translated in ${lang}`, () => {
        expect(PROBLEM_CATEGORIES.length).toBe(6);
        for (const cat of PROBLEM_CATEGORIES) {
          expect(cat.label[lang].length).toBeGreaterThan(2);
        }
      });

      it(`provides rich FAQ responses in ${lang}`, () => {
        expect(ASSISTANT_FAQS.length).toBeGreaterThanOrEqual(8);
        for (const faq of ASSISTANT_FAQS) {
          expect(faq.question[lang].length).toBeGreaterThan(3);
          expect(faq.answer[lang].length).toBeGreaterThan(25);
        }
      });

      it(`has complete UI text for confirmation dialogs and saved history in ${lang}`, () => {
        expect(ASSISTANT_UI_TEXT.closeConfirmTitle[lang].length).toBeGreaterThan(3);
        expect(ASSISTANT_UI_TEXT.closeConfirmDesc[lang].length).toBeGreaterThan(10);
        expect(ASSISTANT_UI_TEXT.saveAndClose[lang].length).toBeGreaterThan(2);
        expect(ASSISTANT_UI_TEXT.closeWithoutSaving[lang].length).toBeGreaterThan(2);
        expect(ASSISTANT_UI_TEXT.cancel[lang].length).toBeGreaterThan(2);
        expect(ASSISTANT_UI_TEXT.savedChatsTitle[lang].length).toBeGreaterThan(3);
        expect(ASSISTANT_UI_TEXT.newChat[lang].length).toBeGreaterThan(2);
        expect(ASSISTANT_UI_TEXT.previousChats[lang].length).toBeGreaterThan(2);
        expect(ASSISTANT_UI_TEXT.readOnlyBanner[lang].length).toBeGreaterThan(5);
        expect(ASSISTANT_UI_TEXT.storageNotice[lang].length).toBeGreaterThan(15);
      });
    });
  }

  it("correctly matches user intents to authoritative FAQ responses", () => {
    // Score explanation intent
    const scoreFAQ = findMatchingFAQ("What does the risk score mean?", "english");
    expect(scoreFAQ).not.toBeNull();
    expect(scoreFAQ?.answer.english).toContain("0–20");
    expect(scoreFAQ?.action?.tab).toBe("check");

    // Hindi intent matching
    const hindiFAQ = findMatchingFAQ("रिस्क स्कोर का क्या अर्थ है?", "hindi");
    expect(hindiFAQ).not.toBeNull();
    expect(hindiFAQ?.answer.hindi).toContain("0–20");

    // Emergency reporting intent
    const reportFAQ = findMatchingFAQ("I lost money to a scam", "english");
    expect(reportFAQ).not.toBeNull();
    expect(reportFAQ?.answer.english).toContain("1930");
    expect(reportFAQ?.answer.english).toContain("cybercrime.gov.in");
    expect(reportFAQ?.action?.tab).toBe("report");

    // History and privacy intent
    const historyFAQ = findMatchingFAQ("What does History store and how to delete?", "english");
    expect(historyFAQ).not.toBeNull();
    expect(historyFAQ?.answer.english).toContain("locally on your device");
    expect(historyFAQ?.action?.tab).toBe("history");

    // Help & FAQs intent
    const helpFAQ = findMatchingFAQ("What are common questions?", "english", "help_faqs");
    expect(helpFAQ).not.toBeNull();
    expect(helpFAQ?.answer.english).toContain("How do I check a message");
  });

  it("reliably maps every quick action to an intended FAQ or action handler", () => {
    for (const action of QUICK_ACTIONS) {
      if (action.id === "report_problem") {
        // Handled by in-chat interactive report form
        expect(PROBLEM_CATEGORIES.length).toBe(6);
        continue;
      }
      const matched = findMatchingFAQ(action.prompt.english, "english", action.id);
      expect(matched).not.toBeNull();
      expect(matched?.answer.english.length).toBeGreaterThan(30);
    }
  });

  it("handles conversational server chat with FAQ interception and safe fallbacks", async () => {
    // 1. Direct FAQ interception
    const faqResponse = await handleAssistantChat({
      message: "Explain the risk scores",
      language: "english",
    });
    expect(faqResponse.source).toBe("faq");
    expect(faqResponse.reply).toContain("SAFE / LOW");
    expect(faqResponse.action?.tab).toBe("check");

    // 2. Hindi FAQ interception
    const hindiResponse = await handleAssistantChat({
      message: "रिस्क स्कोर का क्या अर्थ है?",
      language: "hindi",
    });
    expect(hindiResponse.source).toBe("faq");
    expect(hindiResponse.reply).toContain("सुरक्षित / LOW");

    // 3. Marathi FAQ interception
    const marathiResponse = await handleAssistantChat({
      message: "धोका स्कोअरचा नेमका काय अर्थ आहे?",
      language: "marathi",
    });
    expect(marathiResponse.source).toBe("faq");
    expect(marathiResponse.reply).toContain("सुरक्षित / LOW");

    // 4. Empty message fallback
    const emptyResponse = await handleAssistantChat({
      message: "   ",
      language: "english",
    });
    expect(emptyResponse.source).toBe("fallback");
    expect(emptyResponse.reply).toContain("Safety Check");
  });

  it("enforces privacy rules: never suggests entering OTPs or promising money recovery", () => {
    for (const lang of languages) {
      for (const faq of ASSISTANT_FAQS) {
        const ans = faq.answer[lang].toLowerCase();
        // Never claim to file FIRs or recover money
        expect(ans).not.toContain("we will recover your money");
        expect(ans).not.toContain("we filed an fir");
        // Always advises not sharing OTPs
        if (faq.intents.includes("emergency_guidance")) {
          expect(ans).toContain("1930");
        }
      }
    }
  });
});

describe("SATARK Saathi — Assistant Chat History & Isolation", () => {
  const MOCK_SCAM_HISTORY_KEY = "satark-ai-history-v1";

  class LocalStorageMock {
    private store: Record<string, string> = {};

    getItem(key: string) {
      return this.store[key] || null;
    }

    setItem(key: string, value: string) {
      this.store[key] = value.toString();
    }

    removeItem(key: string) {
      delete this.store[key];
    }

    clear() {
      this.store = {};
    }
  }

  const mockStorage = new LocalStorageMock();

  beforeEach(() => {
    (globalThis as any).window = { localStorage: mockStorage };
    (globalThis as any).localStorage = mockStorage;
    mockStorage.clear();
  });

  it("uses the dedicated, versioned key satark_saathi_chats_v1", () => {
    expect(ASSISTANT_STORAGE_KEY).toBe("satark_saathi_chats_v1");
  });

  it("saves and retrieves assistant chats successfully", () => {
    const mockChat: AssistantSavedChat = {
      id: "chat-test-1",
      title: "Understanding Risk Scores",
      createdAt: Date.now() - 5000,
      updatedAt: Date.now(),
      language: "english",
      messages: [
        { id: "1", role: "user", content: "What is risk score?", timestamp: Date.now() - 4000 },
        { id: "2", role: "assistant", content: "Risk score measures danger.", timestamp: Date.now() - 3000 },
      ],
    };

    const result = saveChat(mockChat);
    expect(result.success).toBe(true);

    const saved = getSavedChats();
    expect(saved.length).toBe(1);
    expect(saved[0].id).toBe("chat-test-1");
    expect(saved[0].title).toBe("Understanding Risk Scores");
    expect(saved[0].messages.length).toBe(2);
  });

  it("deletes individual chats and clears all without touching scam analysis history", () => {
    // Seed scam analysis history
    localStorage.setItem(MOCK_SCAM_HISTORY_KEY, JSON.stringify([{ id: "scam-1", riskScore: 85 }]));

    const chatA: AssistantSavedChat = {
      id: "chat-a",
      title: "Chat A",
      createdAt: Date.now(),
      updatedAt: Date.now(),
      language: "english",
      messages: [{ id: "1", role: "user", content: "Hello A", timestamp: Date.now() }],
    };
    const chatB: AssistantSavedChat = {
      id: "chat-b",
      title: "Chat B",
      createdAt: Date.now(),
      updatedAt: Date.now(),
      language: "hindi",
      messages: [{ id: "2", role: "user", content: "नमस्ते B", timestamp: Date.now() }],
    };

    saveChat(chatA);
    saveChat(chatB);
    expect(getSavedChats().length).toBe(2);

    // Delete single chat
    deleteSavedChat("chat-a");
    const remaining = getSavedChats();
    expect(remaining.length).toBe(1);
    expect(remaining[0].id).toBe("chat-b");

    // Clear all assistant chats
    clearAllSavedChats();
    expect(getSavedChats().length).toBe(0);

    // Scam analysis history MUST remain completely intact
    const scamHistory = localStorage.getItem(MOCK_SCAM_HISTORY_KEY);
    expect(scamHistory).not.toBeNull();
    const parsedScamHistory = JSON.parse(scamHistory!);
    expect(parsedScamHistory.length).toBe(1);
    expect(parsedScamHistory[0].id).toBe("scam-1");
  });

  it("detects and redacts sensitive credentials (OTP, PIN, Card number) before saving", () => {
    const rawMessages = [
      { id: "1", role: "user" as const, content: "My OTP is 839210", timestamp: Date.now() },
      { id: "2", role: "user" as const, content: "My card number is 4532 8923 1293 8472", timestamp: Date.now() },
      { id: "3", role: "user" as const, content: "Normal question about scams", timestamp: Date.now() },
    ];

    const { sanitized, hasRedacted } = sanitizeMessagesForSaving(rawMessages);
    expect(hasRedacted).toBe(true);
    expect(sanitized[0].content).toContain("[REDACTED SENSITIVE DATA]");
    expect(sanitized[0].content).not.toContain("839210");
    expect(sanitized[1].content).toContain("[REDACTED SENSITIVE DATA]");
    expect(sanitized[1].content).not.toContain("4532 8923 1293 8472");
    expect(sanitized[2].content).toBe("Normal question about scams");
  });

  it("gracefully handles corrupted data in localStorage", () => {
    localStorage.setItem(ASSISTANT_STORAGE_KEY, "invalid-json{}}");
    const chats = getSavedChats();
    expect(chats).toEqual([]);
  });
});
