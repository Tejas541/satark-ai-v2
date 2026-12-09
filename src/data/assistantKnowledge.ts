export type SupportedLanguage = "english" | "hindi" | "marathi";

export interface QuickAction {
  id: string;
  icon: "score" | "learn" | "report" | "faq" | "features" | "emergency";
  label: Record<SupportedLanguage, string>;
  prompt: Record<SupportedLanguage, string>;
}

export interface AssistantFAQ {
  keywords: string[];
  intents: string[];
  question: Record<SupportedLanguage, string>;
  answer: Record<SupportedLanguage, string>;
  action?: {
    tab: "check" | "learn" | "report" | "history" | "about";
    buttonText: Record<SupportedLanguage, string>;
  };
}

export interface ProblemReportCategory {
  id: string;
  label: Record<SupportedLanguage, string>;
}

export const ASSISTANT_IDENTITY = {
  name: "SATARK Saathi",
  titleNavy: "SATARK",
  titleOrange: "Saathi",
  tagline: {
    english: "Always Alert. Always With You.",
    hindi: "हमेशा सतर्क। हमेशा आपके साथ।",
    marathi: "नेहमी सतर्क। नेहमी तुमच्या सोबत.",
  },
  greeting: {
    english:
      "Hey! 👋 I'm SATARK Saathi, your safety and support companion. I can help you understand results, learn about scams, report problems, and more. What would you like to know?",
    hindi:
      "नमस्ते! 👋 मैं SATARK Saathi हूँ, आपका सुरक्षा और सहायता साथी। मैं आपको परिणाम समझने, घोटालों के बारे में जानने, समस्या रिपोर्ट करने और ऐप के बारे में जानकारी देने में मदद कर सकता हूँ। आप किस बारे में जानना चाहेंगे?",
    marathi:
      "नमस्कार! 👋 मी SATARK Saathi आहे, तुमचा सुरक्षा आणि मदतनीस साथीदार. मी निकालाचा अर्थ समजून सांगण्यात, फसवणुकीविषयी शिकण्यात, तक्रार नोंदवण्यात आणि अॅपची माहिती देण्यात मदत करू शकतो. तुम्हाला कशाबद्दल जाणून घ्यायला आवडेल?",
  },
  languageNotice: {
    english: "I can speak English, Hindi and Marathi.",
    hindi: "मैं अंग्रेजी, हिंदी और मराठी में बात कर सकता हूँ।",
    marathi: "मी इंग्रजी, हिंदी आणि मराठीत बोलू शकतो.",
  },
  disclaimer: {
    english:
      "SATARK Saathi is an educational AI safety companion. For official financial fraud reporting in India, call 1930 or visit cybercrime.gov.in.",
    hindi:
      "SATARK Saathi एक शैक्षणिक डिजिटल सुरक्षा साथी है। भारत में वित्तीय धोखाधड़ी की आधिकारिक रिपोर्ट के लिए 1930 पर कॉल करें या cybercrime.gov.in पर जाएं।",
    marathi:
      "SATARK Saathi हा एक शैक्षणिक डिजिटल सुरक्षा मदतनीस आहे. भारतात सायबर फसवणुकीची अधिकृत तक्रार करण्यासाठी 1930 वर कॉल करा किंवा cybercrime.gov.in ला भेट द्या.",
  },
};

