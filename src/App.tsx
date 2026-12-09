import React, { useState } from "react";
import { Radar, BookOpen, ShieldAlert, History, Info } from "lucide-react";
import { CheckScreen, type HistoryItem } from "./screens/CheckScreen";
import { LearnScreen } from "./screens/LearnScreen";
import { ReportScreen } from "./screens/ReportScreen";
import { HistoryScreen } from "./screens/HistoryScreen";
import { AboutScreen } from "./screens/AboutScreen";
import { SatarkSaathi } from "./components/assistant/SatarkSaathi";
import { useAppLanguage } from "./lib/app-language";

export function App() {
  const [activeTab, setActiveTab] = useState<"check" | "learn" | "report" | "history" | "about">("check");
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<HistoryItem | null>(null);
  const [initialCheckText, setInitialCheckText] = useState<string | null>(null);
  const { t } = useAppLanguage();

  const handleSelectHistory = (item: HistoryItem) => {
    setSelectedHistoryItem(item);
    setInitialCheckText(null);
    setActiveTab("check");
  };

  const handleTestPattern = (exampleText: string) => {
    setSelectedHistoryItem(null);
    setInitialCheckText(exampleText);
    setActiveTab("check");
  };

  const handleNavigateToCheck = () => {
    setSelectedHistoryItem(null);
    setInitialCheckText(null);
    setActiveTab("check");
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5F7] flex flex-col justify-between">
      {/* Screen Area */}
      <main className="flex-1 w-full max-w-xl mx-auto pt-4 sm:pt-6">
        {activeTab === "check" && (
          <CheckScreen
            initialItem={selectedHistoryItem}
            initialText={initialCheckText}
            onClearInitialItem={() => setSelectedHistoryItem(null)}
            onClearInitialText={() => setInitialCheckText(null)}
          />
        )}
        {activeTab === "learn" && (
          <LearnScreen onTestPattern={handleTestPattern} />
        )}
        {activeTab === "report" && (
          <ReportScreen onNavigateToCheck={handleNavigateToCheck} />
        )}
        {activeTab === "history" && (
          <HistoryScreen onSelectItem={handleSelectHistory} />
        )}
        {activeTab === "about" && <AboutScreen />}
      </main>

      {/* SATARK Saathi Floating Multilingual Assistant */}
      <SatarkSaathi
        onNavigateTab={(tab) => setActiveTab(tab)}
        currentTab={activeTab}
      />

      {/* Persistent Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#171720]/95 backdrop-blur-md border-t border-[#292934] py-2 px-2 sm:px-6">
        <div className="max-w-xl mx-auto flex items-center justify-around">
          <button
            type="button"
            onClick={() => setActiveTab("check")}
            className={`flex flex-col items-center gap-1 py-1 px-2.5 sm:px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === "check"
                ? "text-[#FF9500]"
                : "text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <Radar size={19} className={activeTab === "check" ? "scale-110 transition-transform" : ""} />
            <span className="font-space text-[10.5px] font-semibold tracking-wide">
              {t.check}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("learn")}
            className={`flex flex-col items-center gap-1 py-1 px-2.5 sm:px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === "learn"
                ? "text-[#FF9500]"
                : "text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <BookOpen size={19} className={activeTab === "learn" ? "scale-110 transition-transform" : ""} />
            <span className="font-space text-[10.5px] font-semibold tracking-wide">
              {t.learn || "Learn"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("report")}
            className={`flex flex-col items-center gap-1 py-1 px-2.5 sm:px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === "report"
                ? "text-[#FF9500]"
                : "text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <ShieldAlert size={19} className={activeTab === "report" ? "scale-110 transition-transform" : ""} />
            <span className="font-space text-[10.5px] font-semibold tracking-wide">
              {t.report || "Report"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`flex flex-col items-center gap-1 py-1 px-2.5 sm:px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === "history"
                ? "text-[#FF9500]"
                : "text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <History size={19} className={activeTab === "history" ? "scale-110 transition-transform" : ""} />
            <span className="font-space text-[10.5px] font-semibold tracking-wide">
              {t.history}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("about")}
            className={`flex flex-col items-center gap-1 py-1 px-2.5 sm:px-3 rounded-xl transition-all cursor-pointer ${
              activeTab === "about"
                ? "text-[#FF9500]"
                : "text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <Info size={19} className={activeTab === "about" ? "scale-110 transition-transform" : ""} />
            <span className="font-space text-[10.5px] font-semibold tracking-wide">
              {t.about}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
