import React, { useState, useMemo } from "react";
import {
  KeyRound,
  ShieldAlert,
  Globe,
  BadgeAlert,
  Briefcase,
  Gift,
  TrendingUp,
  Package,
  Heart,
  QrCode,
  Search,
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  ExternalLink,
  BookOpen,
  X,
} from "lucide-react";
import { useAppLanguage } from "@/lib/app-language";
import {
  learnTopics,
  categoryLabels,
  type LearnTopic,
  type TopicCategory,
} from "@/data/learnTopics";

const iconMap = {
  KeyRound,
  ShieldAlert,
  Globe,
  BadgeAlert,
  Briefcase,
  Gift,
  TrendingUp,
  Package,
  Heart,
  QrCode,
};

interface LearnScreenProps {
  onTestPattern?: (exampleText: string) => void;
}

export function LearnScreen({ onTestPattern }: LearnScreenProps) {
  const { language, t } = useAppLanguage();
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | "all">("all");

  const activeTopic = useMemo(() => {
    if (!selectedTopicId) return null;
    return learnTopics.find((topic) => topic.id === selectedTopicId) || null;
  }, [selectedTopicId]);

  const categories: Array<{ id: TopicCategory | "all"; label: string }> = useMemo(() => {
    return [
      { id: "all", label: t.allCategories || "All Topics" },
      { id: "banking", label: categoryLabels.banking[language] },
      { id: "impersonation", label: categoryLabels.impersonation[language] },
      { id: "offers", label: categoryLabels.offers[language] },
      { id: "ecommerce", label: categoryLabels.ecommerce[language] },
      { id: "social", label: categoryLabels.social[language] },
    ];
  }, [language, t]);

  const filteredTopics = useMemo(() => {
    return learnTopics.filter((topic) => {
      const content = topic.content[language];
      const matchesCategory =
        selectedCategory === "all" || topic.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      return (
        content.title.toLowerCase().includes(q) ||
        content.shortDesc.toLowerCase().includes(q) ||
        content.categoryName.toLowerCase().includes(q) ||
        content.howItWorks.toLowerCase().includes(q)
      );
    });
  }, [language, selectedCategory, searchQuery]);

  // Topic detail view
  if (activeTopic) {
    const content = activeTopic.content[language];
    const IconComponent = iconMap[activeTopic.iconName] || HelpCircle;

    return (
      <div className="space-y-6 pb-36 max-w-xl mx-auto px-4 pt-2">
        {/* Back navigation */}
        <button
          type="button"
          onClick={() => setSelectedTopicId(null)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#FFB451] hover:text-[#FF9500] transition-colors cursor-pointer py-1"
        >
          <ArrowLeft size={14} />
          <span>{t.backToTopics || "Back to all topics"}</span>
        </button>

        {/* Topic Header Card */}
        <div className="bg-[#171720] border border-[#292934] rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#241C12] border border-[#594426] flex items-center justify-center text-[#FF9500] shrink-0">
              <IconComponent size={24} />
            </div>
            <div>
              <span className="font-rajdhani text-[11px] font-bold tracking-widest text-[#FF9500] uppercase block">
                {content.categoryName}
              </span>
              <h1 className="font-space text-2xl font-bold tracking-tight text-[#F5F5F7] leading-snug">
                {content.title}
              </h1>
            </div>
          </div>
          <p className="text-xs text-[#B7B5C0] leading-relaxed pt-1">
            {content.shortDesc}
          </p>
        </div>

        {/* Section: How It Works */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] block">
            {t.topicHowItWorks || "HOW THIS SCAM WORKS"}
          </span>
          <div className="bg-[#101017] border border-[#292934] rounded-2xl p-4 text-xs text-[#D2D0D8] leading-relaxed">
            {content.howItWorks}
          </div>
        </div>

        {/* Section: Warning Signs */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FFB451] block flex items-center gap-1.5">
            <AlertTriangle size={13} className="text-[#FF9500]" />
            <span>{t.topicWarningSigns || "RED FLAGS TO WATCH FOR"}</span>
          </span>
          <div className="space-y-2">
            {content.warningSigns.map((sign, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 bg-[#171720] border border-[#292934] rounded-xl p-3 text-xs text-[#E1DFE8] leading-snug"
              >
                <span className="w-5 h-5 rounded-full bg-[#2A1D0A] text-[#FF9500] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  !
                </span>
                <span className="flex-1">{sign}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Illustrative Example Scenario */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#A8A6B3] block">
            {t.topicExample || "ILLUSTRATIVE EXAMPLE (EDUCATIONAL)"}
          </span>
          <div className="bg-[#12121A] border border-[#3A3226] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#FFB451] font-semibold">
                {content.exampleScenario.sender}
              </span>
              <span className="py-0.5 px-2 bg-[#241C12] border border-[#594426] text-[#FF9500] rounded-md text-[10px] font-mono">
                {content.exampleScenario.channel}
              </span>
            </div>

            <div className="bg-[#0A0A0F] border border-[#292934] rounded-xl p-3 text-xs text-[#E6E4EE] font-mono leading-relaxed border-l-2 border-l-[#FF9500]">
              &ldquo;{content.exampleScenario.message}&rdquo;
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[10px] text-[#868494] italic">
                Simulated pattern for learning. Not live data.
              </span>
              {onTestPattern && (
                <button
                  type="button"
                  onClick={() => onTestPattern(content.exampleScenario.message)}
                  className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-[#241C12] border border-[#594426] text-[#FFB451] hover:text-[#FF9500] rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <span>{t.testInCheck || "Test in Safety Check"}</span>
                  <ArrowRight size={12} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Section: What You Should Do */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#48D597] block flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-[#48D597]" />
            <span>{t.topicWhatToDo || "WHAT YOU SHOULD DO"}</span>
          </span>
          <div className="space-y-2">
            {content.whatToDo.map((action, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 bg-[#111A16] border border-[#1E3A2E] rounded-xl p-3 text-xs text-[#D5F0E4] leading-snug"
              >
                <CheckCircle2 size={15} className="text-[#48D597] shrink-0 mt-0.5" />
                <span className="flex-1">{action}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: What You Should Never Do */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF6B35] block flex items-center gap-1.5">
            <XCircle size={13} className="text-[#FF6B35]" />
            <span>{t.topicNeverDo || "WHAT YOU SHOULD NEVER DO"}</span>
          </span>
          <div className="space-y-2">
            {content.neverDo.map((neverItem, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 bg-[#1A1212] border border-[#3D1A1A] rounded-xl p-3 text-xs text-[#F5D5D5] leading-snug"
              >
                <XCircle size={15} className="text-[#FF6B35] shrink-0 mt-0.5" />
                <span className="flex-1">{neverItem}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: If You Already Responded or Paid */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#F5C451] block flex items-center gap-1.5">
            <AlertTriangle size={13} className="text-[#F5C451]" />
            <span>{t.topicIfVictim || "IF YOU ALREADY RESPONDED OR PAID"}</span>
          </span>
          <div className="bg-[#1F1C12] border border-[#4D4222] rounded-2xl p-4 space-y-2 text-xs text-[#E8DFC0]">
            {content.ifAlreadyVictim.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-[#F5C451] font-bold shrink-0">{idx + 1}.</span>
                <span className="leading-snug">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Helpline Card */}
        <div className="bg-[#171720] border border-[#292934] rounded-2xl p-4 flex items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-bold text-[#F5F5F7] block">National Cyber Crime Helpline</span>
            <span className="text-[#A8A6B3]">Dial 1930 or visit cybercrime.gov.in</span>
          </div>
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-1.5 px-3 bg-[#241C12] border border-[#594426] text-[#FFB451] rounded-lg text-xs font-semibold shrink-0"
          >
            <span>Portal</span>
            <ExternalLink size={11} />
          </a>
        </div>

        {/* Educational Disclaimer */}
        <p className="text-[11px] text-[#747281] text-center pt-2 leading-relaxed">
          {t.disclaimerNote || "Educational reference only. Real scammers continuously alter tactics and numbers."}
        </p>
      </div>
    );
  }

  // Home Hub view
  return (
    <div className="space-y-5 pb-36 max-w-xl mx-auto px-4 pt-2">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#241C12] border border-[#594426] flex items-center justify-center text-[#FF9500]">
            <BookOpen size={16} />
          </div>
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] uppercase">
            {t.learnTitle || "Scam Awareness"}
          </span>
        </div>
        <h1 className="font-space text-3xl font-bold tracking-tight text-[#F5F5F7]">
          {t.learnTitle || "Scam Awareness"}
        </h1>
        <p className="text-xs text-[#B7B5C0] leading-relaxed">
          {t.learnSubtitle || "Learn to recognize pressure tactics and fraud patterns before you act."}
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#747281]"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchTopics || "Search scam topics or keywords…"}
          className="w-full bg-[#101017] border border-[#30303A] rounded-xl pl-10 pr-9 py-2.5 text-xs text-[#F5F5F7] placeholder-[#747281] focus:outline-none focus:border-[#FF9500] transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#747281] hover:text-[#F5F5F7] cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`py-1.5 px-3 rounded-xl border text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                : "bg-[#101017] border-[#292934] text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Topic Cards List */}
      {filteredTopics.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center space-y-3 bg-[#101017] border border-[#292934] rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-[#171720] border border-[#30303A] flex items-center justify-center text-[#747281]">
            <Search size={22} />
          </div>
          <h2 className="font-space text-sm font-bold text-[#F5F5F7]">
            No matching topics found
          </h2>
          <p className="text-xs text-[#A8A6B3] max-w-xs leading-relaxed">
            Try searching for terms like &ldquo;OTP&rdquo;, &ldquo;KYC&rdquo;, &ldquo;job&rdquo;, &ldquo;lottery&rdquo;, or &ldquo;UPI&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="py-1.5 px-3.5 bg-[#241C12] border border-[#594426] text-[#FFB451] rounded-xl text-xs font-semibold hover:text-[#FF9500] transition-colors cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTopics.map((topic) => {
            const content = topic.content[language];
            const IconComponent = iconMap[topic.iconName] || HelpCircle;

            return (
              <div
                key={topic.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedTopicId(topic.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedTopicId(topic.id);
                  }
                }}
                className="group flex items-start gap-3.5 bg-[#171720] hover:bg-[#1C1C28] border border-[#292934] hover:border-[#4A3D29] rounded-2xl p-4 transition-all cursor-pointer focus:outline-none focus:border-[#FF9500]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#241C12] border border-[#594426] flex items-center justify-center text-[#FF9500] shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                  <IconComponent size={22} />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-rajdhani text-[10px] font-bold tracking-widest text-[#FF9500] uppercase">
                      {content.categoryName}
                    </span>
                    <span className="text-[#747281] group-hover:text-[#FF9500] transition-colors">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                  <h2 className="font-space text-sm font-bold text-[#F5F5F7] group-hover:text-[#FFB451] transition-colors leading-snug truncate">
                    {content.title}
                  </h2>
                  <p className="text-xs text-[#A8A6B3] line-clamp-2 leading-relaxed">
                    {content.shortDesc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer Info Banner */}
      <div className="bg-[#171720] border border-[#292934] rounded-2xl p-4 space-y-1 text-xs">
        <span className="font-bold text-[#FFB451] block flex items-center gap-1.5">
          <ShieldAlert size={14} />
          <span>Report Fraud Immediately</span>
        </span>
        <p className="text-[#A8A6B3] leading-relaxed">
          If you have been scammed, contact your bank within 1 hour and dial{" "}
          <strong className="text-[#F5F5F7]">1930</strong> (National Cyber Crime Helpline).
        </p>
      </div>
    </div>
  );
}