export const ASSISTANT_UI_TEXT = {
  closeConfirmTitle: {
    english: "Close Conversation?",
    hindi: "बातचीत बंद करें?",
    marathi: "संभाषण बंद करायचे?",
  },
  closeConfirmDesc: {
    english:
      "Do you want to save this conversation on your device before closing, or discard it?",
    hindi:
      "क्या आप बंद करने से पहले इस बातचीत को अपने डिवाइस पर सहेजना चाहते हैं, या इसे हटाना चाहते हैं?",
    marathi:
      "बंद करण्यापूर्वी हे संभाषण तुमच्या डिव्हाइसवर जतन करू इच्छिता की काढून टाकू इच्छिता?",
  },
  saveAndClose: {
    english: "Save & Close",
    hindi: "सहेजें और बंद करें",
    marathi: "जतन करा आणि बंद करा",
  },
  closeWithoutSaving: {
    english: "Close Without Saving",
    hindi: "बिना सहेजे बंद करें",
    marathi: "जतन न करता बंद करा",
  },
  cancel: {
    english: "Cancel",
    hindi: "रद्द करें",
    marathi: "रद्द करा",
  },
  savedChatsTitle: {
    english: "Saved Conversations",
    hindi: "सहेजी गई बातचीत",
    marathi: "जतन केलेली संभाषणे",
  },
  newChat: {
    english: "New Chat",
    hindi: "नई बातचीत",
    marathi: "नवीन संभाषण",
  },
  previousChats: {
    english: "Previous Chats",
    hindi: "पिछली बातचीत",
    marathi: "मागील संभाषणे",
  },
  noSavedChats: {
    english:
      "No saved chats yet. When ending a conversation, choose 'Save & Close' to keep it locally on this device.",
    hindi:
      "अभी कोई सहेजी गई बातचीत नहीं है। बातचीत समाप्त करते समय 'सहेजें और बंद करें' चुनकर इसे डिवाइस पर रख सकते हैं।",
    marathi:
      "अद्याप कोणतीही जतन केलेली संभाषणे नाहीत. संभाषण संपवताना 'जतन करा आणि बंद करा' निवडून ते डिव्हाइसवर ठेवता येईल.",
  },
  readOnlyBanner: {
    english: "Viewing Saved Chat (Read-Only)",
    hindi: "सहेजी गई बातचीत (केवल पढ़ने के लिए)",
    marathi: "जतन केलेले संभाषण (केवळ वाचण्यासाठी)",
  },
  continueInNewChat: {
    english: "Continue in New Chat",
    hindi: "नई बातचीत में जारी रखें",
    marathi: "नवीन संभाषणात सुरू ठेवा",
  },
  deleteChat: {
    english: "Delete",
    hindi: "हटाएं",
    marathi: "हटवा",
  },
  clearAllChats: {
    english: "Clear All Saved Chats",
    hindi: "सभी सहेजी गई बातचीत हटाएं",
    marathi: "सर्व जतन केलेली संभाषणे पुसा",
  },
  storageNotice: {
    english:
      "Saved conversations stay on this device only and will be lost if browser cache or website data is cleared.",
    hindi:
      "सहेजी गई बातचीत केवल इस डिवाइस पर रहती है और ब्राउज़र डेटा साफ़ करने पर हट सकती है।",
    marathi:
      "जतन केलेली संभाषणे फक्त या डिव्हाइसवर स्थानिकरित्या राहतात आणि ब्राउझर डेटा पुसल्यास नष्ट होऊ शकतात.",
  },
  redactedNotice: {
    english:
      "Notice: Sensitive credentials (such as passwords, OTPs, or card numbers) were detected and omitted for your privacy.",
    hindi:
      "सूचना: आपकी सुरक्षा के लिए संवेदनशील जानकारी (जैसे पासवर्ड, ओटीपी या कार्ड नंबर) सहेजी नहीं गई है।",
    marathi:
      "सूचना: आपल्या गोपनीयतेसाठी संवेदनशील माहिती (जसे की पासवर्ड, ओटीपी किंवा कार्ड क्रमांक) जतन केलेली नाही.",
  },
  minimizeTooltip: {
    english: "Minimize (keeps chat in memory)",
    hindi: "छोटा करें (बातचीत जारी रखें)",
    marathi: "लहान करा (संभाषण सुरू ठेवा)",
  },
  closeTooltip: {
    english: "Close conversation session",
    hindi: "बातचीत सत्र समाप्त करें",
    marathi: "संभाषण सत्र बंद करा",
  },
  micButtonLabel: {
    english: "Voice input (speak your query)",
    hindi: "आवाज़ से पूछें (हिंदी में बोलें)",
    marathi: "आवाजाने विचारा (मराठीत बोला)",
  },
  micListening: {
    english: "Listening... speak now",
    hindi: "सुन रहे हैं... बोलिए",
    marathi: "ऐकत आहे... बोला",
  },
  micPermissionDenied: {
    english: "Microphone access was denied. Please allow microphone permissions in your browser or type your question.",
    hindi: "माइक्रोफ़ोन की अनुमति अस्वीकृत कर दी गई। कृपया ब्राउज़र में अनुमति दें या अपना प्रश्न टाइप करें।",
    marathi: "मायक्रोफोनची परवानगी नाकारण्यात आली. कृपया ब्राउझरमध्ये परवानगी द्या किंवा तुमचा प्रश्न टाईप करा.",
  },
  micUnsupported: {
    english: "Speech recognition is not supported in this browser. You can type your message in the text box.",
    hindi: "इस ब्राउज़र में स्पीच रिकग्निशन समर्थित नहीं है। आप टेक्स्ट बॉक्स में टाइप कर सकते हैं।",
    marathi: "या ब्राउझरमध्ये स्पीच रेकग्निशन समर्थित नाही. तुम्ही मजकूर बॉक्समध्ये टाईप करू शकता.",
  },
  micNoSpeech: {
    english: "No speech was detected. Please try again or type your message.",
    hindi: "कोई आवाज़ नहीं सुनाई दी। कृपया दोबारा प्रयास करें या टाइप करें।",
    marathi: "कोणताही आवाज आला नाही. कृपया पुन्हा प्रयत्न करा किंवा टाईप करा.",
  },
  micError: {
    english: "Speech recognition error. Please try again or type your message.",
    hindi: "आवाज़ पहचानने में त्रुटि हुई। कृपया दोबारा प्रयास करें या टाइप करें।",
    marathi: "आवाज ओळखण्यात त्रुटी आली. कृपया पुन्हा प्रयत्न करा किंवा टाईप करा.",
  },
  micCancel: {
    english: "Cancel recording",
    hindi: "रिकॉर्डिंग रद्द करें",
    marathi: "रेकॉर्डिंग रद्द करा",
  },
  speakerEnable: {
    english: "Enable spoken replies",
    hindi: "बोलकर उत्तर चालू करें",
    marathi: "बोलून उत्तरे सुरू करा",
  },
  speakerDisable: {
    english: "Mute spoken replies",
    hindi: "बोलकर उत्तर बंद करें",
    marathi: "बोलून उत्तरे बंद करा",
  },
  replayAudio: {
    english: "Listen to reply",
    hindi: "उत्तर सुनें",
    marathi: "उत्तर ऐका",
  },
  stopAudio: {
    english: "Stop speaking",
    hindi: "आवाज़ रोकें",
    marathi: "आवाज थांबवा",
  },
  speakingIndicator: {
    english: "SATARK Saathi is speaking...",
    hindi: "SATARK Saathi बोल रहे हैं...",
    marathi: "SATARK Saathi बोलत आहेत...",
  },
  speechPrivacyNotice: {
    english: "Speech recognition uses your browser's speech service. Recognized text is placed in the input box for your review before sending.",
    hindi: "स्पीच रिकग्निशन आपके ब्राउज़र की सेवा का उपयोग करता है। पहचाना गया टेक्स्ट भेजने से पहले समीक्षा के लिए इनपुट बॉक्स में रखा जाता है।",
    marathi: "स्पीच रेकग्निशन तुमच्या ब्राउझरच्या सेवेचा वापर करते. ओळखलेला मजकूर पाठवण्यापूर्वी तपासण्यासाठी इनपुट बॉक्समध्ये येतो.",
  },
};

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "understand_score",
    icon: "score",
    label: {
      english: "Understand risk scores",
      hindi: "रिस्क स्कोर समझें",
      marathi: "धोका स्कोअर समजून घ्या",
    },
    prompt: {
      english: "How does SATARK AI calculate risk scores and what do SAFE, SUSPICIOUS, and SCAM mean?",
      hindi: "SATARK AI रिस्क स्कोर कैसे तय करता है और SAFE, SUSPICIOUS तथा SCAM का क्या मतलब है?",
      marathi: "SATARK AI धोका स्कोअर कसा मोजतो आणि SAFE, SUSPICIOUS व SCAM चा नेमका काय अर्थ आहे?",
    },
  },
  {
    id: "digital_arrest",
    icon: "learn",
    label: {
      english: "What is digital arrest?",
      hindi: "डिजिटल अरेस्ट क्या है?",
      marathi: "डिजिटल अरेस्ट म्हणजे काय?",
    },
    prompt: {
      english: "What is digital arrest and can police or CBI arrest anyone over video call?",
      hindi: "डिजिटल अरेस्ट क्या है और क्या पुलिस या सीबीआई वीडियो कॉल पर गिरफ्तार कर सकती है?",
      marathi: "डिजिटल अरेस्ट म्हणजे काय आणि पोलीस किंवा सीबीआय व्हिडिओ कॉलवर अटक करू शकतात का?",
    },
  },
  {
    id: "report_1930",
    icon: "emergency",
    label: {
      english: "How to report 1930?",
      hindi: "1930 पर रिपोर्ट कैसे करें?",
      marathi: "1930 वर तक्रार कशी करावी?",
    },
    prompt: {
      english: "How do I report financial cyber fraud to the 1930 helpline and cybercrime.gov.in?",
      hindi: "1930 राष्ट्रीय साइबर हेल्पलाइन और cybercrime.gov.in पर धोखाधड़ी की रिपोर्ट कैसे करें?",
      marathi: "1930 सायबर हेल्पलाइन आणि cybercrime.gov.in वर फसवणुकीची तक्रार कशी करावी?",
    },
  },
  {
    id: "check_message",
    icon: "features",
    label: {
      english: "Check a message",
      hindi: "मैसेज की जांच करें",
      marathi: "मेसेज तपासा",
    },
    prompt: {
      english: "How do I check a suspicious SMS, WhatsApp message, link, or call recording in SATARK AI?",
      hindi: "मैं SATARK AI में संदिग्ध एसएमएस, व्हाट्सएप मैसेज, लिंक या कॉल रिकॉर्डिंग की जांच कैसे करूँ?",
      marathi: "मी SATARK AI मध्ये संशयास्पद एसएमएस, व्हॉट्सअॅप मेसेज, लिंक किंवा कॉल रेकॉर्डिंग कशी तपासावी?",
    },
  },
  {
    id: "safety_checklist",
    icon: "faq",
    label: {
      english: "Safety Checklist",
      hindi: "सुरक्षा चेकलिस्ट",
      marathi: "सुरक्षा चेकलिस्ट",
    },
    prompt: {
      english: "What is the essential digital safety checklist to protect myself from fraud?",
      hindi: "ऑनलाइन धोखाधड़ी से खुद को सुरक्षित रखने के लिए जरूरी सुरक्षा चेकलिस्ट क्या है?",
      marathi: "सायबर फसवणुकीपासून सुरक्षित राहण्यासाठी अत्यावश्यक सुरक्षा चेकलिस्ट काय आहे?",
    },
  },
  {
    id: "report_problem",
    icon: "report",
    label: {
      english: "Report a problem",
      hindi: "समस्या रिपोर्ट करें",
      marathi: "समस्या नोंदवा",
    },
    prompt: {
      english: "I would like to report an issue or suggest a feature for the SATARK AI app.",
      hindi: "मैं SATARK AI ऐप में किसी समस्या की रिपोर्ट करना चाहता हूँ या सुझाव देना चाहता हूँ।",
      marathi: "मला SATARK AI अॅपमधील त्रुटी नोंदवायची आहे किंवा सूचना द्यायची आहे.",
    },
  },
];

