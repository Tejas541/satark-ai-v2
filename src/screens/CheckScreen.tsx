import React, { useState, useEffect, useRef } from "react";
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Radio,
  FileText,
  Mic,
  MicOff,
  Upload,
  Volume2,
  Square,
  BookOpen,
  EyeOff,
  ChevronRight,
  ExternalLink,
  AlertTriangle,
  Lock,
  PhoneOff,
  CheckCircle2,
  X,
  Sparkles,
  RefreshCw,
  Info
} from "lucide-react";
import { SatarkMark } from "@/components/SatarkMark";
import { RiskGauge } from "@/components/RiskGauge";
import { useAppLanguage } from "@/lib/app-language";
import type { AnalysisLanguage, ScamAnalysis } from "@shared/scam-analysis";

const sampleText =
  "Congratulations! Your KYC will be blocked today. Click bit.ly/update-kyc-now and enter your OTP to avoid account suspension.";

const levelColors = {
  Low: "#48D597",
  Suspicious: "#F5C451",
  High: "#FF9500",
  Critical: "#FF6B35",
} as const;

const riskLabels: Record<AnalysisLanguage, Record<string, string>> = {
  hindi: { Low: "कम", Suspicious: "संदिग्ध", High: "उच्च", Critical: "गंभीर" },
  marathi: { Low: "कमी", Suspicious: "संशयास्पद", High: "उच्च", Critical: "गंभीर" },
  english: { Low: "Low", Suspicious: "Suspicious", High: "High", Critical: "Critical" },
};

const v2Labels: Record<
  AnalysisLanguage,
  {
    category: string;
    confidence: string;
    whyScore: string;
    highSignals: string;
    legitimateSignals: string;
    likelyGoal: string;
    recommendedActions: string;
    categoryNames: Record<string, string>;
    confidenceNames: Record<string, string>;
  }
> = {
  english: {
    category: "CATEGORY",
    confidence: "CONFIDENCE",
    whyScore: "WHY THIS SCORE?",
    highSignals: "RISK SIGNALS",
    legitimateSignals: "LEGITIMATE SIGNALS",
    likelyGoal: "WHAT IS THIS TRYING TO MAKE ME DO?",
    recommendedActions: "RECOMMENDED ACTIONS",
    categoryNames: {
      SAFE: "SAFE",
      "SPAM / PROMOTIONAL": "SPAM / PROMOTIONAL",
      SUSPICIOUS: "SUSPICIOUS",
      SCAM: "SCAM",
    },
    confidenceNames: { LOW: "LOW", MEDIUM: "MEDIUM", HIGH: "HIGH" },
  },
  hindi: {
    category: "श्रेणी",
    confidence: "विश्वास",
    whyScore: "यह स्कोर क्यों?",
    highSignals: "जोखिम संकेत",
    legitimateSignals: "वैध संकेत",
    likelyGoal: "यह आपसे क्या करवाना चाहता है?",
    recommendedActions: "सुझाए गए कदम",
    categoryNames: {
      SAFE: "सुरक्षित",
      "SPAM / PROMOTIONAL": "स्पैम / प्रचार",
      SUSPICIOUS: "संदिग्ध",
      SCAM: "स्कैम संकेत",
    },
    confidenceNames: { LOW: "कम", MEDIUM: "मध्यम", HIGH: "उच्च" },
  },
  marathi: {
    category: "वर्ग",
    confidence: "विश्वास",
    whyScore: "हा स्कोअर का?",
    highSignals: "धोका संकेत",
    legitimateSignals: "वैध संकेत",
    likelyGoal: "हे तुमच्याकडून काय करून घ्यायचा प्रयत्न करते?",
    recommendedActions: "सुचवलेल्या कृती",
    categoryNames: {
      SAFE: "सुरक्षित",
      "SPAM / PROMOTIONAL": "स्पॅम / प्रचार",
      SUSPICIOUS: "संशयास्पद",
      SCAM: "फसवणुकीचे संकेत",
    },
    confidenceNames: { LOW: "कमी", MEDIUM: "मध्यम", HIGH: "उच्च" },
  },
};

const urlVerificationLabels: Record<
  AnalysisLanguage,
  Record<string, string>
