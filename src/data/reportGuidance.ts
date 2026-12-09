export type PathwayType = "suspect" | "lost_money";

export type IncidentScenarioId =
  | "money_transferred"
  | "credentials_shared"
  | "app_installed"
  | "impersonation_scam"
  | "suspicious_contact";

export interface ScenarioContent {
  id: IncidentScenarioId;
  title: string;
  badge: string;
  summary: string;
  urgency: "critical" | "high" | "moderate";
  immediateSteps: string[];
  evidenceToCollect: string[];
  whatNeverToDo: string[];
  externalContacts: {
    label: string;
    actionType: "call" | "portal" | "app";
    value: string;
    note: string;
  }[];
}

export interface LocalizedReportData {
  pathwaySuspectTitle: string;
  pathwaySuspectDesc: string;
  pathwayLostTitle: string;
  pathwayLostDesc: string;
  goldenHourNotice: string;
  noGuaranteedRecoveryNote: string;
  disclaimerNotice: string;
  call1930Label: string;
  call1930Sub: string;
  openPortalLabel: string;
  openPortalSub: string;
  evidenceChecklistTitle: string;
  evidenceChecklistDesc: string;
  evidenceItems: { id: string; label: string; tip: string }[];
  scenariosTitle: string;
  scenariosSubtitle: string;
  scenarios: ScenarioContent[];
  internalVsExternalTitle: string;
  insideSatark: string[];
  outsideSatark: string[];
}