export const PROBLEM_CATEGORIES: ProblemReportCategory[] = [
  {
    id: "bug",
    label: {
      english: "Bug or app error",
      hindi: "बग या ऐप में खराबी",
      marathi: "बग किंवा अॅपमधील त्रुटी",
    },
  },
  {
    id: "incorrect_analysis",
    label: {
      english: "Incorrect analysis result",
      hindi: "गलत विश्लेषण परिणाम",
      marathi: "चुकीचा विश्लेषण निकाल",
    },
  },
  {
    id: "broken_link",
    label: {
      english: "Broken link or URL issue",
      hindi: "टूटा हुआ लिंक या यूआरएल समस्या",
      marathi: "बंद लिंक किंवा यूआरएल समस्या",
    },
  },
  {
    id: "ui_usability",
    label: {
      english: "UI or usability issue",
      hindi: "इंटरफ़ेस या उपयोग में कठिनाई",
      marathi: "डिझाइन किंवा वापरण्यात अडचण",
    },
  },
  {
    id: "feature_suggestion",
    label: {
      english: "Feature suggestion",
      hindi: "नया फीचर सुझाव",
      marathi: "नवीन वैशिष्ट्याची सूचना",
    },
  },
  {
    id: "other",
    label: {
      english: "Other feedback",
      hindi: "अन्य सुझाव या प्रतिक्रिया",
      marathi: "इतर अभिप्राय",
    },
  },
];

