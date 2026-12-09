import React from "react";
import { Shield, Brain, Globe, Lock, ExternalLink, Phone } from "lucide-react";
import { SatarkMark } from "@/components/SatarkMark";
import { appLanguages, useAppLanguage, type AppLanguage } from "@/lib/app-language";

const points = [
  {
    icon: Brain,
    title: ["Looks beyond a number", "सिर्फ नंबर से आगे देखता है", "फक्त नंबरच्या पलीकडे पाहते"],
    text: [
      "Satark AI reads pressure, impersonation, and urgency inside a message — signals a number-only blocker cannot see.",
      "सतर्क AI संदेश में दबाव, नकल और जल्दी कराने के संकेत देखता है।",
      "सतर्क AI संदेशातील दबाव, नक्कल आणि घाईचे संकेत ओळखते.",
    ],
  },
  {
    icon: Globe,
    title: ["Choose your language", "अपनी भाषा चुनें", "तुमची भाषा निवडा"],
    text: [
      "Use Hindi, Marathi, or English for the app interface and analysis output.",
      "ऐप और विश्लेषण के लिए हिंदी, मराठी या English चुनें।",
      "अॅप आणि विश्लेषणासाठी हिंदी, मराठी किंवा English निवडा.",
    ],
  },
  {
    icon: Shield,
    title: ["A pause before you act", "कदम उठाने से पहले ठहरें", "कृती करण्यापूर्वी थांबा"],
    text: [
      "A risk score is a prompt to verify independently, not proof that a person or business is unsafe.",
      "जोखिम स्कोर अलग से जांचने का संकेत है, पक्का सबूत नहीं।",
      "धोका स्कोअर स्वतंत्रपणे तपासण्याचा इशारा आहे, खात्रीशीर पुरावा नाही.",
    ],
  },
];

export function AboutScreen() {
  const { language, setLanguage, t, languageLabel } = useAppLanguage();
  const languageIndex = language === "english" ? 0 : language === "hindi" ? 1 : 2;

  return (
    <div className="space-y-6 pb-24 max-w-xl mx-auto px-4 pt-2">
      {/* Brand card */}
      <div className="flex items-center gap-3">
        <div className="w-13 h-13 rounded-2xl bg-[#171720] border border-[#302E38] flex items-center justify-center p-2">
          <SatarkMark size={36} />
        </div>
        <div>
          <span className="font-space text-2xl font-bold tracking-tight text-[#F5F5F7] block">
            SATARK <span className="text-[#FF9500]">AI</span>
          </span>
          <p className="text-xs text-[#A8A6B3]">See the Risk. Stay सतर्क.</p>
        </div>
      </div>

      {/* Main explanation */}
      <div className="space-y-2">
        <h1 className="font-space text-3xl font-bold tracking-tight text-[#F5F5F7] leading-tight">
          {t.aboutTitle}
        </h1>
        <p className="text-sm text-[#B7B5C0] leading-relaxed">
          {t.aboutCopy}
        </p>
      </div>

      <div className="h-px bg-[#292934]" />

      {/* App Language Selector */}
      <div className="space-y-2">
        <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] block">
          {t.appLanguage}
        </span>
        <div className="grid grid-cols-3 gap-2">
          {appLanguages.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setLanguage(option)}
              className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer text-center ${
                language === option
                  ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                  : "bg-[#101017] border-[#30303A] text-[#A8A6B3] hover:text-[#F5F5F7]"
              }`}
            >
              {languageLabel(option)}
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-[#292934]" />

      {/* Core Features */}
      <div className="space-y-3">
        <span className="font-rajdhani text-xs font-bold tracking-widest text-[#FF9500] block">
          {t.whatWeLookFor}
        </span>
        <div className="space-y-3">
          {points.map((pt, i) => {
            const Icon = pt.icon;
            return (
              <div key={i} className="flex items-start gap-3 bg-[#171720] border border-[#292934] rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-[#241C12] border border-[#594426] flex items-center justify-center shrink-0 text-[#FF9500]">
                  <Icon size={20} />
                </div>
                <div className="space-y-1 flex-1">
                  <h3 className="font-space text-sm font-semibold text-[#F5F5F7]">
                    {pt.title[languageIndex]}
                  </h3>
                  <p className="text-xs text-[#A8A6B3] leading-relaxed">
                    {pt.text[languageIndex]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-[#26231A] border border-[#4A412A] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#D2C99B] leading-relaxed">
        <Lock size={18} className="shrink-0 text-[#F5C451] mt-0.5" />
        <p>{t.privacyNotice}</p>
      </div>

      {/* Official Reporting Helpline */}
      <div className="bg-[#171720] border border-[#292934] rounded-2xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#FFB451]">
          <Phone size={14} />
          <span>National Cyber Crime Helpline (India)</span>
        </div>
        <p className="text-xs text-[#A8A6B3]">
          Dial <strong className="text-[#F5F5F7]">1930</strong> or visit{" "}
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FF9500] underline inline-flex items-center gap-1"
          >
            cybercrime.gov.in <ExternalLink size={11} />
          </a>{" "}
          to report financial fraud or phishing immediately.
        </p>
      </div>
    </div>
  );
}
