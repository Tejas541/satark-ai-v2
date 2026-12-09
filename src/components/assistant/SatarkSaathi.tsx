import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  X,
  Minus,
  Send,
  Sparkles,
  ExternalLink,
  Radar,
  BookOpen,
  ShieldAlert,
  History,
  Info,
  Globe,
  Copy,
  Check,
  AlertTriangle,
  Bug,
  HelpCircle,
  BarChart3,
  PhoneCall,
  Settings,
  Clock,
  Trash2,
  RotateCcw,
  PlusCircle,
  Eye,
  AlertCircle,
  ChevronLeft,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Square,
} from "lucide-react";
import { OWL_AVATAR_IMAGE, OWL_MASCOT_IMAGE } from "@/assets/mascot";
import {
  ASSISTANT_IDENTITY,
  ASSISTANT_UI_TEXT,
  QUICK_ACTIONS,
  PROBLEM_CATEGORIES,
  findMatchingFAQ,
  type QuickAction,
  type SupportedLanguage,
} from "@/data/assistantKnowledge";
import {
  getSavedChats,
  saveChat,
  deleteSavedChat,
  clearAllSavedChats,
  type AssistantSavedChat,
  type AssistantMessage,
} from "@/lib/assistant-storage";
import {
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  getRecognitionLocale,
  speakText,
  stopSpeech,
} from "@/lib/assistant-speech";

interface SatarkSaathiProps {
  onNavigateTab: (tab: "check" | "learn" | "report" | "history" | "about") => void;
  currentTab: "check" | "learn" | "report" | "history" | "about";
}