export const reportData: Record<"english" | "hindi" | "marathi", LocalizedReportData> = {
  english: {
    pathwaySuspectTitle: "I Suspect a Scam",
    pathwaySuspectDesc: "You received a suspicious message, call, or link, but have not sent money or credentials.",
    pathwayLostTitle: "I Have Lost Money or Shared Details",
    pathwayLostDesc: "Urgent guidance if you already transferred funds, entered UPI PIN, or shared passwords/OTPs.",
    goldenHourNotice: "Act within the Golden Hour: Reporting fraudulent bank transfers within 1 to 2 hours maximizes the chance of freezing the recipient account.",
    noGuaranteedRecoveryNote: "Reporting promptly increases the likelihood of freezing the scammer's bank account, but does not guarantee the recovery of stolen funds.",
    disclaimerNotice: "SATARK AI provides educational incident guidance only. It does not file police complaints, reverse bank transfers, or submit reports on your behalf.",
    call1930Label: "Call 1930 Helpline",
    call1930Sub: "National Cyber Crime Reporting Helpline (Toll-Free, 24x7 in India)",
    openPortalLabel: "National Cyber Crime Portal",
    openPortalSub: "Official Government Portal: cybercrime.gov.in",
    evidenceChecklistTitle: "Evidence Checklist",
    evidenceChecklistDesc: "Gather these essential details before contacting authorities or your bank:",
    evidenceItems: [
      {
        id: "utr",
        label: "Transaction UTR / Reference Number",
        tip: "12-digit UTR found in your bank SMS, debit receipt, or UPI app transaction details.",
      },
      {
        id: "beneficiary",
        label: "Recipient Bank Account or UPI VPA",
        tip: "The exact account number, IFSC code, or UPI ID where money was transferred.",
      },
      {
        id: "screenshots",
        label: "Screenshots of Chats & Payment Confirmations",
        tip: "Full conversation history including date, timestamps, and payment debit screens.",
      },
      {
        id: "contact_info",
        label: "Scammer Phone Number / Profile Links",
        tip: "Mobile number, WhatsApp profile, Telegram username, or email address of the sender.",
      },
      {
        id: "suspicious_url",
        label: "Phishing Website URL or APK File Name",
        tip: "Copy the link address without clicking on it again, or write down the downloaded app name.",
      },
    ],
    scenariosTitle: "Select Your Incident Scenario",
    scenariosSubtitle: "Choose the situation that matches what happened for targeted emergency guidance:",
    internalVsExternalTitle: "What Happens Where",
    insideSatark: [
      "Analyze suspicious text, SMS, or transcripts for pressure tactics",
      "Interactive emergency checklists to keep you calm and structured",
      "Educational reporting guidance; AI-powered checks may involve external processing. Do not enter confidential credentials.",
    ],
    outsideSatark: [
      "Calling your bank directly to freeze your debit card or netbanking",
      "Calling 1930 to initiate bank account freezing for financial cyber fraud",
      "Filing formal complaints and FIRs on the official cybercrime.gov.in portal",
    ],
    scenarios: [
      {
        id: "money_transferred",
        title: "Money Transferred (UPI / Bank / Card)",
        badge: "Financial Loss",
        urgency: "critical",
        summary: "You sent money via Google Pay, PhonePe, Paytm, IMPS, NEFT, or debit/credit card to an unknown party.",
        immediateSteps: [
          "Call your bank's 24x7 fraud customer care number immediately and request an immediate debit freeze and transaction recall.",
          "Dial 1930 (National Cyber Crime Helpline) within the golden hour to request an alert on the beneficiary account.",
          "Log into the National Cyber Crime Reporting Portal (cybercrime.gov.in) and register a complaint under Financial Fraud with the 12-digit transaction UTR.",
          "Raise a dispute within your UPI payment application (PhonePe, Google Pay, Paytm) reporting the transaction as unauthorized/fraud.",
        ],
        evidenceToCollect: [
          "12-digit UTR number from bank SMS or payment app",
          "Beneficiary UPI ID or bank account & IFSC code",
          "Screenshot of the payment debit notification with timestamp",
          "Bank statement showing the unauthorized debit",
        ],
        whatNeverToDo: [
          "Never pay a 'cancellation fee' or 'refund processing fee' to anyone claiming they can recover your money.",
          "Never trust recovery agents or lawyers on social media/Telegram promising to retrieve lost funds.",
          "Never delete the chat history or SMS records with the fraudster.",
        ],
        externalContacts: [
          {
            label: "Cyber Crime Helpline",
            actionType: "call",
            value: "1930",
            note: "Official toll-free financial fraud response (India)",
          },
          {
            label: "Official Reporting Portal",
            actionType: "portal",
            value: "https://cybercrime.gov.in/",
            note: "File an official online cyber complaint",
          },
        ],
      },
      {
        id: "credentials_shared",
        title: "OTP, UPI PIN, or Password Shared",
        badge: "Compromised Access",
        urgency: "critical",
        summary: "You read out an SMS OTP, entered your UPI PIN on a suspicious screen, or provided your banking login password.",
        immediateSteps: [
          "Change your netbanking password, login credentials, and email password immediately from another clean device.",
          "Open your mobile banking app or UPI app and immediately reset your UPI PIN for all linked bank accounts.",
          "Call your bank's customer care to block your netbanking profile, debit card, and credit card immediately.",
          "Check active login sessions in your email and social accounts and select 'Log out of all other devices'.",
          "Lock your Aadhaar biometrics via the official UIDAI portal or the official mAadhaar application.",
        ],
        evidenceToCollect: [
          "The phone number that called you demanding the credentials",
          "SMS alerts containing the partial reference number of the OTP",
          "Time and date when the information was disclosed",
        ],
        whatNeverToDo: [
          "Never enter or share a second 'cancellation' or 'reverse charge' OTP sent by the caller.",
          "Never use the same compromised password on other email, work, or shopping accounts.",
        ],
        externalContacts: [
          {
            label: "UIDAI Aadhaar Lock",
            actionType: "portal",
            value: "https://myaadhaar.uidai.gov.in/",
            note: "Lock your biometric authentication immediately",
          },
          {
            label: "Cyber Crime Helpline",
            actionType: "call",
            value: "1930",
            note: "Call if unauthorized debits have commenced",
          },
        ],
      },
      {
        id: "app_installed",
        title: "Suspicious App Installed or Link Opened",
        badge: "Device Security",
        urgency: "high",
        summary: "You clicked a link that downloaded an APK file, or installed remote desktop software (AnyDesk, TeamViewer, QuickSupport) at someone's request.",
        immediateSteps: [
          "Immediately turn on Airplane Mode or disconnect from Wi-Fi and Mobile Data to stop remote access.",
          "Go to your phone Settings > Apps and look for recently installed unfamiliar apps or remote access tools (AnyDesk, TeamViewer, RustDesk, QuickSupport, 'SBI_Update.apk') and Uninstall them.",
          "Check Settings > Accessibility and Settings > Device Admin Apps; revoke permissions for any unrecognized apps.",
          "Restart your phone in Safe Mode to remove persistent malware, or perform a factory data reset if unauthorized background activity continues.",
          "After securing the device, change your banking and email passwords from a separate trusted device.",
        ],
        evidenceToCollect: [
          "The name of the downloaded APK or app package",
          "The website link (URL) from which the app was downloaded",
          "The 9-digit remote access session ID if one was shared",
        ],
        whatNeverToDo: [
          "Never grant Accessibility or Device Administrator permissions to apps sent over WhatsApp, SMS, or Telegram.",
          "Never keep the device connected to the internet while a scammer has remote viewing access.",
        ],
        externalContacts: [
          {
            label: "Chakshu Portal (DoT)",
            actionType: "portal",
            value: "https://sancharsaathi.gov.in/sfc/",
            note: "Report suspected telecom and SMS misuse",
          },
        ],
      },
      {
        id: "impersonation_scam",
        title: "Digital Arrest, Police, or Fake KYC Threat",
        badge: "Impersonation",
        urgency: "high",
        summary: "Someone claimed to be from the Police, CBI, ED, Customs, or a bank threatening you with immediate arrest or utility suspension.",
        immediateSteps: [
          "Disconnect the call immediately. Understand that Indian law enforcement and courts NEVER conduct 'digital arrests' or demand bail payments over WhatsApp/Skype video calls.",
          "Do not send any money or security deposits to clear your name or avoid public disgrace.",
          "Inform a trusted family member or friend right away; scammers rely on isolating you to force compliance.",
          "If the caller threatens physical action or visits, contact your nearest physical police station.",
          "Report the caller's phone number and WhatsApp handle to 1930 and the Chakshu fraud portal.",
        ],
        evidenceToCollect: [
          "The phone numbers or Skype/WhatsApp IDs used by the impostor",
          "Call recordings, video screenshots, or fake arrest warrants sent to you",
          "Exact name, rank, or police station claimed by the caller",
        ],
        whatNeverToDo: [
          "Never stay on continuous video calls under intimidation.",
          "Never transfer money to any 'RBI verification' or 'escrow' account.",
          "Never share identity documents or financial statements with callers claiming to be police.",
        ],
        externalContacts: [
          {
            label: "National Cyber Helpline",
            actionType: "call",
            value: "1930",
            note: "Report digital arrest extortion attempts",
          },
          {
            label: "Cyber Crime Portal",
            actionType: "portal",
            value: "https://cybercrime.gov.in/",
            note: "Lodge an extortion and impersonation complaint",
          },
        ],
      },
      {
        id: "suspicious_contact",
        title: "Suspicious Call, SMS, Email, or Account",
        badge: "Precautionary",
        urgency: "moderate",
        summary: "You received a suspicious message offering jobs, lottery winnings, or parcel tracking, but have not engaged or lost funds.",
        immediateSteps: [
          "Do not reply, click links, or call back any numbers provided in the message.",
          "Block the sender directly inside your messaging application (WhatsApp, SMS, Truecaller, email).",
          "Report the communication as spam inside the app (e.g. WhatsApp 'Report and Block').",
          "Report the sender number to the Department of Telecommunications via the Chakshu facility on Sanchar Saathi.",
          "Use the Check tab in SATARK AI to evaluate the text or link and learn about the detected pressure patterns.",
        ],
        evidenceToCollect: [
          "Full sender phone number including country code",
          "Exact unedited text of the message received",
          "The date and time the message was received",
        ],
        whatNeverToDo: [
          "Never click links to 'unsubscribe' from spam messages.",
          "Never reply with angry messages, as this confirms to scammers that your number is active.",
        ],
        externalContacts: [
          {
            label: "Chakshu Portal (DoT)",
            actionType: "portal",
            value: "https://sancharsaathi.gov.in/sfc/",
            note: "Report fraudulent calls, SMS, and WhatsApp communications",
          },
        ],
      },
    ],
  },
  hindi: {
    pathwaySuspectTitle: "मुझे धोखाधड़ी का संदेह है",
    pathwaySuspectDesc: "संदिग्ध मैसेज, कॉल या लिंक मिला है, लेकिन अभी पैसे या जानकारी नहीं भेजी है।",
    pathwayLostTitle: "पैसे कट चुके हैं या जानकारी साझा हो चुकी है",
    pathwayLostDesc: "यदि आपने पैसे ट्रांसफर कर दिए हैं, यूपीआई पिन डाला है या पासवर्ड बता दिया है तो तत्काल कदम।",
    goldenHourNotice: "गोल्डन ऑवर में कार्रवाई करें: पैसे कटने के 1 से 2 घंटे के भीतर शिकायत करने से धोखेबाज का खाता फ्रीज होने की संभावना सबसे अधिक होती है।",
    noGuaranteedRecoveryNote: "समय पर रिपोर्ट करने से धोखेबाज का बैंक खाता फ्रीज होने की संभावना बढ़ती है, लेकिन पैसे वापस मिलने की कोई गारंटी नहीं होती।",
    disclaimerNotice: "सतर्क AI केवल शैक्षणिक और तत्काल मार्गदर्शन प्रदान करता है। यह पुलिस में शिकायत दर्ज नहीं करता और न ही सीधे पैसे वापस दिलाता है।",
    call1930Label: "हेल्पलाइन 1930 पर कॉल करें",
    call1930Sub: "राष्ट्रीय साइबर अपराध रिपोर्टिंग हेल्पलाइन (टोल-फ्री, 24x7 भारत में)",
    openPortalLabel: "राष्ट्रीय साइबर क्राइम पोर्टल",
    openPortalSub: "आधिकारिक सरकारी पोर्टल: cybercrime.gov.in",
    evidenceChecklistTitle: "सबूतों की चेकलिस्ट",
    evidenceChecklistDesc: "बैंक या पुलिस से संपर्क करने से पहले ये जरूरी जानकारियां सुरक्षित कर लें:",
    evidenceItems: [
      {
        id: "utr",
        label: "ट्रांजेक्शन यूटीआर / रेफरेंस नंबर",
        tip: "12-अंकों का यूटीआर नंबर जो बैंक एसएमएस या यूपीआई ऐप के लेन-देन विवरण में मिलता है।",
      },
      {
        id: "beneficiary",
        label: "धोखेबाज का बैंक खाता या यूपीआई आईडी",
        tip: "वह खाता नंबर, आईएफएससी कोड या यूपीआई आईडी जिसमें पैसे भेजे गए हैं।",
      },
      {
        id: "screenshots",
        label: "चैट और पैसे कटने के स्क्रीनशॉट",
        tip: "तारीख, समय और पूरे मैसेज के साथ लेन-देन के स्पष्ट स्क्रीनशॉट।",
      },
      {
        id: "contact_info",
        label: "धोखेबाज का मोबाइल नंबर / प्रोफाइल लिंक",
        tip: "संदेश भेजने वाले का फोन नंबर, व्हाट्सएप प्रोफाइल या टेलीग्राम यूजरनेम।",
      },
      {
        id: "suspicious_url",
        label: "फिशिंग वेबसाइट का लिंक या ऐप का नाम",
        tip: "बिना दोबारा क्लिक किए लिंक का पता कॉपी करें या डाउनलोड किए गए ऐप का नाम लिखें।",
      },
    ],
    scenariosTitle: "अपनी घटना की स्थिति चुनें",
    scenariosSubtitle: "अपनी स्थिति के अनुसार सही मार्गदर्शन के लिए नीचे दिए गए विकल्प चुनें:",
    internalVsExternalTitle: "सतर्क AI क्या करता है और क्या नहीं",
    insideSatark: [
      "संदिग्ध मैसेज और बातचीत में धोखे के तरीके और दबाव के संकेत पहचानना",
      "घबराहट के बिना सही कदम उठाने के लिए जरूरी चेकलिस्ट प्रदान करना",
      "शैक्षणिक रिपोर्टिंग मार्गदर्शन; AI जांच में बाहरी प्रोसेसिंग हो सकती है। गोपनीय जानकारी दर्ज न करें।",
    ],
    outsideSatark: [
      "कार्ड या नेटबैंकिंग ब्लॉक कराने के लिए सीधे अपने बैंक को कॉल करना",
      "पैसे फ्रीज कराने के लिए राष्ट्रीय साइबर हेल्पलाइन 1930 पर कॉल करना",
      "आधिकारिक पोर्टल cybercrime.gov.in पर औपचारिक एफआईआर दर्ज कराना",
    ],
    scenarios: [
      {
        id: "money_transferred",
        title: "पैसे ट्रांसफर हो चुके हैं (यूपीआई / बैंक / कार्ड)",
        badge: "वित्तीय नुकसान",
        urgency: "critical",
        summary: "आपने गूगल पे, फोनपे, पेटीएम, नेटबैंकिंग या कार्ड के जरिए किसी अनजान व्यक्ति को पैसे भेज दिए हैं।",
        immediateSteps: [
          "तुरंत अपने बैंक के 24x7 कस्टमर केयर पर कॉल करें और लेन-देन पर रोक लगाने और खाता फ्रीज करने का अनुरोध करें।",
          "गोल्डन ऑवर के भीतर राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें ताकि धोखेबाज का खाता रोका जा सके।",
          "cybercrime.gov.in पर जाकर वित्तीय धोखाधड़ी के तहत 12-अंकों के यूटीआर नंबर के साथ शिकायत दर्ज करें।",
          "अपने यूपीआई ऐप (फोनपे, गूगल पे, पेटीएम) में उस लेन-देन पर जाकर Fraud/Dispute दर्ज करें।",
        ],
        evidenceToCollect: [
          "बैंक एसएमएस या ऐप से 12-अंकों का यूटीआर नंबर",
          "प्राप्तकर्ता की यूपीआई आईडी या बैंक खाता व आईएफएससी",
          "पैसे कटने के संदेश और स्क्रीनशॉट",
          "बैंक पासबुक या स्टेटमेंट की कॉपी",
        ],
        whatNeverToDo: [
          "पैसे वापस दिलाने के नाम पर किसी को कोई 'फाइल चार्ज' या फीस कभी न दें।",
          "सोशल मीडिया या टेलीग्राम पर पैसे वापस कराने का दावा करने वाले एजेंटों पर भरोसा न करें।",
          "धोखेबाज के साथ हुई बातचीत या मैसेज कभी डिलीट न करें।",
        ],
        externalContacts: [
          {
            label: "साइबर हेल्पलाइन 1930",
            actionType: "call",
            value: "1930",
            note: "आधिकारिक टोल-फ्री हेल्पलाइन (भारत)",
          },
          {
            label: "साइबर क्राइम पोर्टल",
            actionType: "portal",
            value: "https://cybercrime.gov.in/",
            note: "आधिकारिक ऑनलाइन शिकायत दर्ज करें",
          },
        ],
      },
      {
        id: "credentials_shared",
        title: "ओटीपी, यूपीआई पिन या पासवर्ड बता दिया है",
        badge: "सुरक्षा में सेंध",
        urgency: "critical",
        summary: "आपने फोन पर आया ओटीपी बता दिया है, किसी लिंक पर यूपीआई पिन डाला है या पासवर्ड साझा कर दिया है।",
        immediateSteps: [
          "किसी दूसरे सुरक्षित फोन या कंप्यूटर से तुरंत अपना नेटबैंकिंग और ईमेल पासवर्ड बदलें।",
          "अपने यूपीआई ऐप में जाकर सभी लिंक किए गए खातों का यूपीआई पिन तुरंत बदलें।",
          "बैंक को कॉल करके अपना एटीएम कार्ड और नेटबैंकिंग प्रोफाइल तुरंत ब्लॉक करवाएं।",
          "अपने गूगल और ईमेल खाते में जाकर 'सभी अन्य डिवाइस से लॉग आउट' चुनें।",
          "mAadhaar ऐप या UIDAI पोर्टल पर जाकर अपना आधार बायोमेट्रिक्स तुरंत लॉक करें।",
        ],
        evidenceToCollect: [
          "जिस नंबर से कॉल आई और जानकारी मांगी गई",
          "ओटीपी वाले एसएमएस के आने का समय",
          "तारीख और समय जब जानकारी साझा की गई",
        ],
        whatNeverToDo: [
          "पैसे वापस मंगाने या चार्ज कैंसिल करने के नाम पर दूसरा ओटीपी कभी न बताएं।",
          "वही पासवर्ड अपने अन्य सोशल मीडिया या ईमेल खातों पर न रहने दें।",
        ],
        externalContacts: [
          {
            label: "यूआईडीएआई आधार लॉक",
            actionType: "portal",
            value: "https://myaadhaar.uidai.gov.in/",
            note: "आधार बायोमेट्रिक्स तुरंत लॉक करें",
          },
          {
            label: "साइबर हेल्पलाइन 1930",
            actionType: "call",
            value: "1930",
            note: "यदि पैसे कटने शुरू हो गए हों तो तुरंत कॉल करें",
          },
        ],
      },
      {
        id: "app_installed",
        title: "संदिग्ध ऐप इंस्टॉल हुआ या लिंक खोला",
        badge: "डिवाइस सुरक्षा",
        urgency: "high",
        summary: "आपने किसी के कहने पर कोई एपीके फाइल या एनीडेस्क/टीमव्यूअर जैसा स्क्रीन-शेयरिंग ऐप डाउनलोड किया है।",
        immediateSteps: [
          "रिमोट एक्सेस रोकने के लिए तुरंत फोन का इंटरनेट बंद करें (या एयरप्लेन मोड चालू करें)।",
          "फोन की सेटिंग्स > ऐप्स में जाएं और अनजान ऐप्स या AnyDesk, TeamViewer, QuickSupport को तुरंत Uninstall करें।",
          "सेटिंग्स > एक्सेसिबिलिटी और डिवाइस एडमिन ऐप्स में जाकर अनजान ऐप्स की अनुमति हटाएं।",
          "फोन को सेफ मोड में रिस्टार्ट करें या संदिग्ध गतिविधि जारी रहने पर फोन को फैक्ट्री रीसेट करें।",
          "फोन सुरक्षित करने के बाद दूसरे डिवाइस से अपने बैंक और ईमेल के पासवर्ड बदलें।",
        ],
        evidenceToCollect: [
          "डाउनलोड किए गए ऐप का नाम या एपीके फाइल का नाम",
          "जिस वेबसाइट या लिंक से ऐप डाउनलोड कराया गया था",
          "रिमोट एक्सेस का 9-अंकों का कोड अगर साझा किया गया हो",
        ],
        whatNeverToDo: [
          "व्हाट्सएप या मैसेज में आई किसी भी फाइल को एक्सेसिबिलिटी या एडमिन की अनुमति न दें।",
          "जब तक ऐप हट न जाए, फोन को इंटरनेट से कनेक्ट न करें।",
        ],
        externalContacts: [
          {
            label: "चक्षु पोर्टल (दूरसंचार विभाग)",
            actionType: "portal",
            value: "https://sancharsaathi.gov.in/sfc/",
            note: "संदिग्ध कॉल और मैसेज की रिपोर्ट करें",
          },
        ],
      },
      {
        id: "impersonation_scam",
        title: "डिजिटल अरेस्ट, पुलिस या फर्जी केवाईसी की धमकी",
        badge: "अधिकारी नकल",
        urgency: "high",
        summary: "किसी ने पुलिस, सीबीआई, कस्टम्स या बैंक अधिकारी बनकर आपको जेल भेजने या सेवा बंद करने की धमकी दी है।",
        immediateSteps: [
          "कॉल तुरंत काट दें। याद रखें: भारत में कोई भी पुलिस या कोर्ट व्हाट्सएप/स्काइप वीडियो कॉल पर 'डिजिटल अरेस्ट' नहीं करती।",
          "मामला खत्म करने या जमानत के नाम पर कोई भी पैसा ट्रांसफर न करें।",
          "तुरंत अपने परिवार के सदस्यों को बताएं; धोखेबाज आपको अकेला करके डराते हैं।",
          "अगर कॉल करने वाला घर आने की धमकी दे, तो सीधे अपने नजदीकी पुलिस थाने जाएं।",
          "धोखेबाज के नंबर की शिकायत 1930 और दूरसंचार विभाग के चक्षु पोर्टल पर करें।",
        ],
        evidenceToCollect: [
          "कॉल करने वाले का मोबाइल नंबर या व्हाट्सएप आईडी",
          "कॉल रिकॉर्डिंग या भेजा गया फर्जी अरेस्ट वारंट",
          "कॉलर द्वारा बताया गया फर्जी नाम और पद",
        ],
        whatNeverToDo: [
          "डर के कारण वीडियो कॉल पर लगातार बने रहने की गलती न करें।",
          "किसी भी 'वेरिफिकेशन' या सरकारी खाते के नाम पर पैसे न भेजें।",
          "फोन पर अपनी संपत्ति, बैंक खाते या आधार की जानकारी साझा न करें।",
        ],
        externalContacts: [
          {
            label: "राष्ट्रीय साइबर हेल्पलाइन",
            actionType: "call",
            value: "1930",
            note: "डिजिटल अरेस्ट की जबरन वसूली की शिकायत करें",
          },
          {
            label: "साइबर क्राइम पोर्टल",
            actionType: "portal",
            value: "https://cybercrime.gov.in/",
            note: "तोतयागिरी और धमकी की आधिकारिक रिपोर्ट दर्ज करें",
          },
        ],
      },
      {
        id: "suspicious_contact",
        title: "संदिग्ध कॉल, मैसेज, ईमेल या सोशल प्रोफाइल",
        badge: "सतर्कता",
        urgency: "moderate",
        summary: "आपको लॉटरी, नौकरी या पार्सल का संदिग्ध संदेश मिला है, लेकिन आपने कोई जवाब नहीं दिया है।",
        immediateSteps: [
          "मैसेज का कोई जवाब न दें, लिंक पर क्लिक न करें और न ही उस नंबर पर वापस कॉल करें।",
          "अपने मैसेजिंग ऐप (व्हाट्सएप, ट्रूकॉलर, एसएमएस) में नंबर को तुरंत ब्लॉक करें।",
          "ऐप के भीतर 'Report and Block' विकल्प चुनकर स्पैम रिपोर्ट करें।",
          "दूरसंचार विभाग के संचार साथी पोर्टल पर 'चक्षु' विकल्प में जाकर इस नंबर की रिपोर्ट करें।",
          "संदेश में दबाव के संकेत जानने के लिए सतर्क AI के 'जांच' टैब में इसे पेस्ट करके देखें।",
        ],
        evidenceToCollect: [
          "संदेश भेजने वाले का पूरा नंबर",
          "आए हुए मैसेज का मूल टेक्स्ट",
          "संदेश प्राप्त होने की तारीख और समय",
        ],
        whatNeverToDo: [
          "स्पैम बंद करने के नाम पर मैसेज में आए 'Unsubscribe' लिंक पर क्लिक न करें।",
          "गुस्से में कोई जवाब न दें, इससे धोखेबाज को पता चलता है कि नंबर चालू है।",
        ],
        externalContacts: [
          {
            label: "चक्षु पोर्टल",
            actionType: "portal",
            value: "https://sancharsaathi.gov.in/sfc/",
            note: "फर्जी कॉल और एसएमएस की आधिकारिक शिकायत",
          },
        ],
      },
    ],
  },
  marathi: {
    pathwaySuspectTitle: "मला फसवणुकीचा संशय आहे",
    pathwaySuspectDesc: "संशयास्पद मेसेज, कॉल किंवा लिंक मिळाली आहे, पण पैसे किंवा माहिती पाठवलेली नाही.",
    pathwayLostTitle: "पैसे कापले गेले आहेत किंवा माहिती दिली आहे",
    pathwayLostDesc: "पैसे ट्रान्सफर झाले असल्यास, यूपीआय पिन टाकला असल्यास किंवा पासवर्ड दिला असल्यास तत्काळ पावले.",
    goldenHourNotice: "गोल्डन ऑव्हरमध्ये कृती करा: पैसे कापले गेल्यापासून १ ते २ तासांच्या आत तक्रार केल्यास गुन्हेगाराचे बँक खाते गोठवले जाण्याची शक्यता सर्वाधिक असते.",
    noGuaranteedRecoveryNote: "त्वरित तक्रार केल्याने गुन्हेगाराचे बँक खाते गोठवण्याची शक्यता वाढते, परंतु पैसे परत मिळण्याची खात्री देता येत नाही.",
    disclaimerNotice: "सतर्क AI केवळ शैक्षणिक आणि तत्काळ मार्गदर्शनासाठी आहे. हे पोलिसांत तक्रार नोंदवत नाही किंवा थेट पैसे परत मिळवून देत नाही.",
    call1930Label: "हेल्पलाइन 1930 वर कॉल करा",
    call1930Sub: "राष्ट्रीय सायबर गुन्हे नोंदणी हेल्पलाइन (टोल-फ्री, २४x७ भारतात)",
    openPortalLabel: "राष्ट्रीय सायबर क्राइम पोर्टल",
    openPortalSub: "अधिकृत सरकारी पोर्टल: cybercrime.gov.in",
    evidenceChecklistTitle: "पुराव्यांची चेकलिस्ट",
    evidenceChecklistDesc: "बँकेशी किंवा पोलिसांशी संपर्क साधण्यापूर्वी हे तपशील सुरक्षित ठेवा:",
    evidenceItems: [
      {
        id: "utr",
        label: "व्यवहार यूटीआर / संदर्भ क्रमांक",
        tip: "बँक मेसेज किंवा यूपीआय अॅपमध्ये दिसणारा १२ अंकी यूटीआर क्रमांक.",
      },
      {
        id: "beneficiary",
        label: "पैसे मिळालेल्या व्यक्तीचे बँक खाते किंवा यूपीआय आयडी",
        tip: "ज्या खात्यावर पैसे पाठवले गेले तो बँक खाते क्रमांक किंवा यूपीआय आयडी.",
      },
      {
        id: "screenshots",
        label: "चॅटिंग आणि पैसे कपातीचे स्क्रीनशॉट",
        tip: "तारीख, वेळ आणि संपूर्ण मेसेजसह स्पष्ट स्क्रीनशॉट.",
      },
      {
        id: "contact_info",
        label: "फसवणूक करणाऱ्याचा मोबाईल नंबर / प्रोफाईल लिंक",
        tip: "कॉल किंवा मेसेज आलेल्या व्यक्तीचा नंबर, व्हॉट्सअॅप किंवा टेलिग्राम प्रोफाईल.",
      },
      {
        id: "suspicious_url",
        label: "बनावट वेबसाइटची लिंक किंवा अॅपचे नाव",
        tip: "दुसऱ्यांदा क्लिक न करता लिंकची कॉपी करा किंवा डाऊनलोड केलेल्या अॅपचे नाव लिहून ठेवा.",
      },
    ],
    scenariosTitle: "तुमची परिस्थिती निवडा",
    scenariosSubtitle: "योग्य मार्गदर्शनासाठी खालीलपैकी तुमच्या घटनेशी जुळणारा पर्याय निवडा:",
    internalVsExternalTitle: "सतर्क AI काय करते आणि काय नाही",
    insideSatark: [
      "संशयास्पद मेसेजमधील दबावाचे संकेत आणि फसवणुकीचे मार्ग ओळखणे",
      "घाबरून न जाता शांतपणे पावले उचलण्यासाठी आपत्कालीन चेकलिस्ट देणे",
      "शैक्षणिक तक्रार मार्गदर्शन; AI तपासणीसाठी बाह्य प्रक्रिया होऊ शकते. गोपनीय माहिती भरू नका.",
    ],
    outsideSatark: [
      "कार्ड किंवा नेटबँकिंग ब्लॉक करण्यासाठी थेट स्वतःच्या बँकेशी संपर्क साधणे",
      "पैसे गोठवण्यासाठी राष्ट्रीय सायबर हेल्पलाइन 1930 वर कॉल करणे",
      "अधिकृत सरकारी पोर्टल cybercrime.gov.in वर रीतसर तक्रार नोंदवणे",
    ],
    scenarios: [
      {
        id: "money_transferred",
        title: "पैसे ट्रान्सफर झाले आहेत (यूपीआय / बँक / कार्ड)",
        badge: "आर्थिक नुकसान",
        urgency: "critical",
        summary: "तुम्ही फोनपे, गुगल पे, पेटीएम, नेटबँकिंग किंवा कार्डद्वारे अनोळखी व्यक्तीला पैसे पाठवले आहेत.",
        immediateSteps: [
          "बँकेच्या २४x७ कस्टमर केअर नंबरवर त्वरित कॉल करून व्यवहार थांबवण्याची आणि खाते ब्लॉक करण्याची विनंती करा.",
          "गुन्हेगाराचे बँक खाते गोठवण्यासाठी १ ते २ तासांच्या आत राष्ट्रीय सायबर हेल्पलाइन 1930 वर कॉल करा.",
          "cybercrime.gov.in वर जाऊन फायनान्शियल फ्रॉड अंतर्गत १२ अंकी यूटीआर क्रमांकासह तक्रार नोंदवा.",
          "तुमच्या यूपीआय अॅपमध्ये जाऊन त्या व्यवहारावर Dispute / Fraud ची तक्रार नोंदवा.",
        ],
        evidenceToCollect: [
          "बँक मेसेज किंवा अॅपमधील १२ अंकी यूटीआर नंबर",
          "पैसे मिळालेल्या व्यक्तीचा यूपीआय आयडी किंवा बँक खाते तपशील",
          "पैसे कापल्याच्या मेसेजचे आणि पावतीचे स्क्रीनशॉट",
          "बँक स्टेटमेंटची प्रत",
        ],
        whatNeverToDo: [
          "पैसे परत मिळवून देण्याच्या बहाण्याने कोणालाही कोणतेही शुल्क किंवा आगाऊ पैसे देऊ नका.",
          "सोशल मीडिया किंवा टेलिग्रामवर पैसे परत मिळवून देण्याचा दावा करणाऱ्यांवर विश्वास ठेवू नका.",
          "फसवणूक करणाऱ्या व्यक्तीसोबतचे मेसेज किंवा पुरावे कधीही डिलीट करू नका.",
        ],
        externalContacts: [
          {
            label: "सायबर हेल्पलाइन 1930",
            actionType: "call",
            value: "1930",
            note: "अधिकृत टोल-फ्री हेल्पलाइन (भारत)",
          },
          {
            label: "सायबर क्राइम पोर्टल",
            actionType: "portal",
            value: "https://cybercrime.gov.in/",
            note: "अधिकृत ऑनलाइन तक्रार नोंदवा",
          },
        ],
      },
      {
        id: "credentials_shared",
        title: "ओटीपी, यूपीआय पिन किंवा पासवर्ड दिला आहे",
        badge: "खाते धोक्यात",
        urgency: "critical",
        summary: "तुम्ही फोनवर आलेला ओटीपी सांगितला आहे, स्क्रीनवर यूपीआय पिन टाकला आहे किंवा नेटबँकिंग पासवर्ड दिला आहे.",
        immediateSteps: [
          "दुसऱ्या सुरक्षित फोन किंवा कॉम्प्युटरवरून नेटबँकिंग आणि ईमेलचा पासवर्ड त्वरित बदला.",
          "यूपीआय अॅपमध्ये जाऊन सर्व लिंक केलेल्या खात्यांचा यूपीआय पिन लगेच बदला.",
          "बँकेला संपर्क करून तुमचे एटीएम कार्ड आणि नेटबँकिंग प्रोफाइल त्वरित ब्लॉक करा.",
          "गुगल आणि ईमेल खात्यात जाऊन 'इतर सर्व उपकरणांमधून लॉग आउट' करा.",
          "mAadhaar अॅप किंवा UIDAI पोर्टलवर जाऊन आधार बायोमेट्रिक्स तात्काळ लॉक करा.",
        ],
        evidenceToCollect: [
          "ज्या नंबरवरून कॉल आला आणि माहिती मागितली तो नंबर",
          "ओटीपी आलेल्या मेसेजची वेळ आणि संदर्भ क्रमांक",
          "माहिती दिली ती तारीख आणि वेळ",
        ],
        whatNeverToDo: [
          "व्यवहार रद्द करण्यासाठी कॉलरने पाठवलेला दुसरा ओटीपी कधीही सांगू नका.",
          "तोच पासवर्ड इतर खात्यांवर तसाच ठेवू नका.",
        ],
        externalContacts: [
          {
            label: "आधार बायोमेट्रिक लॉक",
            actionType: "portal",
            value: "https://myaadhaar.uidai.gov.in/",
            note: "बायोमेट्रिक्स तात्काळ लॉक करा",
          },
          {
            label: "सायबर हेल्पलाइन 1930",
            actionType: "call",
            value: "1930",
            note: "पैसे कापले गेल्यास तात्काळ कॉल करा",
          },
        ],
      },
      {
        id: "app_installed",
        title: "संशयास्पद अॅप डाऊनलोड केले किंवा लिंक उघडली",
        badge: "डिव्हाइस सुरक्षा",
        urgency: "high",
        summary: "तुम्ही कोणतीही एपीके फाईल किंवा AnyDesk/TeamViewer सारखे स्क्रीन शेअरिंग अॅप कोणाच्या सांगण्यावरून इन्स्टॉल केले आहे.",
        immediateSteps: [
          "रिमोट अॅक्सेस थांबवण्यासाठी लगेच फोनचे इंटरनेट बंद करा (किंवा एरोप्लेन मोड सुरू करा).",
          "फोनच्या Settings > Apps मध्ये जाऊन नुकतेच डाऊनलोड केलेले अनोळखी अॅप किंवा AnyDesk, TeamViewer लगेच Uninstall करा.",
          "Settings > Accessibility आणि Device Admin Apps मध्ये जाऊन अनोळखी अॅप्सच्या परवानग्या काढून टाका.",
          "फोन Safe Mode मध्ये रीस्टार्ट करा किंवा संशयास्पद हालचाली सुरूच राहिल्यास फोन Factory Reset करा.",
          "फोन सुरक्षित झाल्यावर दुसऱ्या उपकरणावरून बँकेचे आणि ईमेलचे पासवर्ड बदला.",
        ],
        evidenceToCollect: [
          "डाऊनलोड केलेल्या अॅपचे किंवा एपीके फाईलचे नाव",
          "ज्या लिंकवरून अॅप डाऊनलोड केले ती वेबसाइट लिंक",
          "रिमोट अॅक्सेसचा ९ अंकी कोड जर शेअर केला असेल तर",
        ],
        whatNeverToDo: [
          "व्हाट्सअॅप किंवा मेसेजवरून आलेल्या कोणत्याही फाईलला Accessibility ची परवानगी देऊ नका.",
          "अॅप पूर्णपणे काढून टाकेपर्यंत फोन इंटरनेटला जोडू नका.",
        ],
        externalContacts: [
          {
            label: "चक्षू पोर्टल (DoT)",
            actionType: "portal",
            value: "https://sancharsaathi.gov.in/sfc/",
            note: "संशयास्पद कॉल्स आणि मेसेजची तक्रार",
          },
        ],
      },
      {
        id: "impersonation_scam",
        title: "डिजिटल अरेस्ट, पोलीस किंवा केवायसीची धमकी",
        badge: "तोतयागिरी",
        urgency: "high",
        summary: "कोणीतरी पोलीस, सीबीआय किंवा बँकेचा अधिकारी असल्याचे सांगून अटकेची किंवा सेवा बंद करण्याची धमकी दिली आहे.",
        immediateSteps: [
          "कॉल लगेच बंद करा. लक्षात ठेवा: भारतीय पोलीस किंवा न्यायालये व्हॉट्सअॅपवर कधीही 'डिजिटल अरेस्ट' करत नाहीत.",
          "कारवाई टाळण्यासाठी किंवा जामिनासाठी कोणतेही पैसे ट्रान्सफर करू नका.",
          "घरातील कुटुंबियांना लगेच सांगा; फसवणूक करणारे तुम्हाला एकटे पाडून घाबरवतात.",
          "जर कॉलर घरी येण्याची धमकी देत असेल, तर थेट स्थानिक पोलीस ठाण्यात जा.",
          "या नंबरची तक्रार 1930 आणि चक्षू पोर्टलवर करा.",
        ],
        evidenceToCollect: [
          "कॉल करणाऱ्याचा मोबाईल नंबर किंवा व्हॉट्सअॅप प्रोफाईल",
          "कॉल रेकॉर्डिंग किंवा पाठवलेले बनावट वॉरंट",
          "कॉलरने सांगितलेले खोटे नाव आणि पद",
        ],
        whatNeverToDo: [
          "भीतीपोटी व्हिडिओ कॉलवर तास न् तास थांबू नका.",
          "कोणत्याही 'पडताळणी' किंवा सरकारी खात्यात पैसे पाठवू नका.",
          "फोनवर मालमत्ता, बँक खाते किंवा आधारची माहिती देऊ नका.",
        ],
        externalContacts: [
          {
            label: "राष्ट्रीय सायबर हेल्पलाइन",
            actionType: "call",
            value: "1930",
            note: "डिजिटल अरेस्ट खंडणीची तक्रार करा",
          },
          {
            label: "सायबर क्राइम पोर्टल",
            actionType: "portal",
            value: "https://cybercrime.gov.in/",
            note: "तोतयागिरी आणि धमक्यांची रीतसर तक्रार नोंदवा",
          },
        ],
      },
      {
        id: "suspicious_contact",
        title: "संशयास्पद कॉल, मेसेज, ईमेल किंवा प्रोफाईल",
        badge: "दक्षता",
        urgency: "moderate",
        summary: "तुम्हाला लॉटरी, नोकरी किंवा पार्सलचा संशयास्पद मेसेज आला आहे, पण तुम्ही उत्तर दिलेले नाही.",
        immediateSteps: [
          "मेसेजला उत्तर देऊ नका, लिंक उघडू नका किंवा त्या नंबरवर परत कॉल करू नका.",
          "तुमच्या मेसेजिंग अॅपमध्ये (व्हॉट्सअॅप, ट्रूकॉलर, एसएमएस) नंबर लगेच ब्लॉक करा.",
          "अॅपमध्ये 'Report and Block' करून स्पॅम नोंदवा.",
          "दूरसंचार विभागाच्या 'चक्षू' (Chakshu) सुविधेवर जाऊन या नंबरची नोंद करा.",
          "मेसेजमधील धोक्याचे संकेत तपासण्यासाठी सतर्क AI च्या 'तपासा' टॅबमध्ये पेस्ट करा.",
        ],
        evidenceToCollect: [
          "मेसेज पाठवणाऱ्याचा पूर्ण नंबर",
          "आलेल्या मेसेजचा मूळ मजकूर",
          "मेसेज आल्याची तारीख आणि वेळ",
        ],
        whatNeverToDo: [
          "स्पॅम मेसेजमधील 'Unsubscribe' लिंकवर कधीही क्लिक करू नका.",
          "रागाने प्रत्युत्तर देऊ नका, त्यामुळे नंबर चालू असल्याची खात्री पटते.",
        ],
        externalContacts: [
          {
            label: "चक्षू पोर्टल",
            actionType: "portal",
            value: "https://sancharsaathi.gov.in/sfc/",
            note: "संशयास्पद संपर्कांची तक्रार नोंदवा",
          },
        ],
      },
    ],
  },
};