export const ASSISTANT_FAQS: AssistantFAQ[] = [
  {
    keywords: ["score", "risk", "safe", "suspicious", "scam", "critical", "mean", "calculate", "points"],
    intents: ["understand_score", "explain_risk"],
    question: {
      english: "What do the risk scores mean?",
      hindi: "रिस्क स्कोर का क्या अर्थ है?",
      marathi: "धोका स्कोअरचा नेमका काय अर्थ आहे?",
    },
    answer: {
      english:
        "SATARK AI scores messages from 0 to 100 based on verifiable evidence:\n\n• **0–20 (SAFE / LOW):** Ordinary conversations, official transaction alerts with genuine phone headers, or routine updates without deceptive pressure.\n• **21–49 (SPAM / SUSPICIOUS):** Commercial marketing, unsolicited promotions, or messages with ambiguous urgency that require independent verification.\n• **50–74 (HIGH RISK):** Strong pressure tactics like fake KYC deadlines, lottery claims, or unofficial links.\n• **75–100 (SCAM / CRITICAL):** Severe threats such as digital arrest extortion, credential harvesting, or verified malicious links.\n\nAlways verify financial requests through official banking apps!\n\nA low risk score does not guarantee that a message or link is safe.",
      hindi:
        "SATARK AI 0 से 100 के बीच रिस्क स्कोर तय करता है:\n\n• **0–20 (सुरक्षित / LOW):** सामान्य बातचीत, असली बैंक मैसेज या बिना किसी धोखे की सूचनाएं।\n• **21–49 (संदिग्ध / SPAM):** प्रचार वाले मैसेज या गैर-जरूरी ऑफर जहां थोड़ी सतर्कता जरूरी है।\n• **50–74 (उच्च जोखिम / HIGH):** फर्जी केवाईसी, लॉटरी या संदिग्ध लिंक का दबाव।\n• **75–100 (स्कैम / CRITICAL):** डिजिटल अरेस्ट की धमकी, ओटीपी/पासवर्ड चुराने का प्रयास या खतरनाक लिंक।\n\nपैसे के किसी भी लेन-देन से पहले हमेशा अपने आधिकारिक बैंक ऐप से पुष्टि करें!\n\nकम रिस्क स्कोर किसी संदेश या लिंक के सुरक्षित होने की गारंटी नहीं है।",
      marathi:
        "SATARK AI संदेशांचे ० ते १०० दरम्यान मूल्यांकन करतो:\n\n• **०–२० (सुरक्षित / LOW):** नियमित संवाद, अधिकृत बँक नोटिफिकेशन्स किंवा सामान्य संदेश.\n• **२१–४९ (संशयास्पद / SPAM):** व्यावसायिक जाहिराती किंवा अवाजवी घाई असलेले संदेश.\n• **५०–७४ (उच्च धोका / HIGH):** बनावट केवायसी, लॉटरी किंवा अनोळखी लिंक्सचा संशय.\n• **७५–१०० (फसवणूक / CRITICAL):** डिजिटल अरेस्टची धमकी, ओटीपी/पिन मागणे किंवा धोकादायक लिंक्स.\n\nआर्थिक व्यवहार करण्यापूर्वी नेहमी बँकेच्या अधिकृत अॅपवरून खात्री करा!\n\nकमी धोका स्कोअर म्हणजे संदेश किंवा लिंक सुरक्षित असल्याची हमी नाही.",
    },
    action: {
      tab: "check",
      buttonText: {
        english: "Go to Safety Check",
        hindi: "सुरक्षा जांच पर जाएं",
        marathi: "सुरक्षा तपासणीवर जा",
      },
    },
  },
  {
    keywords: ["url", "link", "safe browsing", "unavailable", "verification", "website"],
    intents: ["url_verification", "safe_browsing"],
    question: {
      english: "Why does URL verification show 'Unavailable'?",
      hindi: "यूआरएल सत्यापन 'अनुपलब्ध' क्यों दिखता है?",
      marathi: "लिंक पडताळणी 'अनुपलब्ध' का दिसते?",
    },
    answer: {
      english:
        "When SATARK AI analyzes a link, it checks structure (like misleading subdomains, IP addresses, or non-standard ports) and attempts Google Safe Browsing verification.\n\nIf the result shows **'Verification Unavailable'**, it means an external threat database check could not be completed at that moment. **This does NOT mean the link is safe!** SATARK AI never marks an unverified link as safe. Treat all unsolicited links with extreme caution.",
      hindi:
        "जब SATARK AI किसी लिंक की जांच करता है, तो वह डोमेन की बनावट देखता है और Google Safe Browsing से मिलान करता है।\n\nयदि परिणाम **'सत्यापन अनुपलब्ध'** दिखाता है, तो इसका अर्थ है कि उस समय बाहरी डेटाबेस से पुष्टि नहीं हो सकी। **इसका यह अर्थ बिल्कुल नहीं है कि लिंक सुरक्षित है!** किसी भी अनजान लिंक पर पासवर्ड या कार्ड नंबर न डालें।",
      marathi:
        "SATARK AI लिंकची तपासणी करताना डोमेनची रचना तपासतो आणि Google Safe Browsing कडून पडताळणी करतो.\n\nनिकाल **'पडताळणी अनुपलब्ध'** दिसल्यास, याचा अर्थ लिंक सुरक्षित आहे असा मुळीच होत नाही! न तपासलेल्या लिंकवर कधीही क्लिक करू नका किंवा माहिती भरू नका.",
    },
    action: {
      tab: "learn",
      buttonText: {
        english: "Learn About Phishing Links",
        hindi: "फिशिंग लिंक के बारे में सीखें",
        marathi: "फिशिंग लिंक्सविषयी शिका",
      },
    },
  },
  {
    keywords: ["check", "message", "check a message", "paste", "audio", "recording", "voice", "call", "how to check", "sms", "whatsapp"],
    intents: ["check_message", "how_to_check", "check_screen"],
    question: {
      english: "How do I check a suspicious message or call?",
      hindi: "संदिग्ध मैसेज या कॉल की जांच कैसे करें?",
      marathi: "संशयास्पद मेसेज किंवा कॉल कसा तपासावा?",
    },
    answer: {
      english:
        "You can check messages in the **Check** tab in two easy ways:\n\n1. **Text & Links:** Simply copy and paste the SMS, WhatsApp chat, or email content into the text box and tap 'Analyze message'.\n2. **Call Recordings:** Switch to the 'Call recording' mode, upload an audio clip (MP3, WAV, M4A up to 12 MB) or record directly. We will transcribe the speech and surface hidden pressure tactics.",
      hindi:
        "आप **जांच (Check)** टैब में दो आसान तरीकों से जांच कर सकते हैं:\n\n1. **टेक्स्ट व लिंक:** एसएमएस, व्हाट्सएप या ईमेल को कॉपी करके टेक्स्ट बॉक्स में पेस्ट करें और 'संदेश जांचें' पर टैप करें।\n2. **कॉल रिकॉर्डिंग:** 'कॉल रिकॉर्डिंग' मोड चुनें, ऑडियो फाइल (12 MB तक) अपलोड करें या लाइव रिकॉर्ड करें। ऐप बातचीत का मजमून बनाकर दबाव के संकेत दिखाएगा।",
      marathi:
        "तुम्ही **तपासा (Check)** टॅबमध्ये दोन प्रकारे तपासणी करू शकता:\n\n१. **मजकूर आणि लिंक्स:** मेसेज किंवा चॅट कॉपी करून बॉक्समध्ये पेस्ट करा आणि 'संदेश तपासा' दाबा.\n२. **कॉल रेकॉर्डिंग:** 'कॉल रेकॉर्डिंग' पर्याय निवडून १२ MB पर्यंतची ऑडिओ फाईल अपलोड करा किंवा थेट रेकॉर्ड करा. अॅप कॉलचा मजकूर तयार करून संशयास्पद बाबी दाखवेल.",
    },
    action: {
      tab: "check",
      buttonText: {
        english: "Open Safety Check",
        hindi: "सुरक्षा जांच खोलें",
        marathi: "सुरक्षा तपासणी उघडा",
      },
    },
  },
  {
    keywords: ["digital arrest", "digital", "arrest", "cbi", "police video call", "skype arrest", "court order", "डिजिटल अरेस्ट", "अटक"],
    intents: ["digital_arrest", "digital arrest", "police_impersonation", "video_call_arrest"],
    question: {
      english: "What is digital arrest and can police arrest on video call?",
      hindi: "डिजिटल अरेस्ट क्या है और क्या पुलिस वीडियो कॉल पर गिरफ्तार कर सकती है?",
      marathi: "डिजिटल अरेस्ट म्हणजे काय आणि पोलीस व्हिडिओ कॉलवर अटक करू शकतात का?",
    },
    answer: {
      english:
        "**'Digital Arrest' is a complete cyber fraud.**\n\nThere is **NO provision in Indian law** allowing police, CBI, ED, NIA, or customs to arrest, detain, or interrogating citizens over Skype, WhatsApp, or video calls.\n\n• **Official Police Process:** Law enforcement officers serve formal physical summons. They will NEVER demand you stay on a video camera or show an 'arrest warrant' over WhatsApp.\n• **Demand for Funds:** They intimidate victims claiming illegal parcels, customs drugs, or money laundering, and demand 'verification funds' into a 'court clearance account'—that account belongs to fraudsters!\n• **What to Do:** Disconnect immediately, do not send any money, and report to 1930.",
      hindi:
        "**'डिजिटल अरेस्ट' पूरी तरह से एक साइबर धोखाधड़ी है।**\n\nभारतीय कानून में **'डिजिटल अरेस्ट' जैसी कोई चीज नहीं होती।** पुलिस, सीबीआई, ईडी, कस्टम्स या अदालत कभी भी स्काइप या व्हाट्सएप वीडियो कॉल पर किसी को गिरफ्तार नहीं करते।\n\n• **असली पुलिस की प्रक्रिया:** जांच एजेंसियां हमेशा डाक या प्रत्यक्ष रूप से समन भेजती हैं। व्हाट्सएप पर कभी अरेस्ट वारंट नहीं भेजा जाता।\n• **पैसे की मांग:** वे पार्सल में ड्रग्स या मनी लॉन्ड्रिंग का डर दिखाकर 'जांच' के नाम पर पैसे ट्रांसफर करने को कहते हैं—वह धोखेबाजों का खाता होता है।\n• **क्या करें:** तुरंत वीडियो कॉल काटें, कोई पैसा न भेजें और 1930 पर तुरंत शिकायत करें।",
      marathi:
        "**'डिजिटल अरेस्ट' हा १००% बनावट सायबर घोटाळा आहे.**\n\nभारतीय कायद्यात **'डिजिटल अरेस्ट' अशी कोणतीही तरतूद अस्तित्वात नाही.** पोलीस, सीबीआय, ईडी किंवा न्यायालय कधीही स्काईप अथवा व्हॉट्सअॅप व्हिडिओ कॉलवर कोणालाही अटक करत नाहीत.\n\n• **खऱ्या पोलिसांची कार्यपद्धती:** तपास यंत्रणा प्रत्यक्ष लेखी समन्स बजावतात. व्हिडिओ कॉलवर कोठडीत ठेवणे पूर्णपणे बेकायदेशीर आहे.\n• **पैसे उकळण्याची क्लृप्ती:** ते बेकायदेशीर पार्सल किंवा मनी लॉन्ड्रिंगचा धाक दाखवून 'पडताळणी खात्यावर' पैसे भरण्यास सांगतात. ते भामट्यांचेच खाते असते.\n• **काय करावे:** तात्काळ व्हिडिओ कॉल बंद करा, एकही रुपया पाठवू नका आणि 1930 वर तक्रार नोंदवा.",
    },
    action: {
      tab: "learn",
      buttonText: {
        english: "Learn About Scams",
        hindi: "घोटालों के बारे में सीखें",
        marathi: "फसवणुकीविषयी जाणून घ्या",
      },
    },
  },
  {
    keywords: ["learn", "scams", "topics", "kyc", "otp", "digital arrest", "job", "lottery"],
    intents: ["learn_scams", "scam_topics"],
    question: {
      english: "What scams are covered in the Learn tab?",
      hindi: "सीखें (Learn) टैब में कौन-से घोटाले शामिल हैं?",
      marathi: "शिका (Learn) टॅबमध्ये कोणत्या फसवणुकीची माहिती आहे?",
    },
    answer: {
      english:
        "The **Learn** tab covers 10 critical scam categories common in India:\n\n1. OTP & Banking Scams\n2. Fake KYC & Account Suspension\n3. Phishing Links & Spoofed Websites\n4. Digital Arrest & Police Impersonation\n5. Work-from-Home & Task Scams\n6. Lottery & Advance-Fee Fraud\n7. Investment & Guaranteed Returns\n8. Parcel Delivery & Customs Fees\n9. Romance & Social Engineering\n10. UPI Collect & QR Code Scams\n\nEach topic includes warning signs, realistic examples, and what never to do.",
      hindi:
        "**सीखें (Learn)** टैब में भारत के 10 सबसे बड़े घोटालों की पूरी जानकारी है:\n\n1. ओटीपी व बैंकिंग फ्रॉड\n2. फर्जी केवाईसी व खाता बंद की धमकी\n3. फिशिंग लिंक व नकली वेबसाइट\n4. डिजिटल अरेस्ट व पुलिस की नकली पहचान\n5. वर्क फ्रॉम होम व टास्क स्कैम\n6. लॉटरी व एडवांस फीस फ्रॉड\n7. इन्वेस्टमेंट व गारंटीड रिटर्न स्कैम\n8. पार्सल डिलीवरी व कस्टम फीस\n9. रोमांस व भावनात्मक धोखाधड़ी\n10. यूपीआई कलेक्ट व क्यूआर कोड फ्रॉड",
      marathi:
        "**शिका (Learn)** टॅबमध्ये भारतातील १० मुख्य सायबर फसवणुकीचे प्रकार स्पष्ट केले आहेत:\n\n१. ओटीपी आणि बँक फसवणूक\n२. बनावट केवायसी आणि सेवा बंदीची भीती\n३. फिशिंग लिंक्स आणि बनावट वेबसाइट्स\n४. डिजिटल अरेस्ट आणि पोलिसांची तोतयागिरी\n५. वर्क फ्रॉम होम आणि टास्क घोटाळा\n६. लॉटरी आणि आगाऊ शुल्क फसवणूक\n७. गुंतवणूक आणि हमीभाव परतावा\n८. पार्सल डिलिव्हरी आणि कस्टम्स फी\n९. भावनिक आणि मॅट्रिमोनियल फसवणूक\n१०. यूपीआय आणि क्यूआर कोड घोटाळा",
    },
    action: {
      tab: "learn",
      buttonText: {
        english: "Explore Learn Topics",
        hindi: "सीखें टैब देखें",
        marathi: "शिका टॅब उघडा",
      },
    },
  },
  {
    keywords: ["report", "1930", "report 1930", "how to report 1930", "lost money", "police", "fir", "cybercrime", "emergency", "stolen", "helpline"],
    intents: ["report_1930", "emergency_guidance", "how_to_report", "1930_helpline"],
    question: {
      english: "What should I do if I lost money to a scam?",
      hindi: "अगर मेरे पैसे कट गए हैं तो मुझे क्या करना चाहिए?",
      marathi: "जर माझे पैसे फसवणुकीत गेले असतील तर काय करावे?",
    },
    answer: {
      english:
        "Act immediately within the **Golden Hour (first 1–2 hours)**:\n\n1. **Call Your Bank:** Call your bank's 24x7 customer care to block your card, UPI, and netbanking, and request a transaction freeze.\n2. **Dial 1930:** Call the National Cyber Crime Reporting Helpline (Toll-Free, 24x7 in India).\n3. **File Online:** Register a formal complaint at **https://cybercrime.gov.in/** with the 12-digit transaction UTR number.\n4. **Never Pay Recovery Agents:** Real police never charge money to recover funds. Anyone asking for an advance fee to recover lost money is another scammer.",
      hindi:
        "**गोल्डन ऑवर (पहले 1 से 2 घंटे)** में तुरंत ये कदम उठाएं:\n\n1. **बैंक को सूचित करें:** अपने बैंक के 24x7 नंबर पर कॉल करके कार्ड और नेटबैंकिंग ब्लॉक कराएं।\n2. **1930 पर कॉल करें:** राष्ट्रीय साइबर अपराध हेल्पलाइन पर तुरंत संपर्क करें ताकि धोखेबाज का खाता रोका जा सके।\n3. **cybercrime.gov.in पर रिपोर्ट करें:** 12-अंकों के यूटीआर नंबर के साथ ऑनलाइन शिकायत दर्ज करें।\n4. **पैसे वापस कराने वाले एजेंटों से बचें:** खोए पैसे वापस दिलाने के नाम पर पैसे मांगने वाले भी धोखेबाज होते हैं।",
      marathi:
        "**गोल्डन ऑव्हरमध्ये (पहिल्या १ ते २ तासांत)** तात्काळ पुढील पावले उचला:\n\n१. **बँकेला संपर्क करा:** बँकेला कॉल करून कार्ड, यूपीआय व नेटबँकिंग ब्लॉक करा आणि व्यवहार थांबवण्याची विनंती करा.\n२. **1930 क्रमांकावर कॉल करा:** राष्ट्रीय सायबर गुन्हे हेल्पलाइनवर तात्काळ तक्रार नोंदवा.\n३. **cybercrime.gov.in वर तक्रार करा:** व्यवहाराच्या १२ अंकी यूटीआर क्रमांकासह ऑनलाइन तक्रार दाखल करा.\n४. **रिकव्हरी एजंट्सवर विश्वास ठेवू नका:** पैसे परत मिळवून देण्याच्या नावाखाली आगाऊ पैसे मागणारेही भामटे असतात.",
    },
    action: {
      tab: "report",
      buttonText: {
        english: "Open Emergency Report",
        hindi: "आपातकालीन रिपोर्ट खोलें",
        marathi: "तातडीची तक्रार उघडा",
      },
    },
  },
  {
    keywords: ["checklist", "safety checklist", "rules", "protect", "tips", "safety", "चेकलिस्ट", "सुरक्षा नियम"],
    intents: ["safety_checklist", "checklist", "safety_rules", "protection_rules"],
    question: {
      english: "What is the essential digital safety checklist?",
      hindi: "डिजिटल सुरक्षा के लिए जरूरी चेकलिस्ट क्या है?",
      marathi: "डिजिटल सुरक्षेसाठी आवश्यक चेकलिस्ट कोणती?",
    },
    answer: {
      english:
        "Follow this 5-point SATARK AI Safety Checklist:\n\n1. **Never Share OTP or UPI PIN:** You never need to enter a UPI PIN or OTP to receive money or cashbacks.\n2. **Reject Remote Control Apps:** Never install AnyDesk, TeamViewer, RustDesk, or unknown APKs requested by callers.\n3. **Verify Bank Headers:** Genuine Indian bank SMS headers come from registered 6-character sender IDs (e.g., AD-HDFCBK), never 10-digit mobile numbers.\n4. **Ignore Video Arrest Threats:** Police and CBI never place people under 'digital arrest' or demand funds.\n5. **Use Official Numbers:** Only use customer care numbers printed on the back of your ATM card or official banking websites.",
      hindi:
        "सुरक्षित रहने के लिए SATARK AI की यह 5-सूत्रीय चेकलिस्ट अपनाएं:\n\n1. **ओटीपी या यूपीआई पिन कभी न बताएं:** पैसे प्राप्त करने या कैशबैक के लिए कभी भी यूपीआई पिन दर्ज नहीं करना पड़ता।\n2. **रिमोट ऐप कभी इंस्टॉल न करें:** किसी भी कॉलर के कहने पर AnyDesk, TeamViewer या अनजान APK डाउनलोड न करें।\n3. **बैंक सेंडर आईडी जांचें:** असली बैंक एसएमएस 6-अक्षरों के सेंडर कोड से आते हैं (जैसे AD-HDFCBK), 10-अंकों के मोबाइल नंबर से नहीं।\n4. **डिजिटल अरेस्ट की धमकी से न डरें:** कोई भी सरकारी एजेंसी वीडियो कॉल पर गिरफ्तारी नहीं करती।\n5. **केवल आधिकारिक नंबर मिलाएं:** हमेशा अपने एटीएम कार्ड के पीछे छपे बैंक नंबर पर ही कॉल करें।",
      marathi:
        "सुरक्षित राहण्यासाठी SATARK AI ची ही ५-सूत्रीय चेकलिस्ट वापरा:\n\n१. **ओटीपी किंवा यूपीआय पिन कधीही देऊ नका:** पैसे मिळवण्यासाठी किंवा कॅशबॅकसाठी कधीही पिन टाकण्याची गरज नसते.\n२. **रिमोट अॅप्स टाळा:** कॉलरच्या सांगण्यावरून AnyDesk, TeamViewer किंवा संशयास्पद APK कधीही इन्स्टॉल करू नका.\n३. **बँक सेंडर आयडी तपासा:** अधिकृत बँक संदेश ६ अक्षरी नोंदणीकृत आयडीवरून येतात (उदा. AD-HDFCBK), १० अंकी मोबाईल नंबरवरून नाही.\n४. **व्हिडिओ अटकेला घाबरू नका:** पोलीस व्हिडिओ कॉलवर डिजिटल अरेस्ट करत नाहीत किंवा पैशांची मागणी करत नाहीत.\n५. **अधिकृत क्रमांकावरच संपर्क करा:** नेहमी एटीएम कार्डच्या मागील अधिकृत ग्राहक सेवा क्रमांकावरच फोन करा.",
    },
    action: {
      tab: "learn",
      buttonText: {
        english: "View Safety Guides",
        hindi: "सुरक्षा गाइड देखें",
        marathi: "सुरक्षा मार्गदर्शक पहा",
      },
    },
  },
  {
    keywords: ["history", "store", "saved", "delete", "clear", "privacy", "localstorage"],
    intents: ["history_privacy", "clear_history"],
    question: {
      english: "What does History store and how do I clear it?",
      hindi: "इतिहास (History) में क्या सहेजा जाता है और इसे कैसे हटाएं?",
      marathi: "इतिहासामध्ये (History) काय साठवले जाते आणि ते कसे पुसावे?",
    },
    answer: {
      english:
        "Saved safety checks are stored locally on your device in browser local storage. Analysis may involve server-side processing and external AI services.\n\nUse the **History** tab to review past checks or **Clear History** to remove saved scans from this browser. This does not delete data that may have been processed or retained by external services.",
      hindi:
        "सहेजी गई जांचें आपके डिवाइस के ब्राउज़र के लोकल स्टोरेज में रहती हैं। जांच के लिए सर्वर और बाहरी AI सेवाओं का उपयोग हो सकता है।\n\n**इतिहास (History)** टैब में पुरानी जांचें देखें या **Clear History** से इस ब्राउज़र की सहेजी गई जांचें हटाएं। इससे बाहरी सेवाओं में प्रोसेस या सहेजा गया डेटा नहीं मिटता।",
      marathi:
        "जतन केलेल्या तपासण्या तुमच्या डिव्हाइसच्या ब्राउझरच्या लोकल स्टोरेजमध्ये राहतात. तपासणीसाठी सर्व्हर आणि बाह्य AI सेवांचा वापर होऊ शकतो.\n\n**इतिहास (History)** टॅबमध्ये जुन्या तपासण्या पाहा किंवा **Clear History** वापरून या ब्राउझरमधील नोंदी पुसा. यामुळे बाह्य सेवांकडे प्रक्रिया केलेला किंवा जतन केलेला डेटा पुसला जात नाही.",
    },
    action: {
      tab: "history",
      buttonText: {
        english: "View History",
        hindi: "इतिहास देखें",
        marathi: "इतिहास पहा",
      },
    },
  },
  {
    keywords: ["privacy", "data", "confidential", "security", "safe", "password", "otp"],
    intents: ["privacy_policy", "data_safety"],
    question: {
      english: "How does SATARK AI protect my privacy?",
      hindi: "SATARK AI मेरी गोपनीयता की रक्षा कैसे करता है?",
      marathi: "SATARK AI माझ्या गोपनीयतेचे रक्षण कसे करतो?",
    },
    answer: {
      english:
        "**Local history:** Saved checks and conversations are stored in browser local storage.\n\n**External processing:** AI analysis may send submitted content to servers and external AI services. Audio transcription and browser speech services may also involve external processing. Provider retention policies have not been verified.\n\n**Sensitive-data filtering:** SATARK Saathi attempts to redact sensitive credentials before sending requests to its AI provider, but filtering is not foolproof. Never share OTPs, PINs, passwords or confidential banking information.",
      hindi:
        "**स्थानीय इतिहास:** सहेजी गई जांचें और बातचीत ब्राउज़र के लोकल स्टोरेज में रहती हैं।\n\n**बाहरी प्रोसेसिंग:** AI जांच के लिए भेजी गई सामग्री सर्वर और बाहरी AI सेवाओं तक जा सकती है। ऑडियो ट्रांसक्रिप्शन और ब्राउज़र की स्पीच सेवाओं में भी बाहरी प्रोसेसिंग हो सकती है। सेवा प्रदाताओं की डेटा रखने की नीतियों की पुष्टि नहीं हुई है।\n\n**संवेदनशील जानकारी की सुरक्षा:** SATARK Saathi बाहरी AI सेवा को अनुरोध भेजने से पहले संवेदनशील जानकारी हटाने का प्रयास करता है, लेकिन यह सुरक्षा पूर्ण नहीं है। OTP, PIN, पासवर्ड या गोपनीय बैंकिंग जानकारी साझा न करें।",
      marathi:
        "**स्थानिक इतिहास:** जतन केलेल्या तपासण्या आणि संभाषणे ब्राउझरच्या लोकल स्टोरेजमध्ये राहतात.\n\n**बाह्य प्रक्रिया:** AI तपासणीसाठी पाठवलेली माहिती सर्व्हर आणि बाह्य AI सेवांकडे जाऊ शकते. ऑडिओचे मजकुरात रूपांतर आणि ब्राउझरच्या आवाज सेवांसाठीही बाह्य प्रक्रिया होऊ शकते. सेवा पुरवठादारांच्या डेटा जतन धोरणांची पडताळणी झालेली नाही.\n\n**संवेदनशील माहितीचे संरक्षण:** SATARK Saathi बाह्य AI सेवेला विनंती पाठवण्यापूर्वी संवेदनशील माहिती काढण्याचा प्रयत्न करतो, परंतु ही सुरक्षा पूर्ण नाही. OTP, PIN, पासवर्ड किंवा गोपनीय बँकिंग माहिती शेअर करू नका.",
    },
    action: {
      tab: "about",
      buttonText: {
        english: "Read About SATARK AI",
        hindi: "SATARK AI के बारे में पढ़ें",
        marathi: "SATARK AI विषयी वाचा",
      },
    },
  },
  {
    keywords: ["features", "tabs", "app", "what does it do", "capabilities"],
    intents: ["app_features", "capabilities"],
    question: {
      english: "What can SATARK AI do?",
      hindi: "SATARK AI क्या-क्या कर सकता है?",
      marathi: "SATARK AI काय काय करू शकतो?",
    },
    answer: {
      english:
        "SATARK AI is an all-in-one digital safety companion with 5 dedicated capabilities:\n\n1. **Check:** Analyze suspicious SMS, WhatsApp messages, links, and audio recordings for hidden pressure tactics.\n2. **Learn:** 10 curated modules explaining modern Indian scams with realistic simulated scenarios.\n3. **Report:** Step-by-step emergency incident guidance, 1930 hotline access, and evidence checklists.\n4. **History:** View and manage your past safety checks locally.\n5. **About:** Digital defense philosophy, app language settings, and privacy transparency.",
      hindi:
        "SATARK AI एक संपूर्ण डिजिटल सुरक्षा साथी है जिसमें 5 मुख्य सुविधाएं हैं:\n\n1. **जांच (Check):** संदिग्ध मैसेज, लिंक और कॉल रिकॉर्डिंग में छिपे धोखे के तरीके पहचानना।\n2. **सीखें (Learn):** भारतीय संदर्भ के 10 प्रमुख घोटालों की सचित्र व आसान जानकारी।\n3. **रिपोर्ट (Report):** आपातकालीन मदद, 1930 हेल्पलाइन और सबूत जुटाने की चेकलिस्ट।\n4. **इतिहास (History):** पिछली जांचों को अपने डिवाइस पर देखना और साफ करना।\n5. **जानकारी (About):** सुरक्षा के सिद्धांत, भाषा चयन और गोपनीयता की नीतियां।",
      marathi:
        "SATARK AI हे ५ मुख्य वैशिष्ट्यांसह परिपूर्ण डिजिटल सुरक्षा अॅप आहे:\n\n१. **तपासा (Check):** संशयास्पद मेसेज, लिंक्स आणि ऑडिओ रेकॉर्डिंगची अचूक तपासणी.\n२. **शिका (Learn):** भारतातील १० प्रमुख सायबर फसवणुकीच्या प्रकारांचे सविस्तर मार्गदर्शन.\n३. **तक्रार (Report):** तातडीचे मार्गदर्शन, 1930 हेल्पलाइन आणि पुराव्यांची चेकलिस्ट.\n४. **इतिहास (History):** आधी केलेल्या तपासण्या पाहणे आणि पुसणे.\n५. **माहिती (About):** सुरक्षिततेचे नियम, भाषा निवड आणि गोपनीयता धोरण.",
    },
  },
  {
    keywords: ["help", "faq", "faqs", "common questions", "questions", "guide", "support", "मदत", "सवाल", "प्रश्न"],
    intents: ["help_faqs", "common_questions", "faqs", "help_support"],
    question: {
      english: "What are the most common questions about SATARK AI?",
      hindi: "SATARK AI के बारे में सबसे आम सवाल क्या हैं?",
      marathi: "SATARK AI बाबत सर्वाधिक विचारले जाणारे प्रश्न कोणते आहेत?",
    },
    answer: {
  english:
    "Here are the top questions I can help you with:\n\n• **How do I check a message or call?** Paste text or upload a recording in the Check tab.\n• **What does my score mean?** 0–20 is Low Risk, 21–49 is Suspicious/Spam, 50–74 is High Risk, and 75–100 is Critical Risk. A low score does not guarantee safety.\n• **What should I do if I lost money?** Immediately contact your bank through its official helpline, call 1930, and report the incident at cybercrime.gov.in. Recovery is not guaranteed.\n• **How is my privacy protected?** Saved chat history is stored locally on your device. AI-powered requests may be processed by external AI services. Sensitive-data filtering is applied but is not foolproof. Never share OTPs, PINs, passwords, or banking credentials.\n\nTap any quick action above or type any question below!",

  hindi:
    "यहाँ कुछ प्रमुख सवाल हैं जिनमें मैं मदद कर सकता हूँ:\n\n• **संदेश या कॉल कैसे जांचें?** जांच (Check) टैब में टेक्स्ट पेस्ट करें या ऑडियो अपलोड करें।\n• **रिस्क स्कोर का क्या अर्थ है?** 0–20 कम जोखिम, 21–49 संदिग्ध, 50–74 उच्च जोखिम और 75–100 गंभीर जोखिम। कम स्कोर सुरक्षा की गारंटी नहीं है।\n• **पैसे कट जाएं तो क्या करें?** तुरंत बैंक की आधिकारिक हेल्पलाइन से संपर्क करें, 1930 पर कॉल करें और cybercrime.gov.in पर शिकायत दर्ज करें। पैसे वापस मिलने की गारंटी नहीं है।\n• **मेरी गोपनीयता कैसे सुरक्षित है?** सहेजी गई चैट हिस्ट्री आपके डिवाइस पर रहती है। AI आधारित अनुरोध बाहरी AI सेवाओं द्वारा प्रोसेस किए जा सकते हैं। संवेदनशील जानकारी हटाने के प्रयास किए जाते हैं, लेकिन यह सुरक्षा पूर्ण नहीं है। अपना OTP, PIN, पासवर्ड या बैंकिंग जानकारी साझा न करें।\n\nऊपर दिए गए विकल्पों में से चुनें या नीचे अपना सवाल लिखें!",

  marathi:
    "येथे काही महत्त्वाचे प्रश्न आहेत ज्यांत मी मदत करू शकतो:\n\n• **मेसेज किंवा कॉल कसा तपासावा?** तपासा (Check) टॅबमध्ये मजकूर पेस्ट करा किंवा ऑडिओ अपलोड करा.\n• **धोका स्कोअरचा काय अर्थ आहे?** ०–२० कमी धोका, २१–४९ संशयास्पद, ५०–७४ उच्च धोका आणि ७५–१०० गंभीर धोका. कमी स्कोअर म्हणजे सुरक्षिततेची हमी नाही.\n• **पैसे कापले गेल्यास काय करावे?** तात्काळ बँकेच्या अधिकृत हेल्पलाइनशी संपर्क साधा, 1930 वर कॉल करा आणि cybercrime.gov.in वर तक्रार नोंदवा. पैसे परत मिळण्याची हमी नाही.\n• **माझी गोपनीयता कशी जपली जाते?** जतन केलेल्या चॅटची हिस्ट्री तुमच्या डिव्हाइसवर राहते. AI आधारित विनंत्यांवर बाह्य AI सेवांकडून प्रक्रिया केली जाऊ शकते. संवेदनशील माहिती काढण्याचा प्रयत्न केला जातो, परंतु ही सुरक्षा पूर्ण नाही. तुमचा OTP, PIN, पासवर्ड किंवा बँकिंगची गोपनीय माहिती शेअर करू नका.\n\nवरीलपैकी पर्याय निवडा किंवा खाली तुमचा प्रश्न विचारा!",
},
    action: {
      tab: "check",
      buttonText: {
        english: "Try Safety Check",
        hindi: "सुरक्षा जांच आजमाएं",
        marathi: "सुरक्षा तपासणी करून पहा",
      },
    },
  },
];