export function SatarkSaathi({ onNavigateTab, currentTab }: SatarkSaathiProps) {
  const [lang, setLanguage] =
  useState<SupportedLanguage>("english");

  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState<"chat" | "history">("chat");

  // Conversation session state
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [chatCreatedAt, setChatCreatedAt] = useState<number | null>(null);
  const [isReadOnly, setIsReadOnly] = useState(false);

  // Close confirmation modal
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Saved chats state
  const [savedChats, setSavedChats] = useState<AssistantSavedChat[]>([]);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  // Voice Input (Microphone) State
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Spoken Responses (Text-to-Speech) State
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  // In-Chat Problem Report state
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportMode, setReportMode] = useState<"edit" | "review">("edit");
  const [reportCategory, setReportCategory] = useState("bug");
  const [reportDesc, setReportDesc] = useState("");
  const [reportScreen, setReportScreen] = useState(currentTab);
  const [reportCopied, setReportCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);

  // Load saved chats on mount
  const refreshSavedChats = useCallback(() => {
    const chats = getSavedChats();
    setSavedChats(chats);
  }, []);

  useEffect(() => {
    refreshSavedChats();
  }, [refreshSavedChats]);

  // Auto-scroll to bottom of chat
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (isOpen && activeView === "chat") {
      scrollToBottom();
    }
  }, [isOpen, activeView, messages, isTyping, showReportForm, reportMode, isListening, scrollToBottom]);

  // Focus input when opened in interactive chat mode
  useEffect(() => {
    if (isOpen && activeView === "chat" && !showReportForm && !isReadOnly && !showCloseConfirm && !isListening) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, activeView, showReportForm, isReadOnly, showCloseConfirm, isListening]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSpeech();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  // Close or minimize on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        if (showCloseConfirm) {
          setShowCloseConfirm(false);
        } else if (showReportForm) {
          handleDiscardReport();
        } else if (activeView === "history") {
          setActiveView("chat");
        } else {
          handleMinimize();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, showCloseConfirm, showReportForm, activeView]);

  // Auto-speak new assistant message if speaker is enabled
  const triggerAutoSpeechIfEnabled = useCallback(
    (messageId: string, text: string) => {
      if (!isSpeechEnabled || isListening || isReadOnly) return;
      speakText(text, lang, {
        onStart: () => {
          setIsSpeaking(true);
          setSpeakingMessageId(messageId);
        },
        onEnd: () => {
          setIsSpeaking(false);
          setSpeakingMessageId(null);
        },
        onError: () => {
          setIsSpeaking(false);
          setSpeakingMessageId(null);
        },
      });
    },
    [isSpeechEnabled, isListening, isReadOnly, lang]
  );

  // 1. Minimize button (—): hides panel, keeps chat in memory, stops active speech
  const handleMinimize = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
    if (isListening) handleCancelListening();
    setIsOpen(false);
  };

  // 2. Close button (×): prompts to save or discard, stops speech
  const handleCloseClick = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
    if (isListening) handleCancelListening();

    const hasUserMessages = messages.some((m) => m.role === "user");

    // If currently viewing read-only saved chat or no user messages exist, close cleanly without modal
    if (!hasUserMessages || isReadOnly) {
      setIsOpen(false);
      setMessages([]);
      setInputValue("");
      setCurrentChatId(null);
      setChatCreatedAt(null);
      setIsReadOnly(false);
      setShowReportForm(false);
      setActiveView("chat");
      return;
    }

    // Otherwise show Save & Close confirmation dialog
    setSaveError(null);
    setShowCloseConfirm(true);
  };

  // Close Confirmation: Save & Close
  const handleSaveAndClose = () => {
    const firstUserMsg = messages.find((m) => m.role === "user");
    const rawTitle = firstUserMsg ? firstUserMsg.content.slice(0, 45).trim() : "Conversation";
    const title = rawTitle.length >= 45 ? `${rawTitle}...` : rawTitle;

    const chatToSave: AssistantSavedChat = {
      id: currentChatId || `chat-${Date.now()}`,
      title,
      createdAt: chatCreatedAt || Date.now(),
      updatedAt: Date.now(),
      language: lang,
      messages,
    };

    const result = saveChat(chatToSave);
    if (!result.success) {
      setSaveError(result.error || "Storage failed. Messages preserved.");
      return;
    }

    setShowCloseConfirm(false);
    setMessages([]);
    setInputValue("");
    setCurrentChatId(null);
    setChatCreatedAt(null);
    setIsReadOnly(false);
    setShowReportForm(false);
    setActiveView("chat");
    setIsOpen(false);
    refreshSavedChats();
  };

  // Close Confirmation: Close Without Saving
  const handleCloseWithoutSaving = () => {
    setShowCloseConfirm(false);
    setMessages([]);
    setInputValue("");
    setCurrentChatId(null);
    setChatCreatedAt(null);
    setIsReadOnly(false);
    setShowReportForm(false);
    setActiveView("chat");
    setIsOpen(false);
  };

  // Close Confirmation: Cancel
  const handleCancelClose = () => {
    setShowCloseConfirm(false);
    setSaveError(null);
  };

  // 3. Tab Navigation: navigates to tab AND minimizes assistant automatically
  const handleActionNavigation = (tab: "check" | "learn" | "report" | "history" | "about") => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
    if (isListening) handleCancelListening();
    onNavigateTab(tab);
    setIsOpen(false);
  };

  // 4. Start a fresh new chat session
  const handleStartNewChat = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
    if (isListening) handleCancelListening();

    setMessages([]);
    setInputValue("");
    setCurrentChatId(`chat-${Date.now()}`);
    setChatCreatedAt(Date.now());
    setIsReadOnly(false);
    setShowReportForm(false);
    setActiveView("chat");
  };

  // 5. Open a saved chat in read-only mode
  const handleOpenSavedChat = (chat: AssistantSavedChat) => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
    if (isListening) handleCancelListening();

    setMessages(chat.messages);
    setCurrentChatId(chat.id);
    setChatCreatedAt(chat.createdAt);
    setIsReadOnly(true);
    setShowReportForm(false);
    setActiveView("chat");
  };

  // 6. Continue an archived chat in a new session
  const handleContinueAsNewChat = () => {
    setIsReadOnly(false);
    setCurrentChatId(`chat-${Date.now()}`);
    setChatCreatedAt(Date.now());
  };

  // 7. Delete an individual saved chat
  const handleDeleteChat = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteSavedChat(id);
    setDeleteConfirmId(null);
    refreshSavedChats();
  };

  // 8. Clear all saved chats
  const handleClearAllSavedChats = () => {
    if (!confirmClearHistory) {
      setConfirmClearHistory(true);
      setTimeout(() => setConfirmClearHistory(false), 4000);
      return;
    }
    clearAllSavedChats();
    setConfirmClearHistory(false);
    refreshSavedChats();
  };

  // ==========================================
  // VOICE INPUT (MICROPHONE) HANDLERS
  // ==========================================

  const handleStartListening = () => {
    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
    setSpeechError(null);

    if (!isSpeechRecognitionSupported()) {
      setSpeechError(ASSISTANT_UI_TEXT.micUnsupported[lang]);
      return;
    }

    try {
      const SpeechRecognitionClass =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognitionClass();

      recognition.lang = getRecognitionLocale(lang);
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let interim = "";
        let final = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const text = (final || interim).trim();
        if (text) {
          // Put recognized speech into inputValue for review and editing! NEVER auto-send!
          setInputValue(text);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn("[SATARK Saathi Speech] Recognition error:", event.error);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setSpeechError(ASSISTANT_UI_TEXT.micPermissionDenied[lang]);
        } else if (event.error === "no-speech") {
          setSpeechError(ASSISTANT_UI_TEXT.micNoSpeech[lang]);
        } else {
          setSpeechError(ASSISTANT_UI_TEXT.micError[lang]);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn("[SATARK Saathi Speech] Failed to start recognition:", err);
      setSpeechError(ASSISTANT_UI_TEXT.micError[lang]);
      setIsListening(false);
    }
  };

  const handleStopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setIsListening(false);
  };

  const handleCancelListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    setIsListening(false);
    setSpeechError(null);
  };

  // ==========================================
  // SPOKEN REPLIES (TEXT-TO-SPEECH) HANDLERS
  // ==========================================

  const handleToggleSpeech = () => {
    if (isSpeechEnabled) {
      stopSpeech();
      setIsSpeaking(false);
      setSpeakingMessageId(null);
      setIsSpeechEnabled(false);
    } else {
      setIsSpeechEnabled(true);
    }
  };

  const handleTogglePlayMessage = (msgId: string, content: string) => {
    if (isSpeaking && speakingMessageId === msgId) {
      stopSpeech();
      setIsSpeaking(false);
      setSpeakingMessageId(null);
      return;
    }

    stopSpeech();
    setSpeakingMessageId(msgId);
    speakText(content, lang, {
      onStart: () => {
        setIsSpeaking(true);
        setSpeakingMessageId(msgId);
      },
      onEnd: () => {
        setIsSpeaking(false);
        setSpeakingMessageId(null);
      },
      onError: () => {
        setIsSpeaking(false);
        setSpeakingMessageId(null);
      },
    });
  };

  // ==========================================
  // SEND MESSAGE LOGIC
  // ==========================================

  const handleSendMessage = async (textToSend?: string, actionId?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

    if (isListening) {
      handleStopListening();
    }

    stopSpeech();
    setIsSpeaking(false);
    setSpeakingMessageId(null);

    if (!currentChatId) {
      setCurrentChatId(`chat-${Date.now()}`);
      setChatCreatedAt(Date.now());
    }

    const userMessage: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // 1. Try local FAQ matching first for instant response
    const localMatch = findMatchingFAQ(text, lang, actionId);
    if (localMatch) {
      setTimeout(() => {
        const botMessage: AssistantMessage = {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: localMatch.answer[lang],
          action: localMatch.action
            ? {
                tab: localMatch.action.tab,
                buttonText: localMatch.action.buttonText[lang],
              }
            : undefined,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
        triggerAutoSpeechIfEnabled(botMessage.id, botMessage.content);
      }, 350);
      return;
    }

    // 2. Query server assistant endpoint
    try {
      const historyPayload = messages.slice(-4).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          language: lang,
          history: historyPayload,
        }),
      });

      if (!res.ok) throw new Error("Assistant response error");
      const data = await res.json();

      const botMessage: AssistantMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: data.reply || ASSISTANT_IDENTITY.greeting[lang],
        action: data.action,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, botMessage]);
      triggerAutoSpeechIfEnabled(botMessage.id, botMessage.content);
    } catch (err) {
      console.warn("[SATARK Saathi] API chat failed, falling back to local guidance:", err);
      const fallbackReply =
        lang === "hindi"
          ? "मैं आपकी सहायता के लिए तैयार हूँ! आप सुरक्षा जांच (Check), घोटालों की जानकारी (Learn), या आपातकालीन कदम (Report) के बारे में पूछ सकते हैं।"
          : lang === "marathi"
          ? "मी तुमच्या मदतीसाठी सदैव तयार आहे! तुम्ही सुरक्षा तपासणी (Check), फसवणुकीची माहिती (Learn), किंवा तातडीच्या तक्रारीबाबत (Report) विचारू शकता."
          : "I'm here to assist you! You can ask about using Safety Check, exploring Learn topics, or emergency recovery in the Report tab.";

      const fallbackBotMessage: AssistantMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: fallbackReply,
        action: {
          tab: "learn",
          buttonText:
            lang === "hindi"
              ? "सीखें टैब देखें"
              : lang === "marathi"
              ? "शिका टॅब उघडा"
              : "Explore Learn Tab",
        },
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, fallbackBotMessage]);
      triggerAutoSpeechIfEnabled(fallbackBotMessage.id, fallbackBotMessage.content);
    } finally {
      setIsTyping(false);
    }
  };

  // Quick Action Handler
  const handleQuickAction = (action: QuickAction) => {
    if (action.id === "report_problem") {
      setShowReportForm(true);
      setReportMode("edit");
      setReportCopied(false);
      setCopyError(null);
      return;
    }
    const query = action.prompt[lang] || action.prompt.english;
    handleSendMessage(query, action.id);
  };

  // Problem Report Draft Generator
  const getReportDraftText = () => {
    const categoryObj = PROBLEM_CATEGORIES.find((c) => c.id === reportCategory);
    const categoryName = categoryObj ? categoryObj.label[lang] : reportCategory;

    return `==============================
SATARK AI — Issue Report Draft
==============================
Date: ${new Date().toISOString()}
Language: ${lang}
Affected Screen: ${reportScreen.toUpperCase()}
Category: ${categoryName}

Description:
${reportDesc.trim() || "(No description provided)"}

(Note: Prepared via SATARK Saathi in-app assistant. Does not contain passwords or financial secrets.)
==============================`;
  };

  const handleCopyReport = async () => {
    const reportDraft = getReportDraftText();
    setCopyError(null);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(reportDraft);
        setReportCopied(true);
        setTimeout(() => setReportCopied(false), 4000);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      setCopyError(
        lang === "hindi"
          ? "क्लिपबोर्ड पर कॉपी नहीं हो सका। कृपया ऊपर दिए गए बॉक्स से टेक्स्ट को मैनुअल कॉपी करें।"
          : lang === "marathi"
          ? "क्लिपबोर्डवर कॉपी करणे शक्य झाले नाही. कृपया वरील बॉक्समधील मजकूर मॅन्युअली कॉपी करा."
          : "Could not auto-copy. Please manually select and copy the text from the preview box."
      );
    }
  };

  const handleDiscardReport = () => {
    setShowReportForm(false);
    setReportMode("edit");
    setReportDesc("");
    setReportCopied(false);
    setCopyError(null);
  };

  const getQuickActionIcon = (iconType: QuickAction["icon"]) => {
    switch (iconType) {
      case "score":
        return <BarChart3 size={15} className="text-[#F97316]" />;
      case "learn":
        return <BookOpen size={15} className="text-[#EA580C]" />;
      case "report":
        return <AlertTriangle size={15} className="text-[#EF4444]" />;
      case "faq":
        return <HelpCircle size={15} className="text-[#F59E0B]" />;
      case "features":
        return <Settings size={15} className="text-[#0284C7]" />;
      case "emergency":
        return <PhoneCall size={15} className="text-[#10B981]" />;
    }
  };

  const getTabIcon = (tabName: string) => {
    switch (tabName) {
      case "check":
        return <Radar size={13} />;
      case "learn":
        return <BookOpen size={13} />;
      case "report":
        return <ShieldAlert size={13} />;
      case "history":
        return <History size={13} />;
      case "about":
        return <Info size={13} />;
      default:
        return <ExternalLink size={13} />;
    }
  };

  return (
    <>
      {/* Floating Launcher Button (visible on all tabs when closed) */}
      {!isOpen && (
        <div className="fixed bottom-20 right-4 sm:bottom-22 sm:right-6 z-40 group">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Ask SATARK Saathi"
            className="relative w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#F97316] p-0.5 shadow-xl shadow-[#F97316]/25 ring-4 ring-[#F97316]/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center"
          >
            <img
              src={OWL_AVATAR_IMAGE}
              alt={ASSISTANT_IDENTITY.name}
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover shadow-inner"
            />
            {/* Online Indicator Badge */}
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#22C55E] border-2 border-[#0A0A0F] rounded-full" />
          </button>

          {/* Tooltip on Hover */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center pointer-events-none">
            <div className="bg-[#171720]/95 backdrop-blur-md border border-[#302E38] text-[#F5F5F7] text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap">
              <span>
                {lang === "hindi"
                  ? "SATARK Saathi से पूछें"
                  : lang === "marathi"
                  ? "SATARK Saathi ला विचारा"
                  : "Ask SATARK Saathi"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Assistant Panel (Light Theme: #FFF7ED) */}
      {isOpen && (
        <div
          ref={popupRef}
          role="dialog"
          aria-label="SATARK Saathi Assistant"
          className="fixed bottom-[68px] sm:bottom-20 right-2 sm:right-6 left-2 sm:left-auto w-auto sm:w-[410px] max-w-[420px] h-[580px] max-h-[calc(100dvh-130px)] sm:max-h-[620px] bg-[#FFF7ED] text-[#172033] rounded-3xl border border-[#FED7AA] shadow-2xl flex flex-col overflow-hidden font-sans transition-all duration-200 z-40"
        >
          {/* Header */}
          <div className="bg-[#FFFFFF] border-b border-[#FED7AA] px-3.5 py-2.5 flex items-center justify-between shrink-0 shadow-xs">
            <div className="flex items-center gap-2">
              <div className="relative w-9 h-9 rounded-full border-2 border-[#F97316] p-0.5 overflow-hidden shrink-0">
                <img
                  src={OWL_AVATAR_IMAGE}
                  alt={ASSISTANT_IDENTITY.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#22C55E] border border-white rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-space font-bold text-sm text-[#172033]">
                    SATARK <span className="text-[#F97316]">Saathi</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    <span className="text-[10px] font-medium text-[#16A34A] leading-none">Online</span>
                  </div>
                  {/* In-assistant language switch */}
                  <div className="flex items-center bg-[#FFF1E6] rounded-md p-0.5 border border-[#FED7AA]/60 text-[9.5px] font-bold">
                    {(["english", "hindi", "marathi"] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLanguage(opt)}
                        className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                          lang === opt
                            ? "bg-[#F97316] text-white shadow-2xs"
                            : "text-[#78716C] hover:text-[#172033]"
                        }`}
                      >
                        {opt === "english" ? "EN" : opt === "hindi" ? "HI" : "MR"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Header Controls: Speaker, Previous Chats, Minimize, Close */}
            <div className="flex items-center gap-1">
              {/* Speaker Toggle (Mute / Enable Spoken Responses) */}
              <button
                type="button"
                onClick={handleToggleSpeech}
                title={isSpeechEnabled ? ASSISTANT_UI_TEXT.speakerDisable[lang] : ASSISTANT_UI_TEXT.speakerEnable[lang]}
                aria-label={isSpeechEnabled ? ASSISTANT_UI_TEXT.speakerDisable[lang] : ASSISTANT_UI_TEXT.speakerEnable[lang]}
                className={`w-7.5 h-7.5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isSpeechEnabled
                    ? "bg-[#FFF1E6] text-[#EA580C] ring-1 ring-[#FED7AA]"
                    : "hover:bg-[#F5F5F4] text-[#A8A29E] hover:text-[#172033]"
                }`}
              >
                {isSpeechEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>

              {/* Previous Chats toggle */}
              <button
                type="button"
                onClick={() => {
                  if (activeView === "history") {
                    setActiveView("chat");
                  } else {
                    refreshSavedChats();
                    setActiveView("history");
                  }
                }}
                title={ASSISTANT_UI_TEXT.previousChats[lang]}
                aria-label={ASSISTANT_UI_TEXT.previousChats[lang]}
                className={`relative w-7.5 h-7.5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  activeView === "history"
                    ? "bg-[#FFF1E6] text-[#EA580C]"
                    : "hover:bg-[#F5F5F4] text-[#78716C] hover:text-[#172033]"
                }`}
              >
                <Clock size={15} />
                {savedChats.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[14px] h-[14px] bg-[#F97316] text-white text-[8.5px] font-bold rounded-full flex items-center justify-center px-1">
                    {savedChats.length}
                  </span>
                )}
              </button>

              {/* Minimize button (—): hides panel, keeps chat in memory */}
              <button
                type="button"
                onClick={handleMinimize}
                title={ASSISTANT_UI_TEXT.minimizeTooltip[lang]}
                aria-label={ASSISTANT_UI_TEXT.minimizeTooltip[lang]}
                className="w-7.5 h-7.5 rounded-full hover:bg-[#F5F5F4] text-[#78716C] hover:text-[#172033] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus size={15} />
              </button>

              {/* Close button (×): prompts to save or discard */}
              <button
                type="button"
                onClick={handleCloseClick}
                title={ASSISTANT_UI_TEXT.closeTooltip[lang]}
                aria-label={ASSISTANT_UI_TEXT.closeTooltip[lang]}
                className="w-7.5 h-7.5 rounded-full hover:bg-[#FEE2E2]/70 text-[#78716C] hover:text-[#EF4444] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Close Confirmation Modal */}
          {showCloseConfirm && (
            <div className="absolute inset-0 bg-[#0A0A0F]/60 backdrop-blur-xs z-50 p-4 flex items-center justify-center">
              <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-2xl p-4.5 shadow-2xl max-w-sm w-full space-y-3.5 text-[#172033]">
                <div className="flex items-center gap-2 text-[#EA580C] font-bold text-sm">
                  <AlertTriangle size={18} />
                  <span>{ASSISTANT_UI_TEXT.closeConfirmTitle[lang]}</span>
                </div>

                <p className="text-xs text-[#57534E] leading-relaxed">
                  {ASSISTANT_UI_TEXT.closeConfirmDesc[lang]}
                </p>

                {saveError && (
                  <div className="p-2.5 bg-[#FFF1F2] border border-[#FECDD3] rounded-xl text-[11px] text-[#9F1239] flex items-start gap-1.5">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    <span>{saveError}</span>
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  {/* Choice 1: Save & Close */}
                  <button
                    type="button"
                    onClick={handleSaveAndClose}
                    className="w-full py-2.5 px-3 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-98"
                  >
                    {ASSISTANT_UI_TEXT.saveAndClose[lang]}
                  </button>

                  {/* Choice 2: Close Without Saving */}
                  <button
                    type="button"
                    onClick={handleCloseWithoutSaving}
                    className="w-full py-2 px-3 bg-[#FFF7ED] hover:bg-[#FEE6D1] text-[#EA580C] border border-[#FED7AA] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {ASSISTANT_UI_TEXT.closeWithoutSaving[lang]}
                  </button>

                  {/* Choice 3: Cancel */}
                  <button
                    type="button"
                    onClick={handleCancelClose}
                    className="w-full py-1.5 px-3 text-[#78716C] hover:text-[#172033] rounded-xl text-xs font-medium transition-colors cursor-pointer"
                  >
                    {ASSISTANT_UI_TEXT.cancel[lang]}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW MODE: PREVIOUS SAVED CHATS */}
          {activeView === "history" ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-[#FFF7ED] min-h-0">
              <div className="flex items-center justify-between border-b border-[#FED7AA] pb-2.5">
                <div className="flex items-center gap-2 font-bold text-sm text-[#172033]">
                  <Clock size={16} className="text-[#F97316]" />
                  <span>{ASSISTANT_UI_TEXT.savedChatsTitle[lang]}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleStartNewChat();
                    setActiveView("chat");
                  }}
                  className="inline-flex items-center gap-1 py-1 px-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer shadow-2xs"
                >
                  <PlusCircle size={13} />
                  <span>{ASSISTANT_UI_TEXT.newChat[lang]}</span>
                </button>
              </div>

              {savedChats.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-2xl p-6 text-center space-y-2.5 my-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#EA580C]">
                    <Clock size={22} />
                  </div>
                  <p className="text-xs text-[#78716C] leading-relaxed">
                    {ASSISTANT_UI_TEXT.noSavedChats[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleStartNewChat();
                      setActiveView("chat");
                    }}
                    className="py-1.5 px-3 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                  >
                    {ASSISTANT_UI_TEXT.newChat[lang]}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {savedChats.map((chat) => (
                    <div
                      key={chat.id}
                      onClick={() => handleOpenSavedChat(chat)}
                      className="bg-[#FFFFFF] hover:bg-[#FFF1E6] border border-[#FED7AA] hover:border-[#F97316] rounded-2xl p-3 cursor-pointer transition-all shadow-2xs group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#172033] group-hover:text-[#EA580C] truncate">
                            {chat.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-[#78716C]">
                            <span>{new Date(chat.createdAt).toLocaleDateString()}</span>
                            <span>•</span>
                            <span className="uppercase">{chat.language}</span>
                            <span>•</span>
                            <span>{chat.messages.length} msgs</span>
                          </div>

                          {chat.hasRedactedSensitiveData && (
                            <p className="mt-1 text-[9.5px] text-[#E11D48] leading-tight">
                              {ASSISTANT_UI_TEXT.redactedNotice[lang]}
                            </p>
                          )}
                        </div>

                        {/* Delete action */}
                        {deleteConfirmId === chat.id ? (
                          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteChat(chat.id, e)}
                              className="px-2 py-1 bg-[#EF4444] text-white rounded-md text-[10px] font-bold cursor-pointer"
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirmId(null);
                              }}
                              className="px-2 py-1 bg-[#F5F5F4] text-[#78716C] rounded-md text-[10px] font-bold cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteConfirmId(chat.id);
                            }}
                            title={ASSISTANT_UI_TEXT.deleteChat[lang]}
                            className="text-[#A8A29E] hover:text-[#EF4444] p-1 rounded-md transition-colors cursor-pointer opacity-70 group-hover:opacity-100"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Clear all saved chats */}
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={handleClearAllSavedChats}
                      className={`text-[11px] font-semibold transition-colors cursor-pointer ${
                        confirmClearHistory
                          ? "text-[#EF4444] underline"
                          : "text-[#A8A29E] hover:text-[#EF4444]"
                      }`}
                    >
                      {confirmClearHistory
                        ? (lang === "hindi" ? "पुष्टि करें: सभी हटाएं?" : lang === "marathi" ? "खात्री करा: सर्व पुसायचे?" : "Confirm: Clear All?")
                        : ASSISTANT_UI_TEXT.clearAllChats[lang]}
                    </button>
                  </div>
                </div>
              )}

              {/* Storage Disclaimer */}
              <div className="p-2.5 bg-[#FFFFFF] border border-[#FED7AA] rounded-xl text-[10px] text-[#78716C] leading-snug">
                {ASSISTANT_UI_TEXT.storageNotice[lang]}
              </div>
            </div>
          ) : (
            /* VIEW MODE: ACTIVE / READ-ONLY CHAT */
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 text-xs no-scrollbar bg-[#FFF7ED] min-h-0">
              {/* Read-Only Banner when inspecting an archived chat */}
              {isReadOnly && (
                <div className="bg-[#FEF3C7] border border-[#FDE68A] rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#92400E]">
                    <Eye size={14} />
                    <span>{ASSISTANT_UI_TEXT.readOnlyBanner[lang]}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleContinueAsNewChat}
                    className="py-1 px-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-lg text-[10.5px] font-bold transition-colors cursor-pointer shadow-2xs"
                  >
                    {ASSISTANT_UI_TEXT.continueInNewChat[lang]}
                  </button>
                </div>
              )}

              {/* In-Chat Report a Problem Form */}
              {showReportForm ? (
                <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-2xl p-4 space-y-3.5 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#FEE6D1] pb-2">
                    <div className="flex items-center gap-2 text-[#EA580C] font-bold text-sm">
                      <Bug size={17} />
                      <span>
                        {reportMode === "review"
                          ? (lang === "hindi" ? "रिपोर्ट ड्राफ्ट की समीक्षा" : lang === "marathi" ? "तक्रार मसुद्याचे पुनरावलोकन" : "Review Report Draft")
                          : (lang === "hindi" ? "समस्या रिपोर्ट करें" : lang === "marathi" ? "समस्या नोंदवा" : "Report a Problem")}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleDiscardReport}
                      className="text-[#A8A29E] hover:text-[#172033] p-1 rounded-md cursor-pointer"
                      title={lang === "hindi" ? "बंद करें" : lang === "marathi" ? "बंद करा" : "Close"}
                    >
                      <X size={15} />
                    </button>
                  </div>

                  {reportMode === "edit" ? (
                    <>
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[#44403C]">
                          {lang === "hindi" ? "किस प्रकार की समस्या है?" : lang === "marathi" ? "समस्येचा प्रकार कोणता?" : "What kind of issue are you facing?"}
                        </label>
                        <select
                          value={reportCategory}
                          onChange={(e) => setReportCategory(e.target.value)}
                          className="w-full bg-[#FFF7ED] border border-[#FED7AA] rounded-xl px-3 py-2 text-xs text-[#172033] focus:outline-none focus:border-[#F97316]"
                        >
                          {PROBLEM_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.label[lang]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[#44403C]">
                          {lang === "hindi" ? "प्रभावित स्क्रीन (वैकल्पिक):" : lang === "marathi" ? "संबंधित स्क्रीन (पर्यायी):" : "Affected screen (optional):"}
                        </label>
                        <div className="grid grid-cols-5 gap-1 text-[10px]">
                          {(["check", "learn", "report", "history", "about"] as const).map((tab) => (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setReportScreen(tab)}
                              className={`py-1 rounded-lg border font-semibold uppercase transition-colors cursor-pointer ${
                                reportScreen === tab
                                  ? "bg-[#F97316] text-white border-[#F97316]"
                                  : "bg-[#FFF7ED] text-[#78716C] border-[#FED7AA] hover:text-[#172033]"
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[#44403C]">
                          {lang === "hindi" ? "समस्या का विवरण:" : lang === "marathi" ? "समस्येचे वर्णन:" : "Please describe the issue:"}
                        </label>
                        <textarea
                          rows={3}
                          value={reportDesc}
                          onChange={(e) => setReportDesc(e.target.value)}
                          placeholder={
                            lang === "hindi"
                              ? "संक्षिप्त विवरण दें... (पासवर्ड या निजी जानकारी न डालें)"
                              : lang === "marathi"
                              ? "थोडक्यात वर्णन द्या... (पासवर्ड किंवा खाजगी माहिती टाकू नका)"
                              : "Describe what happened... (Do not share sensitive personal information)"
                          }
                          className="w-full bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-2.5 text-xs text-[#172033] placeholder-[#A8A29E] focus:outline-none focus:border-[#F97316] resize-none"
                        />
                      </div>

                      {/* Privacy Warning */}
                      <div className="flex items-start gap-1.5 p-2 bg-[#FFF1F2] border border-[#FECDD3] rounded-xl text-[10.5px] text-[#9F1239] leading-tight">
                        <ShieldAlert size={14} className="shrink-0 mt-0.5 text-[#E11D48]" />
                        <span>
                          {lang === "hindi"
                            ? "गोपनीयता सूचना: कभी भी ओटीपी, पासवर्ड, कार्ड नंबर या यूपीआई पिन न लिखें।"
                            : lang === "marathi"
                            ? "गोपनीयता सूचना: ओटीपी, पासवर्ड किंवा कार्ड नंबर कधीही टाकू नका."
                            : "Privacy: Never write OTPs, passwords, card numbers, or UPI PINs here."}
                        </span>
                      </div>

                      {/* Action Buttons for Edit Mode */}
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setReportMode("review")}
                          className="flex-1 py-2 px-3 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm active:scale-98"
                        >
                          <Copy size={14} />
                          <span>
                            {lang === "hindi"
                              ? "ड्राफ्ट की समीक्षा करें"
                              : lang === "marathi"
                              ? "मसुद्याचे पुनरावलोकन करा"
                              : "Review Draft"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDiscardReport}
                          className="py-2 px-3 bg-[#F5F5F4] hover:bg-[#E7E5E4] text-[#78716C] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {lang === "hindi" ? "रद्द करें" : lang === "marathi" ? "रद्द करा" : "Discard"}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-[11px] text-[#78716C] leading-snug">
                        {lang === "hindi"
                          ? "कॉपी करने से पहले नीचे दिए गए ड्राफ्ट की समीक्षा करें। यह सीधे क्लिपबोर्ड पर कॉपी होगा (सर्वर पर नहीं भेजा जाता)।"
                          : lang === "marathi"
                          ? "कॉपी करण्यापूर्वी खालील मसुदा तपासा. हा मजकूर तुमच्या क्लिपबोर्डवर कॉपी होईल (सर्व्हरवर पाठवला जात नाही)."
                          : "Review your draft before copying. Copying puts it on your clipboard so you can share it. (It will not be sent to any server)."}
                      </p>

                      <div className="bg-[#171720] text-[#E2E8F0] p-2.5 rounded-xl border border-[#302E38] font-mono text-[10.5px] max-h-40 overflow-y-auto whitespace-pre-wrap leading-relaxed select-all">
                        {getReportDraftText()}
                      </div>

                      {copyError && (
                        <div className="p-2 bg-[#FFF1F2] border border-[#FECDD3] rounded-xl text-[10.5px] text-[#9F1239]">
                          {copyError}
                        </div>
                      )}

                      {/* Action Buttons for Review Mode */}
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleCopyReport}
                          className="flex-1 py-2 px-3 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm active:scale-98"
                        >
                          {reportCopied ? <Check size={14} /> : <Copy size={14} />}
                          <span>
                            {reportCopied
                              ? (lang === "hindi" ? "ड्राफ्ट कॉपी हो गया!" : lang === "marathi" ? "ड्राफ्ट कॉपी झाला!" : "Copied to Clipboard!")
                              : (lang === "hindi" ? "ड्राफ्ट कॉपी करें" : lang === "marathi" ? "ड्राफ्ट कॉपी करा" : "Copy Report Draft")}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setReportMode("edit")}
                          className="py-2 px-3 bg-[#FFF7ED] hover:bg-[#FEE6D1] text-[#EA580C] border border-[#FED7AA] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {lang === "hindi" ? "विवरण बदलें" : lang === "marathi" ? "बदल करा" : "Edit Details"}
                        </button>
                        <button
                          type="button"
                          onClick={handleDiscardReport}
                          className="py-2 px-3 bg-[#F5F5F4] hover:bg-[#E7E5E4] text-[#78716C] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {lang === "hindi" ? "रद्द करें" : lang === "marathi" ? "रद्द करा" : "Discard"}
                        </button>
                      </div>

                      {reportCopied && (
                        <div className="p-2 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-[10.5px] text-[#065F46] text-center font-medium leading-tight">
                          {lang === "hindi"
                            ? "रिपोर्ट ड्राफ्ट क्लिपबोर्ड पर कॉपी हो गया है! आप इसे टीम के साथ साझा कर सकते हैं। (यह स्वचालित रूप से सर्वर पर सबमिट नहीं होता)।"
                            : lang === "marathi"
                            ? "तक्रारीचा मसुदा क्लिपबोर्डवर कॉपी झाला आहे! आपण हा टीमसोबत शेअर करू शकता. (हा डेटा सर्व्हरवर आपोआप पाठवला जात नाही)."
                            : "Report draft copied to clipboard! You can paste and share this with the development team. (This is a local draft and is not automatically submitted to any server)."}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : null}

              {/* Initial Welcome Greeting Card */}
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full border border-[#FED7AA] overflow-hidden shrink-0 mt-0.5 bg-white">
                  <img
                    src={OWL_AVATAR_IMAGE}
                    alt={ASSISTANT_IDENTITY.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-2xl rounded-tl-sm p-3.5 shadow-xs max-w-[85%] space-y-2">
                  <p className="text-xs text-[#172033] leading-relaxed">
                    {ASSISTANT_IDENTITY.greeting[lang]}
                  </p>
                </div>
              </div>

              {/* Quick Action Chips (rendered when conversation has no user messages) */}
              {messages.length === 0 && !showReportForm && (
                <div className="space-y-2 pt-1 pl-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-bold tracking-wider text-[#A8A29E] uppercase block">
                      {lang === "hindi" ? "सुझाए गए सवाल" : lang === "marathi" ? "सुचवलेले प्रश्न" : "Suggested Queries"}
                    </span>
                    {savedChats.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveView("history")}
                        className="text-[10.5px] font-bold text-[#EA580C] hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <Clock size={11} />
                        <span>{ASSISTANT_UI_TEXT.previousChats[lang]} ({savedChats.length})</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {QUICK_ACTIONS.map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => handleQuickAction(action)}
                        className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] hover:bg-[#FFF1E6] border border-[#FED7AA] hover:border-[#F97316] rounded-xl text-left transition-all cursor-pointer group shadow-2xs"
                      >
                        <span className="shrink-0">{getQuickActionIcon(action.icon)}</span>
                        <span className="text-[11px] font-semibold text-[#172033] group-hover:text-[#EA580C] leading-tight line-clamp-2">
                          {action.label[lang]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Conversation Messages */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full border border-[#FED7AA] overflow-hidden shrink-0 mt-0.5 bg-white">
                      <img
                        src={OWL_AVATAR_IMAGE}
                        alt={ASSISTANT_IDENTITY.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed space-y-2 shadow-xs ${
                      msg.role === "user"
                        ? "bg-[#F97316] text-white rounded-br-sm"
                        : "bg-[#FFFFFF] text-[#172033] border border-[#FED7AA] rounded-tl-sm"
                    }`}
                  >
                    <div className="whitespace-pre-line">
  {msg.role === "assistant"
    ? msg.content.split(/(\*\*[\s\S]+?\*\*)/g).map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )
    : msg.content}
</div>

                    {/* Spoken Audio Replay Controls for Assistant message */}
                    {msg.role === "assistant" && (
                      <div className="flex items-center justify-between pt-1 border-t border-[#FEE6D1] text-[10.5px]">
                        <span className="text-[#A8A29E] font-medium">SATARK Saathi</span>
                        <button
                          type="button"
                          onClick={() => handleTogglePlayMessage(msg.id, msg.content)}
                          title={
                            isSpeaking && speakingMessageId === msg.id
                              ? ASSISTANT_UI_TEXT.stopAudio[lang]
                              : ASSISTANT_UI_TEXT.replayAudio[lang]
                          }
                          aria-label={
                            isSpeaking && speakingMessageId === msg.id
                              ? ASSISTANT_UI_TEXT.stopAudio[lang]
                              : ASSISTANT_UI_TEXT.replayAudio[lang]
                          }
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                            isSpeaking && speakingMessageId === msg.id
                              ? "bg-[#FEE2E2] text-[#DC2626] font-bold"
                              : "hover:bg-[#FFF7ED] text-[#78716C] hover:text-[#EA580C]"
                          }`}
                        >
                          {isSpeaking && speakingMessageId === msg.id ? (
                            <>
                              <Square size={10} className="fill-current" />
                              <span>{ASSISTANT_UI_TEXT.stopAudio[lang]}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 size={12} />
                              <span>{ASSISTANT_UI_TEXT.replayAudio[lang]}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Contextual Action Button if response points to a tab */}
                    {msg.action && (
                      <div className="pt-1.5 border-t border-[#FEE6D1]">
                        <button
                          type="button"
                          onClick={() => {
                            if (msg.action) {
                              handleActionNavigation(msg.action.tab);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-[#FFF7ED] hover:bg-[#FEE6D1] text-[#EA580C] border border-[#FED7AA] rounded-xl text-[11px] font-bold transition-all cursor-pointer shadow-2xs"
                        >
                          {getTabIcon(msg.action.tab)}
                          <span>{msg.action.buttonText}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full border border-[#FED7AA] overflow-hidden shrink-0 bg-white">
                    <img
                      src={OWL_AVATAR_IMAGE}
                      alt={ASSISTANT_IDENTITY.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-2xl rounded-tl-sm px-3.5 py-2.5 flex items-center gap-1.5 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-bounce" />
                    <span className="text-[10px] text-[#A8A29E] ml-1 font-medium">
                      {lang === "hindi" ? "सोच रहे हैं..." : lang === "marathi" ? "विचार करत आहे..." : "SATARK Saathi is thinking..."}
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}

          {/* Footer Input Area */}
          <div className="bg-[#FFFFFF] border-t border-[#FED7AA] p-2.5 space-y-1.5 shrink-0">
            {/* Live Listening Banner */}
            {isListening && (
              <div className="flex items-center justify-between p-2 px-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-xs text-[#DC2626] animate-pulse">
                <div className="flex items-center gap-2 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-ping" />
                  <span>
                    {ASSISTANT_UI_TEXT.micListening[lang]} ({lang.toUpperCase()})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCancelListening}
                  className="text-[11px] font-bold text-[#7F1D1D] hover:underline cursor-pointer"
                >
                  {ASSISTANT_UI_TEXT.micCancel[lang]}
                </button>
              </div>
            )}

            {/* Speech / Recognition Error Banner */}
            {speechError && (
              <div className="p-2 px-2.5 bg-[#FFF1F2] border border-[#FECDD3] rounded-xl text-[11px] text-[#9F1239] flex items-start justify-between gap-1.5">
                <div className="flex items-start gap-1.5">
                  <AlertCircle size={14} className="shrink-0 mt-0.5 text-[#E11D48]" />
                  <span>{speechError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSpeechError(null)}
                  className="text-[#9F1239] hover:opacity-75 p-0.5 cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>
            )}

            {isReadOnly ? (
              <div className="flex items-center justify-between gap-2 bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-2 px-3">
                <span className="text-[11px] text-[#78716C] italic">
                  {lang === "hindi"
                    ? "यह सहेजी गई बातचीत केवल पढ़ने के लिए है।"
                    : lang === "marathi"
                    ? "हे जतन केलेले संभाषण केवळ वाचण्यासाठी आहे."
                    : "This saved chat is in read-only mode."}
                </span>
                <button
                  type="button"
                  onClick={handleStartNewChat}
                  className="py-1 px-3 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-[11px] font-bold transition-colors cursor-pointer shadow-2xs"
                >
                  {ASSISTANT_UI_TEXT.newChat[lang]}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-1.5 bg-[#FFF7ED] border border-[#FED7AA] focus-within:border-[#F97316] rounded-2xl px-2 py-1 transition-colors"
              >
                {/* Clearly Visible Microphone Button */}
                <button
                  type="button"
                  onClick={isListening ? handleStopListening : handleStartListening}
                  aria-label={isListening ? ASSISTANT_UI_TEXT.micCancel[lang] : ASSISTANT_UI_TEXT.micButtonLabel[lang]}
                  title={isListening ? ASSISTANT_UI_TEXT.micCancel[lang] : ASSISTANT_UI_TEXT.micButtonLabel[lang]}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                    isListening
                      ? "bg-[#EF4444] text-white animate-pulse shadow-md shadow-[#EF4444]/30"
                      : "bg-[#FFFFFF] hover:bg-[#FEE6D1] text-[#EA580C] border border-[#FED7AA] hover:border-[#F97316]"
                  }`}
                >
                  {isListening ? <MicOff size={15} /> : <Mic size={15} />}
                </button>

                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={
                    lang === "hindi"
                      ? "कुछ भी पूछें या बोलें..."
                      : lang === "marathi"
                      ? "काहीही विचारा किंवा बोला..."
                      : "Ask or speak anything..."
                  }
                  className="flex-1 bg-transparent text-xs text-[#172033] placeholder-[#A8A29E] focus:outline-none py-1.5 px-1"
                />

                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-xl bg-[#F97316] hover:bg-[#EA580C] disabled:bg-[#FED7AA] disabled:cursor-not-allowed text-white flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
                >
                  <Send size={14} className="ml-0.5" />
                </button>
              </form>
            )}

            {/* Multilingual Notice */}
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#78716C] pt-0.5">
              <Globe size={11} className="text-[#F97316]" />
              <span>{ASSISTANT_IDENTITY.languageNotice[lang]}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