> = {
  english: {
    VERIFIED_THREAT: "Threat detected by Safe Browsing",
    NO_THREAT_FOUND: "No known threat detected — this does not mean the message is safe.",
    VERIFICATION_UNAVAILABLE: "URL verification unavailable",
  },
  hindi: {
    VERIFIED_THREAT: "खतरा मिला (Safe Browsing)",
    NO_THREAT_FOUND: "कोई ज्ञात खतरा नहीं मिला — इसका मतलब संदेश सुरक्षित है, यह नहीं है।",
    VERIFICATION_UNAVAILABLE: "URL सत्यापन उपलब्ध नहीं है",
  },
  marathi: {
    VERIFIED_THREAT: "धोका आढळला (Safe Browsing)",
    NO_THREAT_FOUND: "कोणताही ज्ञात धोका आढळला नाही — याचा अर्थ संदेश सुरक्षित आहे असे नाही.",
    VERIFICATION_UNAVAILABLE: "URL पडताळणी उपलब्ध नाही",
  },
};

export interface HistoryItem {
  id: string;
  content: string;
  analysis: ScamAnalysis;
  transcript?: string;
  createdAt: string;
}

interface CheckScreenProps {
  initialItem?: HistoryItem | null;
  initialText?: string | null;
  onClearInitialItem?: () => void;
  onClearInitialText?: () => void;
}

