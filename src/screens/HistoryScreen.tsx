import React, { useState, useEffect } from "react";
import { History, ChevronRight, Trash2, Clock, RotateCcw } from "lucide-react";
import { useAppLanguage } from "@/lib/app-language";
import type { HistoryItem } from "./CheckScreen";

const riskColors = {
  Low: "#48D597",
  Suspicious: "#F5C451",
  High: "#FF9500",
  Critical: "#FF6B35",
} as const;

function relativeDate(dateStr: string): string {
  const delta = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.max(1, Math.floor(delta / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

interface HistoryScreenProps {
  onSelectItem: (item: HistoryItem) => void;
}

export function HistoryScreen({ onSelectItem }: HistoryScreenProps) {
  const { language, t } = useAppLanguage();
  const [entries, setEntries] = useState<HistoryItem[]>([]);
  const [confirmClear, setConfirmClear] = useState(false);

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem("satark-ai-history-v1");
      if (stored) {
        setEntries(JSON.parse(stored));
      } else {
        setEntries([]);
      }
    } catch {
      setEntries([]);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    localStorage.removeItem("satark-ai-history-v1");
    setEntries([]);
    setConfirmClear(false);
  };

  const levelLabels =
    language === "hindi"
      ? { Low: "कम", Suspicious: "संदिग्ध", High: "उच्च", Critical: "गंभीर" }
      : language === "marathi"
      ? { Low: "कमी", Suspicious: "संशयास्पद", High: "उच्च", Critical: "गंभीर" }
      : { Low: "Low", Suspicious: "Suspicious", High: "High", Critical: "Critical" };

  return (
    <div className="space-y-6 pb-24 max-w-xl mx-auto px-4 pt-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] block">
            {t.activity}
          </span>
          <h1 className="font-space text-3xl font-bold tracking-tight text-[#F5F5F7]">
            {t.checkHistory}
          </h1>
          <p className="text-xs text-[#A8A6B3] mt-0.5">{t.historySub}</p>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className={`flex items-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              confirmClear
                ? "bg-[#3D1414] border border-[#FF6B35] text-[#FF6B35]"
                : "bg-[#241C12] border border-[#594426] text-[#FFB451] hover:text-[#FF6B35]"
            }`}
          >
            <Trash2 size={14} />
            <span>{confirmClear ? "Tap to confirm" : "Clear"}</span>
          </button>
        )}
      </div>

      {/* List */}
      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#241C12] border border-[#594426] flex items-center justify-center text-[#FF9500]">
            <History size={28} />
          </div>
          <h2 className="font-space text-lg font-bold text-[#F5F5F7]">
            {t.emptyHistory}
          </h2>
          <p className="text-xs text-[#A8A6B3] max-w-xs leading-relaxed">
            {t.emptyHistoryBody}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {entries.map((item) => {
            const color = riskColors[item.analysis.riskLevel] || "#FF9500";
            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="bg-[#171720] border border-[#292934] hover:border-[#3E3E4E] active:scale-[0.99] rounded-2xl p-3.5 flex items-center gap-3.5 cursor-pointer transition-all shadow-md shadow-black/30"
              >
                {/* Score badge */}
                <div
                  className="w-11 h-11 rounded-xl bg-[#101017] border flex items-center justify-center shrink-0"
                  style={{ borderColor: color }}
                >
                  <span
                    className="font-rajdhani text-xl font-bold leading-none"
                    style={{ color }}
                  >
                    {item.analysis.riskScore}
                  </span>
                </div>

                {/* Content preview */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-[#F5F5F7] truncate leading-snug">
                    {item.transcript ? `[Audio] ${item.transcript}` : item.content}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className="font-rajdhani text-xs font-bold"
                      style={{ color }}
                    >
                      {levelLabels[item.analysis.riskLevel] || item.analysis.riskLevel}
                    </span>
                    <span className="text-[#747281]">•</span>
                    <span className="text-[11px] text-[#A8A6B3] flex items-center gap-1">
                      <Clock size={11} />
                      {relativeDate(item.createdAt)}
                    </span>
                  </div>
                </div>

                <ChevronRight size={18} className="text-[#747281] shrink-0" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
