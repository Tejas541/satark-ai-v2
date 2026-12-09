import { describe, it, expect, beforeEach } from "vitest";
import type { ScamAnalysis } from "../shared/scam-analysis";

interface HistoryItem {
  id: string;
  content: string;
  analysis: ScamAnalysis;
  transcript?: string;
  createdAt: string;
}

const STORAGE_KEY = "satark-ai-history-v1";

// Simulate browser localStorage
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

const localStorage = new LocalStorageMock();

function saveToHistory(item: HistoryItem) {
  const stored = localStorage.getItem(STORAGE_KEY);
  const list: HistoryItem[] = stored ? JSON.parse(stored) : [];
  const updated = [item, ...list.filter((x) => x.id !== item.id)].slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

function loadHistory(): HistoryItem[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

describe("History persistence lifecycle", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("persists a newly completed analysis across simulated session reloads", () => {
    const item1: HistoryItem = {
      id: "scan-1",
      content: "Congratulations! You won 25 lakh.",
      analysis: {
        riskScore: 90,
        riskLevel: "Critical",
        language: "english",
        category: "SCAM",
        confidence: "HIGH",
        tactics: ["Too-Good-To-Be-True Offer"],
        riskSignals: [{ type: "UNLIKELY_REWARD", evidence: "won 25 lakh" }],
        legitimateSignals: [],
        likelyGoal: "Pay fee",
        explanation: "Scam detected.",
        recommendedAction: "Do not pay.",
        recommendedActions: ["Do not pay."],
        urlFindings: [],
      },
      createdAt: new Date().toISOString(),
    };

    saveToHistory(item1);

    // Simulate page refresh by loading again from storage
    const reloaded = loadHistory();
    expect(reloaded).toHaveLength(1);
    expect(reloaded[0].id).toBe("scan-1");
    expect(reloaded[0].analysis.riskScore).toBe(90);
    expect(reloaded[0].analysis.riskLevel).toBe("Critical");
  });

  it("maintains chronological order and supports reopening past items", () => {
    const itemA: HistoryItem = {
      id: "scan-a",
      content: "Message A",
      analysis: {
        riskScore: 10,
        riskLevel: "Low",
        language: "english",
        category: "SAFE",
        confidence: "LOW",
        tactics: [],
        riskSignals: [],
        legitimateSignals: [],
        likelyGoal: "None",
        explanation: "Safe",
        recommendedAction: "Safe",
        recommendedActions: ["Safe"],
        urlFindings: [],
      },
      createdAt: "2026-10-01T10:00:00.000Z",
    };

    const itemB: HistoryItem = {
      id: "scan-b",
      content: "Message B",
      analysis: {
        riskScore: 80,
        riskLevel: "Critical",
        language: "english",
        category: "SCAM",
        confidence: "HIGH",
        tactics: ["Account Threat"],
        riskSignals: [],
        legitimateSignals: [],
        likelyGoal: "None",
        explanation: "Threat",
        recommendedAction: "Action",
        recommendedActions: ["Action"],
        urlFindings: [],
      },
      createdAt: "2026-10-02T10:00:00.000Z",
    };

    saveToHistory(itemA);
    saveToHistory(itemB);

    // Most recent scan should be first
    const list = loadHistory();
    expect(list).toHaveLength(2);
    expect(list[0].id).toBe("scan-b");
    expect(list[1].id).toBe("scan-a");
  });
});