export function CheckScreen({
  initialItem,
  initialText,
  onClearInitialItem,
  onClearInitialText,
}: CheckScreenProps) {
  const { t } = useAppLanguage();
  const [inputMode, setInputMode] = useState<"text" | "audio">("text");
  const [content, setContent] = useState("");
  const [analysis, setAnalysis] = useState<ScamAnalysis | null>(null);
  const [transcript, setTranscript] = useState("");
  const [analysisLanguage, setAnalysisLanguage] = useState<AnalysisLanguage>("english");
  const [speechLanguage, setSpeechLanguage] = useState<"en" | "hi" | "mr">("en");
  const [audioFile, setAudioFile] = useState<{ name: string; size: number; base64: string; mimeType: string } | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [isBusy, setIsBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [readOpen, setReadOpen] = useState(true);
  const [phoneType, setPhoneType] = useState<"android" | "iphone" | "unsure" | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load from historical item if clicked
  useEffect(() => {
    if (initialItem) {
      setContent(initialItem.content);
      setAnalysis(initialItem.analysis);
      setTranscript(initialItem.transcript || "");
      if (initialItem.analysis.language) {
        setAnalysisLanguage(initialItem.analysis.language);
      }
      setInputMode(initialItem.transcript ? "audio" : "text");
      setReadOpen(true);
      setFormError("");
      onClearInitialItem?.();
    }
  }, [initialItem, onClearInitialItem]);

  // Load prefilled sample text if directed from Learn tab
  useEffect(() => {
    if (initialText) {
      setContent(initialText);
      setInputMode("text");
      setAnalysis(null);
      setTranscript("");
      setFormError("");
      onClearInitialText?.();
    }
  }, [initialText, onClearInitialText]);

  // Clean speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const saveToHistory = (item: HistoryItem) => {
    try {
      const stored = localStorage.getItem("satark-ai-history-v1");
      const list: HistoryItem[] = stored ? JSON.parse(stored) : [];
      const updated = [item, ...list.filter((x) => x.id !== item.id)].slice(0, 50);
      localStorage.setItem("satark-ai-history-v1", JSON.stringify(updated));
    } catch {
      // Ignore localStorage quotas
    }
  };

  const handleAnalyzeText = async () => {
    const val = content.trim();
    if (val.length < 6) {
      setFormError(t.retryAnalysis || "Add a little more text to check.");
      return;
    }
    setFormError("");
    setIsBusy(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: val, language: analysisLanguage }),
      });
      if (!res.ok) {
        throw new Error("Analysis failed");
      }
      const data: ScamAnalysis = await res.json();
      setAnalysis(data);
      setTranscript("");
      setReadOpen(true);
      setPhoneType(null);
      saveToHistory({
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        content: val,
        analysis: data,
        createdAt: new Date().toISOString(),
      });
    } catch {
      setFormError(t.retryAnalysis || "We could not check that message. Please try again.");
    } finally {
      setIsBusy(false);
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 12 * 1024 * 1024) {
      setFormError(t.audioLimit || "Use an audio file under 12 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const res = reader.result as string;
      const base64 = res.replace(/^data:[^;]+;base64,/, "");
      setAudioFile({
        name: file.name,
        size: file.size,
        base64,
        mimeType: file.type || "audio/mp3",
      });
      setFormError("");
      setAnalysis(null);
      setTranscript("");
    };
    reader.onerror = () => {
      setFormError(t.transcriptionFailed || "Failed to read audio file.");
    };
    reader.readAsDataURL(file);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        stream.getTracks().forEach((track) => track.stop());

        if (audioBlob.size > 12 * 1024 * 1024) {
          setFormError(t.audioLimit);
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          const res = reader.result as string;
          const base64 = res.replace(/^data:[^;]+;base64,/, "");
          setAudioFile({
            name: `live-recording-${new Date().toLocaleTimeString()}.webm`,
            size: audioBlob.size,
            base64,
            mimeType: "audio/webm",
          });
          setFormError("");
          setAnalysis(null);
          setTranscript("");
        };
        reader.readAsDataURL(audioBlob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch {
      setFormError("Microphone access was denied or is unavailable.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const handleAnalyzeAudio = async () => {
    if (!audioFile) {
      setFormError(t.transcriptionFailed || "Please upload or record audio first.");
      return;
    }
    setIsBusy(true);
    setFormError("");
    try {
      const res = await fetch("/api/transcribe-and-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audioBase64: audioFile.base64,
          mimeType: audioFile.mimeType,
          speechLanguage,
          analysisLanguage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to transcribe audio");
      }
      setTranscript(data.transcript);
      setContent(data.transcript);
      setAnalysis(data.analysis);
      setReadOpen(true);
      setPhoneType(null);
      saveToHistory({
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        content: data.transcript,
        analysis: data.analysis,
        transcript: data.transcript,
        createdAt: new Date().toISOString(),
      });
      setAudioFile(null);
    } catch (err: any) {
      setFormError(err.message || t.transcriptionFailed || "Could not transcribe audio.");
    } finally {
      setIsBusy(false);
    }
  };

  const speakResult = () => {
    if (!analysis || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    setIsSpeaking(true);

    const outLang = analysis.language || analysisLanguage;
    const actions = analysis.recommendedActions?.length
      ? analysis.recommendedActions
      : [analysis.recommendedAction];

    const highRisk = analysis.riskScore >= 50;
    const textParts = [
      riskLabels[outLang]?.[analysis.riskLevel] || analysis.riskLevel,
      transcript ? `${t.transcript}. ${transcript}` : "",
      analysis.likelyGoal,
      analysis.explanation,
      actions.join(". "),
      highRisk
        ? [t.blockNumber, t.doNotShare, t.doNotClick, t.reportFraud].join(". ")
        : t.lowRiskAdvice,
    ]
      .filter(Boolean)
      .join(". ");

    const utterance = new SpeechSynthesisUtterance(textParts);
    utterance.lang = outLang === "hindi" ? "hi-IN" : outLang === "marathi" ? "mr-IN" : "en-IN";
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const outputLanguage = analysis?.language || analysisLanguage;
  const isDevanagari = outputLanguage === "hindi" || outputLanguage === "marathi";
  const v2 = v2Labels[outputLanguage] || v2Labels.english;
  const scoreColor = analysis ? levelColors[analysis.riskLevel] || "#FF9500" : "#FF9500";
  const isHighRisk = analysis ? analysis.riskScore >= 50 : false;
  const actionsList = analysis?.recommendedActions?.length
    ? analysis.recommendedActions
    : analysis
    ? [analysis.recommendedAction]
    : [];

  const guideSteps =
    phoneType === "android"
      ? t.blockAndroid
      : phoneType === "iphone"
      ? t.blockIphone
      : t.blockUnsure;

  return (
    <div className="space-y-6 pb-36 max-w-xl mx-auto px-4 pt-2">
      {/* Brand Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SatarkMark size={36} />
          <span className="font-space text-2xl font-bold tracking-tight text-[#F5F5F7]">
            SATARK <span className="text-[#FF9500]">AI</span>
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171720] border border-[#302E38]">
          <span className="w-2 h-2 rounded-full bg-[#48D597] animate-pulse" />
          <span className="font-rajdhani text-xs font-semibold tracking-wider text-[#A8A6B3]">
            {t.safetyCheck}
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="space-y-2">
        <h1 className="font-space text-3xl font-bold text-[#F5F5F7] leading-tight tracking-tight">
          See the Risk. <br />
          Stay <span className="text-[#FF9500] font-devanagari font-bold">सतर्क.</span>
        </h1>
        <p className="text-[#A8A6B3] text-sm leading-relaxed max-w-md">
          {t.hero}
        </p>
      </div>

      {/* Main Input Card */}
      <div className="bg-[#171720] border border-[#302E38] rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl shadow-black/40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#251C11] flex items-center justify-center text-[#FF9500]">
            {inputMode === "text" ? <FileText size={18} /> : <Radio size={18} />}
          </div>
          <div>
            <h2 className="font-space text-sm font-semibold text-[#F5F5F7]">
              {t.whatCheck}
            </h2>
            <p className="text-xs text-[#A8A6B3]">{t.messageLink}</p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setInputMode("text");
              setFormError("");
            }}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
              inputMode === "text"
                ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                : "bg-[#101017] border-[#30303A] text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <FileText size={15} />
            <span>{t.text}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setInputMode("audio");
              setFormError("");
            }}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
              inputMode === "audio"
                ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                : "bg-[#101017] border-[#30303A] text-[#A8A6B3] hover:text-[#F5F5F7]"
            }`}
          >
            <Mic size={15} />
            <span>{t.callRecording}</span>
          </button>
        </div>

        {/* Input Views */}
        {inputMode === "text" ? (
          <div className="space-y-2">
            <textarea
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setFormError("");
              }}
              placeholder={t.pasteHere}
              rows={5}
              maxLength={5000}
              className="w-full bg-[#101017] border border-[#30303A] rounded-xl p-3 text-sm text-[#F5F5F7] placeholder-[#747281] focus:outline-none focus:border-[#FF9500] resize-y transition-colors leading-relaxed"
            />
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-[#747281]">{content.length}/5000</span>
              <button
                type="button"
                onClick={() => {
                  setContent(sampleText);
                  setFormError("");
                  setAnalysis(null);
                }}
                className="flex items-center gap-1.5 text-[#FFB451] hover:text-[#FF9500] font-semibold transition-colors cursor-pointer"
              >
                <Sparkles size={13} />
                <span>{t.example}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3 bg-[#101017] border border-[#30303A] rounded-xl space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-[#D2D0D8]">
                <Shield size={16} className="text-[#FFB451] shrink-0 mt-0.5" />
                <p className="leading-snug">{t.audioPrivacy}</p>
              </div>

              {audioFile ? (
                <div className="flex items-center justify-between p-2.5 bg-[#1B1B24] rounded-lg border border-[#30303A]">
                  <div className="truncate mr-2">
                    <p className="text-xs font-semibold text-[#F5F5F7] truncate">
                      {audioFile.name}
                    </p>
                    <p className="text-[11px] text-[#A8A6B3]">
                      {(audioFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAudioFile(null)}
                    className="p-1 hover:text-[#FF6B35] text-[#A8A6B3]"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : null}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*,video/*"
                  onChange={handleAudioUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#271F13] border border-[#594426] hover:bg-[#332616] text-[#FFB451] rounded-xl text-xs font-semibold transition-colors"
                >
                  <Upload size={15} />
                  <span>{t.uploadCall}</span>
                </button>

                <button
                  type="button"
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    isRecording
                      ? "bg-[#FF6B35] text-[#0A0A0F] animate-pulse"
                      : "bg-[#271F13] border border-[#594426] text-[#FFB451] hover:bg-[#332616]"
                  }`}
                >
                  {isRecording ? <Square size={15} /> : <Mic size={15} />}
                  <span>
                    {isRecording ? `${t.stopRecording} (${recordingSeconds}s)` : t.recordLive}
                  </span>
                </button>
              </div>
            </div>

            {/* Speech Language */}
            <div className="space-y-1.5">
              <span className="font-rajdhani text-[11px] font-bold tracking-wider text-[#A8A6B3] block">
                {t.speechLanguage}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "en", label: "English" },
                  { value: "hi", label: "हिंदी" },
                  { value: "mr", label: "मराठी" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSpeechLanguage(item.value as any)}
                    className={`py-2 px-2 rounded-lg border text-xs font-semibold transition-all text-center ${
                      speechLanguage === item.value
                        ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                        : "bg-[#101017] border-[#30303A] text-[#A8A6B3]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Output Language Selector */}
        <div className="space-y-1.5 pt-1">
          <span className="font-rajdhani text-[11px] font-bold tracking-wider text-[#A8A6B3] block">
            {t.outputLanguage}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "english", label: "English" },
              { value: "hindi", label: "हिंदी" },
              { value: "marathi", label: "मराठी" },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setAnalysisLanguage(item.value as AnalysisLanguage)}
                className={`py-2 px-2 rounded-lg border text-xs font-semibold transition-all text-center ${
                  analysisLanguage === item.value
                    ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                    : "bg-[#101017] border-[#30303A] text-[#A8A6B3]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Error message */}
        {formError && (
          <div className="p-3 bg-[#2A1917] border border-[#5A2B21] rounded-xl flex items-center gap-2 text-xs text-[#FFC2B4]">
            <AlertTriangle size={15} className="shrink-0 text-[#FF6B35]" />
            <span>{formError}</span>
          </div>
        )}

        {/* Action Button */}
        <button
          type="button"
          disabled={isBusy || isRecording}
          onClick={inputMode === "text" ? handleAnalyzeText : handleAnalyzeAudio}
          className="w-full h-13 py-3.5 px-4 bg-[#FF9500] hover:bg-[#FFA524] disabled:opacity-50 text-[#0A0A0F] font-space font-bold rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-lg shadow-[#FF9500]/20 cursor-pointer"
        >
          {isBusy ? (
            <>
              <RefreshCw size={18} className="animate-spin" />
              <span>{inputMode === "audio" ? t.transcribing : t.scanning}</span>
            </>
          ) : (
            <>
              <Radio size={18} />
              <span>{inputMode === "audio" ? t.transcribeAnalyze : t.analyzeMessage}</span>
              <ChevronRight size={18} />
            </>
          )}
        </button>

        <p className="text-[11px] text-[#777582] text-center px-4 leading-normal">
          {t.disclaimer}
        </p>
      </div>

      {/* Analysis Result Card */}
      {analysis && (
        <div className="bg-[#171720] border border-[#363542] rounded-2xl p-5 space-y-5 animate-fade-in shadow-2xl shadow-black/60">
          {/* Result Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="font-rajdhani text-xs font-bold tracking-widest text-[#A8A6B3]">
                {t.analysisComplete}
              </span>
              <h3
                className={`font-rajdhani text-3xl font-bold tracking-tight leading-none ${
                  isDevanagari ? "font-devanagari text-2xl" : ""
                }`}
                style={{ color: scoreColor }}
              >
                {riskLabels[outputLanguage]?.[analysis.riskLevel] || analysis.riskLevel}
              </h3>
              <div className="flex items-center gap-2 pt-1 flex-wrap">
                <span
                  className="text-[10px] font-rajdhani font-bold px-2.5 py-0.5 rounded-full border"
                  style={{ borderColor: scoreColor, color: scoreColor }}
                >
                  {v2.categoryNames[analysis.category] || analysis.category}
                </span>
                <span className="text-[11px] font-rajdhani text-[#A8A6B3]">
                  {v2.confidence}: {v2.confidenceNames[analysis.confidence] || analysis.confidence}
                </span>
              </div>
            </div>
            <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: scoreColor }} />
          </div>

          {/* Animated Gauge */}
          <RiskGauge score={analysis.riskScore} level={analysis.riskLevel} />

          {/* Read / Hear Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={speakResult}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-space text-xs font-bold transition-all cursor-pointer ${
                isSpeaking
                  ? "bg-[#F5C451] text-[#0A0A0F]"
                  : "bg-[#FF9500] text-[#0A0A0F] hover:bg-[#FFA524]"
              }`}
            >
              <Volume2 size={16} />
              <span>{isSpeaking ? t.stop : t.hear}</span>
            </button>
            <button
              type="button"
              onClick={() => setReadOpen((prev) => !prev)}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-space text-xs font-bold bg-[#271F13] border border-[#594426] text-[#FFB451] hover:bg-[#332616] transition-colors cursor-pointer"
            >
              {readOpen ? <EyeOff size={16} /> : <BookOpen size={16} />}
              <span>{readOpen ? t.hide : t.read}</span>
            </button>
          </div>

          {readOpen && (
            <div className="space-y-4 pt-2 border-t border-[#292934] text-sm">
              {/* Transcript Display */}
              {transcript && (
                <div className="bg-[#101017] border border-[#30303A] rounded-xl p-3 space-y-2">
                  <span className="font-space text-xs font-bold tracking-wider text-[#A8A6B3]">
                    {t.transcript}
                  </span>
                  <p className="text-sm text-[#E0DEE5] leading-relaxed italic">
                    "{transcript}"
                  </p>
                  <p className="text-xs text-[#D2C99B]">
                    {t.transcriptBased} {t.transcriptionNotice}
                  </p>
                </div>
              )}

              {/* Recommended Actions */}
              <div className="bg-[#101017] border border-[#30303A] rounded-xl p-3.5 flex items-start gap-3">
                <ShieldCheck size={20} className="shrink-0 mt-0.5" style={{ color: scoreColor }} />
                <div className="space-y-1.5 flex-1">
                  <h4 className="font-space text-xs font-bold text-[#FFB451] tracking-wider">
                    {v2.recommendedActions}
                  </h4>
                  <ul className="space-y-1 text-xs text-[#D2D0D8]">
                    {actionsList.map((action, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#FF9500]">•</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Likely Goal */}
              {analysis.likelyGoal && (
                <div className="bg-[#201A12] border border-[#594426] rounded-xl p-3.5 flex items-start gap-3">
                  <AlertTriangle size={18} className="shrink-0 text-[#FF9500] mt-0.5" />
                  <div className="space-y-1 flex-1">
                    <span className="font-space text-[11px] font-bold text-[#FFCB75] tracking-wide block">
                      {v2.likelyGoal}
                    </span>
                    <p className={`text-xs text-[#E0D7C1] leading-relaxed ${isDevanagari ? "font-devanagari text-sm" : ""}`}>
                      {analysis.likelyGoal}
                    </p>
                  </div>
                </div>
              )}

              {/* Why this score? */}
              <div className="space-y-1.5">
                <span className="font-space text-xs font-bold tracking-wider text-[#A8A6B3] block">
                  {v2.whyScore}
                </span>
                <p className={`text-xs sm:text-sm text-[#E0DEE5] leading-relaxed ${isDevanagari ? "font-devanagari text-sm" : ""}`}>
                  {analysis.explanation}
                </p>
              </div>

              {/* Risk Signals */}
              {analysis.riskSignals?.length > 0 && (
                <div className="bg-[#251917] border border-[#5C332B] rounded-xl p-3.5 space-y-2.5">
                  <span className="font-space text-[11px] font-bold text-[#FFAC8D] tracking-wider block">
                    {v2.highSignals}
                  </span>
                  <div className="space-y-2">
                    {analysis.riskSignals.map((signal, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs">
                        <span className="w-2 h-2 rounded-full bg-[#FF6B35] shrink-0 mt-1.5" />
                        <div>
                          <span className="font-rajdhani font-bold text-[#C8C4CF] tracking-wide block">
                            {signal.type.replace(/_/g, " ")}
                          </span>
                          <span className={`text-[#E0DEE5] ${isDevanagari ? "font-devanagari" : ""}`}>
                            {signal.evidence}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Legitimate Signals */}
              {analysis.legitimateSignals?.length > 0 && (
                <div className="bg-[#13231F] border border-[#285749] rounded-xl p-3.5 space-y-2.5">
                  <span className="font-space text-[11px] font-bold text-[#83DCB7] tracking-wider block">
                    {v2.legitimateSignals}
                  </span>
                  <div className="space-y-2">
                    {analysis.legitimateSignals.map((signal, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs">
                        <span className="w-2 h-2 rounded-full bg-[#48D597] shrink-0 mt-1.5" />
                        <div>
                          <span className="font-rajdhani font-bold text-[#C8C4CF] tracking-wide block">
                            {signal.type.replace(/_/g, " ")}
                          </span>
                          <span className={`text-[#E0DEE5] ${isDevanagari ? "font-devanagari" : ""}`}>
                            {signal.evidence}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Manipulation Tactics */}
              {analysis.tactics?.length > 0 && (
                <div className="space-y-2">
                  <span className="font-space text-xs font-bold tracking-wider text-[#A8A6B3] block">
                    {t.tactics}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.tactics.map((tactic, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full text-xs font-rajdhani font-semibold bg-[#271F13] border border-[#594426] text-[#FFD28A]"
                      >
                        {tactic}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* URL & Link Findings */}
              {(analysis.urlFindings?.length > 0 || analysis.urlVerification) && (
                <div className="space-y-2">
                  <span className="font-space text-xs font-bold tracking-wider text-[#A8A6B3] block">
                    {t.links}
                  </span>
                  {analysis.urlVerification && (
                    <div
                      className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                        analysis.urlVerification === "VERIFIED_THREAT"
                          ? "bg-[#2A1917] border-[#5A2B21] text-[#FF8F70]"
                          : analysis.urlVerification === "VERIFICATION_UNAVAILABLE"
                          ? "bg-[#26231A] border-[#4A412A] text-[#F5C451]"
                          : "bg-[#14141C] border-[#292934] text-[#A8A6B3]"
                      }`}
                    >
                      <ExternalLink size={14} className="shrink-0" />
                      <span>{urlVerificationLabels[outputLanguage]?.[analysis.urlVerification]}</span>
                    </div>
                  )}
                  {analysis.urlFindings?.map((finding, idx) => (
                    <div
                      key={idx}
                      className="p-2 border-t border-[#292934] text-xs text-[#D2D0D8] flex items-start gap-2"
                    >
                      <span className="text-[#F5C451]">🔗</span>
                      <span>{finding}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* High Risk Urgent Guidance */}
              {isHighRisk && (
                <div className="bg-[#201A12] border border-[#594426] rounded-xl p-4 space-y-3.5">
                  <h4 className="font-space text-sm font-bold text-[#FFCB75]">
                    {t.whatNow}
                  </h4>
                  <div className="space-y-2.5 text-xs text-[#E0D7C1]">
                    <div className="flex items-center gap-2.5">
                      <PhoneOff size={16} className="text-[#FF9500] shrink-0" />
                      <span>{t.blockNumber}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Lock size={16} className="text-[#FF9500] shrink-0" />
                      <span>{t.doNotShare}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <AlertTriangle size={16} className="text-[#FF9500] shrink-0" />
                      <span>{t.doNotClick}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldAlert size={16} className="text-[#FF9500] shrink-0" />
                      <span>{t.reportFraud}</span>
                    </div>
                  </div>

                  {/* Interactive Phone Blocking Guide */}
                  <div className="pt-2 border-t border-[#594426]/60">
                    <button
                      type="button"
                      onClick={() => setPhoneType((prev) => (prev ? null : "unsure"))}
                      className="w-full flex items-center justify-between text-xs font-semibold text-[#FFB451] hover:text-[#FF9500] cursor-pointer"
                    >
                      <span>{t.blockHelp}</span>
                      <ChevronRight
                        size={15}
                        className={`transition-transform ${phoneType ? "rotate-90" : ""}`}
                      />
                    </button>

                    {phoneType && (
                      <div className="mt-3 p-3 bg-[#101017] rounded-xl space-y-3">
                        <span className="text-xs font-semibold text-[#F5F5F7] block">
                          {t.whichPhone}
                        </span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {(["android", "iphone", "unsure"] as const).map((device) => (
                            <button
                              key={device}
                              type="button"
                              onClick={() => setPhoneType(device)}
                              className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all ${
                                phoneType === device
                                  ? "bg-[#2A1D0A] border-[#FF9500] text-[#FFB451]"
                                  : "bg-[#171720] border-[#30303A] text-[#A8A6B3]"
                              }`}
                            >
                              {device === "android"
                                ? t.android
                                : device === "iphone"
                                ? t.iphone
                                : t.notSure}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2 pt-1">
                          {(guideSteps as string[]).map((step, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-[#E0DEE5]">
                              <span className="w-5 h-5 rounded-full bg-[#FF9500] text-[#0A0A0F] font-rajdhani font-bold flex items-center justify-center shrink-0 text-xs">
                                {idx + 1}
                              </span>
                              <span className="pt-0.5">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