export function findMatchingFAQ(
  query: string,
  language: SupportedLanguage,
  actionId?: string,
): AssistantFAQ | null {

  // Preserve predefined quick-action functionality
  if (actionId) {
    const byId = ASSISTANT_FAQS.find((faq) =>
      faq.intents.includes(actionId)
    );

    if (byId) return byId;
  }

  // Normalize text for exact matching
  const normalize = (text: string) =>
    text
      .normalize("NFC")
      .toLowerCase()
      .trim()
      .replace(/[?!.।]+$/g, "")
      .trim()
      .replace(/\s+/g, " ");

  const normalized = normalize(query);

  if (!normalized) return null;

  // Controlled aliases for authoritative FAQ responses
  const aliases: Record<string, string[]> = {
    understand_score: [
      "What does the risk score mean?",
      "Explain the risk scores",
      "Explain the risk score",
      "What does my score mean?",
      "What is the risk score?",
      "रिस्क स्कोर का क्या अर्थ है?",
      "रिस्क स्कोर का क्या मतलब है?",
      "धोका स्कोअरचा नेमका काय अर्थ आहे?",
      "धोका स्कोअरचा काय अर्थ आहे?",
    ],

    emergency_guidance: [
      "I lost money to a scam",
      "I lost money in a scam",
      "I have been scammed",
      "How do I report cyber fraud?",
    ],

    history_privacy: [
      "What does History store and how to delete?",
      "How do I delete my history?",
      "Where is my history stored?",
      "How do I clear my history?",
    ],

    help_faqs: [
      "What are common questions?",
      "Frequently asked questions",
    ],
  };

  // Match complete predefined questions
  for (const faq of ASSISTANT_FAQS) {
    const question = faq.question[language];

    if (question && normalize(question) === normalized) {
      return faq;
    }
  }

  // Match complete predefined intents
  for (const faq of ASSISTANT_FAQS) {
    const matched = faq.intents.some(
      (intent) =>
        normalize(intent.replace(/_/g, " ")) === normalized
    );

    if (matched) return faq;
  }

  // Match explicitly approved FAQ aliases
  for (const [intent, phrases] of Object.entries(aliases)) {
    const matched = phrases.some(
      (phrase) => normalize(phrase) === normalized
    );

    if (matched) {
      const faq = ASSISTANT_FAQS.find((item) =>
        item.intents.includes(intent)
      );

      if (faq) return faq;
    }
  }

  // Unmatched conversational questions go to Gemini
  return null;
}
