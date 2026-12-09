import React, { useState } from "react";
import {
  ShieldAlert,
  PhoneCall,
  ExternalLink,
  AlertTriangle,
  CreditCard,
  KeyRound,
  Smartphone,
  UserX,
  MessageSquareWarning,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Radar,
  ArrowRight,
  ShieldCheck,
  CheckSquare,
  Square,
  Lock,
} from "lucide-react";
import { useAppLanguage } from "@/lib/app-language";
import {
  reportData,
  type PathwayType,
  type IncidentScenarioId,
  type ScenarioContent,
} from "@/data/reportGuidance";

const scenarioIcons = {
  money_transferred: CreditCard,
  credentials_shared: KeyRound,
  app_installed: Smartphone,
  impersonation_scam: UserX,
  suspicious_contact: MessageSquareWarning,
};

interface ReportScreenProps {
  onNavigateToCheck?: () => void;
}

export function ReportScreen({ onNavigateToCheck }: ReportScreenProps) {
  const { language, t } = useAppLanguage();
  const data = reportData[language] || reportData.english;

  const [activePathway, setActivePathway] = useState<PathwayType>("lost_money");
  const [selectedScenarioId, setSelectedScenarioId] = useState<IncidentScenarioId>("money_transferred");
  const [checkedEvidence, setCheckedEvidence] = useState<Record<string, boolean>>({});

  const activeScenario: ScenarioContent =
    data.scenarios.find((s) => s.id === selectedScenarioId) || data.scenarios[0];

  const IconComponent = scenarioIcons[activeScenario.id] || AlertTriangle;

  const toggleEvidence = (id: string) => {
    setCheckedEvidence((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-6 pb-36 max-w-xl mx-auto px-4 pt-2">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#241C12] border border-[#594426] flex items-center justify-center text-[#FF9500]">
            <ShieldAlert size={16} />
          </div>
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] uppercase">
            {t.report || "Report"}
          </span>
        </div>
        <h1 className="font-space text-3xl font-bold tracking-tight text-[#F5F5F7]">
          {data.pathwayLostTitle.split(" ")[0]} & {t.report || "Report"}
        </h1>
        <p className="text-xs text-[#B7B5C0] leading-relaxed">
          {t.reportSubtitle || "Immediate action steps if you suspect a scam or have transferred money."}
        </p>
      </div>

      {/* Two Clear Pathways Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-[#101017] border border-[#292934] rounded-2xl">
        <button
          type="button"
          onClick={() => {
            setActivePathway("lost_money");
            setSelectedScenarioId("money_transferred");
          }}
          className={`py-3 px-3 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between ${
            activePathway === "lost_money"
              ? "bg-[#2A1712] border border-[#FF6B35] text-[#F5F5F7]"
              : "text-[#A8A6B3] hover:text-[#F5F5F7]"
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF6B35]">
            <AlertTriangle size={14} />
            <span>{data.pathwayLostTitle}</span>
          </div>
          <p className="text-[11px] text-[#A8A6B3] mt-1 line-clamp-2 leading-tight">
            {data.pathwayLostDesc}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setActivePathway("suspect");
            setSelectedScenarioId("suspicious_contact");
          }}
          className={`py-3 px-3 rounded-xl text-left transition-all cursor-pointer flex flex-col justify-between ${
            activePathway === "suspect"
              ? "bg-[#241C12] border border-[#FF9500] text-[#F5F5F7]"
              : "text-[#A8A6B3] hover:text-[#F5F5F7]"
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFB451]">
            <ShieldCheck size={14} />
            <span>{data.pathwaySuspectTitle}</span>
          </div>
          <p className="text-[11px] text-[#A8A6B3] mt-1 line-clamp-2 leading-tight">
            {data.pathwaySuspectDesc}
          </p>
        </button>
      </div>

      {/* Quick Official Actions (Emergency Call & Official Portal) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href="tel:1930"
          className="flex items-center gap-3 bg-[#241C12] hover:bg-[#2F2314] border border-[#594426] p-3.5 rounded-2xl transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FF9500] text-[#0A0A0F] flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
            <PhoneCall size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-space text-sm font-bold text-[#F5F5F7] block truncate">
              {data.call1930Label}
            </span>
            <span className="text-[10px] text-[#FFB451] block truncate">
              Toll-Free 24x7 Helpline
            </span>
          </div>
        </a>

        <a
          href="https://cybercrime.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#171720] hover:bg-[#1E1E2A] border border-[#292934] p-3.5 rounded-2xl transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#1C1C28] border border-[#3A3A4A] text-[#FFB451] flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
            <ExternalLink size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-space text-sm font-bold text-[#F5F5F7] block truncate">
              cybercrime.gov.in
            </span>
            <span className="text-[10px] text-[#A8A6B3] block truncate">
              National Reporting Portal
            </span>
          </div>
        </a>
      </div>

      {/* Golden Hour & Recovery Notice */}
      {activePathway === "lost_money" && (
        <div className="bg-[#241812] border border-[#54291B] rounded-2xl p-4 space-y-1.5 text-xs text-[#F2CEBD]">
          <div className="flex items-center gap-2 font-bold text-[#FF6B35]">
            <Clock size={15} />
            <span>Golden Hour Notice</span>
          </div>
          <p className="leading-relaxed">{data.goldenHourNotice}</p>
          <p className="text-[11px] text-[#D4A594] pt-0.5 border-t border-[#4A261B] mt-1.5">
            {data.noGuaranteedRecoveryNote}
          </p>
        </div>
      )}

      {/* Incident Scenario Selector */}
      <div className="space-y-3">
        <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] uppercase block">
          {data.scenariosTitle}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {data.scenarios.map((scenario) => {
            const SIcon = scenarioIcons[scenario.id] || AlertTriangle;
            const isSelected = selectedScenarioId === scenario.id;

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => setSelectedScenarioId(scenario.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                  isSelected
                    ? "bg-[#241C12] border-[#FF9500] text-[#F5F5F7]"
                    : "bg-[#101017] border-[#292934] text-[#A8A6B3] hover:text-[#F5F5F7]"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected
                      ? "bg-[#FF9500] text-[#0A0A0F]"
                      : "bg-[#171720] text-[#FFB451] border border-[#30303A]"
                  }`}
                >
                  <SIcon size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-mono text-[#FF9500]">
                      {scenario.badge}
                    </span>
                    {scenario.urgency === "critical" && (
                      <span className="text-[9px] font-bold text-[#FF6B35] bg-[#3D1414] px-1.5 py-0.2 rounded">
                        URGENT
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs font-bold text-[#F5F5F7] leading-snug mt-0.5">
                    {scenario.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Scenario Detail Box */}
      <div className="bg-[#171720] border border-[#292934] rounded-2xl p-5 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#241C12] border border-[#594426] flex items-center justify-center text-[#FF9500] shrink-0">
            <IconComponent size={22} />
          </div>
          <div>
            <span className="font-rajdhani text-[11px] font-bold tracking-widest text-[#FF9500] uppercase block">
              {activeScenario.badge}
            </span>
            <h2 className="font-space text-lg font-bold text-[#F5F5F7] leading-tight">
              {activeScenario.title}
            </h2>
            <p className="text-xs text-[#A8A6B3] mt-1 leading-relaxed">
              {activeScenario.summary}
            </p>
          </div>
        </div>

        {/* Immediate Steps */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#48D597] block flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-[#48D597]" />
            <span>IMMEDIATE ACTIONS TO TAKE</span>
          </span>
          <div className="space-y-2">
            {activeScenario.immediateSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 bg-[#101814] border border-[#1E3A2E] rounded-xl p-3 text-xs text-[#D5F0E4] leading-snug"
              >
                <span className="w-5 h-5 rounded-full bg-[#183626] text-[#48D597] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="flex-1">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* What NEVER To Do */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF6B35] block flex items-center gap-1.5">
            <XCircle size={13} className="text-[#FF6B35]" />
            <span>WHAT YOU SHOULD NEVER DO</span>
          </span>
          <div className="space-y-2">
            {activeScenario.whatNeverToDo.map((neverItem, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 bg-[#1D1212] border border-[#3D1A1A] rounded-xl p-3 text-xs text-[#F5D5D5] leading-snug"
              >
                <XCircle size={15} className="text-[#FF6B35] shrink-0 mt-0.5" />
                <span className="flex-1">{neverItem}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Specific Evidence Required */}
        <div className="space-y-2">
          <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FFB451] block flex items-center gap-1.5">
            <FileText size={13} className="text-[#FF9500]" />
            <span>EVIDENCE REQUIRED FOR REPORTING</span>
          </span>
          <div className="bg-[#12121A] border border-[#292934] rounded-xl p-3.5 space-y-1.5 text-xs text-[#D2D0D8]">
            {activeScenario.evidenceToCollect.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-[#FF9500] font-bold">•</span>
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Action Contacts */}
        <div className="flex flex-wrap gap-2 pt-1">
          {activeScenario.externalContacts.map((contact, idx) => (
            <a
              key={idx}
              href={contact.actionType === "call" ? `tel:${contact.value}` : contact.value}
              target={contact.actionType === "portal" ? "_blank" : undefined}
              rel={contact.actionType === "portal" ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 py-2 px-3.5 bg-[#241C12] hover:bg-[#332415] border border-[#594426] text-[#FFB451] rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              {contact.actionType === "call" ? <PhoneCall size={13} /> : <ExternalLink size={13} />}
              <span>{contact.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Interactive Evidence Preservation Checklist */}
      <div className="bg-[#101017] border border-[#292934] rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-space text-sm font-bold text-[#F5F5F7]">
              {data.evidenceChecklistTitle}
            </h3>
            <p className="text-[11px] text-[#A8A6B3] mt-0.5">
              {data.evidenceChecklistDesc}
            </p>
          </div>
          <span className="text-xs font-mono text-[#FF9500]">
            {Object.values(checkedEvidence).filter(Boolean).length}/{data.evidenceItems.length}
          </span>
        </div>

        <div className="space-y-2 pt-1">
          {data.evidenceItems.map((item) => {
            const isChecked = Boolean(checkedEvidence[item.id]);

            return (
              <div
                key={item.id}
                role="checkbox"
                aria-checked={isChecked}
                tabIndex={0}
                onClick={() => toggleEvidence(item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleEvidence(item.id);
                  }
                }}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                  isChecked
                    ? "bg-[#16241C] border-[#2A543A] text-[#D5F0E4]"
                    : "bg-[#171720] border-[#292934] text-[#D2D0D8] hover:border-[#3D3D4D]"
                }`}
              >
                <div className="mt-0.5 text-[#FF9500]">
                  {isChecked ? (
                    <CheckSquare size={16} className="text-[#48D597]" />
                  ) : (
                    <Square size={16} className="text-[#747281]" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span className={`text-xs font-semibold block leading-tight ${isChecked ? "line-through text-[#90B5A0]" : "text-[#F5F5F7]"}`}>
                    {item.label}
                  </span>
                  <p className="text-[10px] text-[#868494] mt-0.5 leading-snug">
                    {item.tip}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Internal vs External Clarity Card */}
      <div className="bg-[#171720] border border-[#292934] rounded-2xl p-5 space-y-4">
        <h3 className="font-space text-sm font-bold text-[#F5F5F7] flex items-center gap-2">
          <Lock size={15} className="text-[#FF9500]" />
          <span>{data.internalVsExternalTitle}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-[#101017] border border-[#292934] rounded-xl p-3.5 space-y-2">
            <span className="font-bold text-[#FFB451] block text-[11px] uppercase tracking-wider">
              Inside SATARK AI
            </span>
            <ul className="space-y-1.5 text-[#B7B5C0]">
              {data.insideSatark.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5 leading-snug">
                  <span className="text-[#48D597]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#101017] border border-[#292934] rounded-xl p-3.5 space-y-2">
            <span className="font-bold text-[#FF6B35] block text-[11px] uppercase tracking-wider">
              Outside SATARK AI (Official Channels)
            </span>
            <ul className="space-y-1.5 text-[#B7B5C0]">
              {data.outsideSatark.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5 leading-snug">
                  <span className="text-[#FF6B35]">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {onNavigateToCheck && (
          <div className="pt-2 border-t border-[#292934] flex items-center justify-between">
            <span className="text-xs text-[#A8A6B3]">
              Need to check a suspicious text before reporting?
            </span>
            <button
              type="button"
              onClick={onNavigateToCheck}
              className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-[#241C12] border border-[#594426] text-[#FFB451] hover:text-[#FF9500] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              <Radar size={13} />
              <span>Go to Safety Check</span>
            </button>
          </div>
        )}
      </div>

      {/* Disclaimers & Safety Notice */}
      <div className="p-4 bg-[#14141C] border border-[#292934] rounded-2xl text-[11px] text-[#868494] space-y-1 leading-relaxed text-center">
        <p>{data.disclaimerNotice}</p>
        <p className="text-[10px] text-[#636270]">
          Never share OTPs, passwords, or remote-access PINs with anyone claiming to help retrieve stolen money.
        </p>
      </div>
    </div>
  );
}
