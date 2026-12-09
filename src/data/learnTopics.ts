export type TopicCategory = "banking" | "impersonation" | "offers" | "ecommerce" | "social";

export interface LocalizedTopicContent {
  title: string;
  shortDesc: string;
  categoryName: string;
  howItWorks: string;
  warningSigns: string[];
  exampleScenario: {
    sender: string;
    channel: string;
    message: string;
  };
  whatToDo: string[];
  neverDo: string[];
  ifAlreadyVictim: string[];
}

export interface LearnTopic {
  id: string;
  category: TopicCategory;
  iconName: "KeyRound" | "ShieldAlert" | "Globe" | "BadgeAlert" | "Briefcase" | "Gift" | "TrendingUp" | "Package" | "Heart" | "QrCode";
  content: {
    english: LocalizedTopicContent;
    hindi: LocalizedTopicContent;
    marathi: LocalizedTopicContent;
  };
}

export const categoryLabels: Record<TopicCategory, { english: string; hindi: string; marathi: string }> = {
  banking: {
    english: "Banking & UPI",
    hindi: "बैंकिंग व यूपीआई",
    marathi: "बँकिंग आणि यूपीआय",
  },
  impersonation: {
    english: "Impersonation",
    hindi: "अधिकारी नकल",
    marathi: "तोतयागिरी",
  },
  offers: {
    english: "Jobs & Offers",
    hindi: "नौकरी व ऑफर",
    marathi: "नोकरी आणि ऑफर्स",
  },
  ecommerce: {
    english: "Links & Delivery",
    hindi: "लिंक व डिलीवरी",
    marathi: "लिंक्स आणि डिलिव्हरी",
  },
  social: {
    english: "Social & Romance",
    hindi: "सोशल व संबंध",
    marathi: "सोशल आणि भावनिक",
  },
};

export const learnTopics: LearnTopic[] = [
  {
    id: "otp-banking",
    category: "banking",
    iconName: "KeyRound",
    content: {
      english: {
        title: "OTP & Banking Scams",
        shortDesc: "Callers or messages pretending to be bank staff asking for OTPs to cancel fraud or renew cards.",
        categoryName: "Banking & UPI",
        howItWorks: "Fraudsters pose as customer support, fraud investigators, or card representatives. They claim an unauthorized debit of ₹20,000–₹50,000 occurred or your debit card will be blocked. To 'reverse' the transaction or stop the block, they urge you to read out the OTP sent to your phone. In reality, the OTP authorizes a fraudulent transfer out of your account.",
        warningSigns: [
          "Caller claims to be from your bank and asks you to read out or forward an SMS code.",
          "Extreme urgency claiming you only have 2 to 5 minutes to prevent an unauthorized deduction.",
          "Claiming that an OTP or UPI PIN is required to receive a refund or credit.",
          "Caller already knows your partial card number or full name (often obtained from data leaks)."
        ],
        exampleScenario: {
          sender: "SBI Card Alert (Fake caller / SMS)",
          channel: "Phone Call / SMS",
          message: "Dear Customer, ₹24,800 debited from card ending 4019 on Amazon India. If this was not done by you, immediately call +91-9876543210 and share the 6-digit cancellation OTP sent to your phone."
        },
        whatToDo: [
          "Disconnect the call immediately without sharing any number or code.",
          "Check your bank account directly through your official mobile banking app or branch passbook.",
          "Call your bank using the trusted customer care phone number printed directly on the back of your physical debit or credit card."
        ],
        neverDo: [
          "Never share any OTP, UPI PIN, CVV, or netbanking password with anyone over the phone or message.",
          "Never believe that an OTP or PIN is required to 'receive' money or 'cancel' an existing charge."
        ],
        ifAlreadyVictim: [
          "Call your bank's 24x7 customer care immediately to block your debit/credit card and freeze netbanking.",
          "Dial 1930 (National Cyber Crime Reporting Helpline) within the golden hour to freeze the beneficiary account.",
          "Register an official complaint on cybercrime.gov.in with the transaction UTR number."
        ]
      },
      hindi: {
        title: "ओटीपी व बैंकिंग फ्रॉड",
        shortDesc: "बैंक अधिकारी बनकर फोन या मैसेज करना और पैसे रोकने के बहाने ओटीपी मांगना।",
        categoryName: "बैंकिंग व यूपीआई",
        howItWorks: "धोखेबाज बैंक के सपोर्ट एजेंट या कार्ड अधिकारी बनकर कॉल करते हैं। वे दावा करते हैं कि आपके खाते से ₹20,000 से ₹50,000 कट गए हैं या कार्ड बंद होने वाला है। इसे रोकने या रिफंड पाने के लिए वे आपके फोन पर आया ओटीपी मांगते हैं। वास्तव में वह ओटीपी आपके पैसे निकालने की मंजूरी देता है।",
        warningSigns: [
          "कॉलर खुद को बैंक का बताता है और एसएमएस में आया ओटीपी या पिन मांगता है।",
          "तुरंत कार्रवाई करने का दबाव (2 से 5 मिनट में पैसे कटने की धमकी)।",
          "यह दावा करना कि रिफंड या पैसे पाने के लिए ओटीपी बताना जरूरी है।",
          "कॉलर को आपका नाम या कार्ड के आखिरी अंक पहले से पता होना।"
        ],
        exampleScenario: {
          sender: "एसबीआई कार्ड अलर्ट (फर्जी कॉल / एसएमएस)",
          channel: "फोन कॉल / एसएमएस",
          message: "प्रिय ग्राहक, आपके कार्ड 4019 से अमेज़न पर ₹24,800 कटे हैं। अगर यह आपने नहीं किया, तो तुरंत +91-9876543210 पर कॉल करें और फोन पर आया 6-अंकों का कैंसिलेशन ओटीपी बताएं।"
        },
        whatToDo: [
          "तुरंत फोन काट दें और कोई भी अंक या कोड साझा न करें।",
          "अपने बैंक के आधिकारिक ऐप या पासबुक में जाकर सीधे खाते का विवरण देखें।",
          "अपने डेबिट या क्रेडिट कार्ड के पीछे छपे आधिकारिक कस्टमर केयर नंबर पर ही कॉल करें।"
        ],
        neverDo: [
          "फोन या मैसेज पर कभी भी किसी को ओटीपी, यूपीआई पिन, सीवीवी या पासवर्ड न बताएं।",
          "पैसे प्राप्त करने या चार्ज कैंसिल करने के लिए ओटीपी देने की बात पर कभी भरोसा न करें।"
        ],
        ifAlreadyVictim: [
          "तुरंत अपने बैंक को कॉल करके कार्ड और नेटबैंकिंग को ब्लॉक करवाएं।",
          "गोल्डन ऑवर में राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें।",
          "cybercrime.gov.in पर लेन-देन के यूटीआर नंबर के साथ शिकायत दर्ज करें।"
        ]
      },
      marathi: {
        title: "ओटीपी आणि बँक फसवणूक",
        shortDesc: "बँक अधिकारी बनून कॉल किंवा मेसेज करणे आणि व्यवहार रद्द करण्याच्या बहाण्याने ओटीपी मागणे.",
        categoryName: "बँकिंग आणि यूपीआय",
        howItWorks: "फसवणूक करणारे बँकेचे अधिकारी किंवा कार्ड प्रतिनिधी असल्याचा दावा करतात. ते सांगतात की तुमच्या खात्यातून मोठी रक्कम कापली गेली आहे किंवा कार्ड बंद होत आहे. हा व्यवहार रद्द करण्यासाठी ते तुमच्या मोबाईलवर आलेला ओटीपी मागतात. हा ओटीपी देताच पैसे खात्यातून वळते होतात.",
        warningSigns: [
          "कॉलर बँकेचा असल्याचे सांगून ओटीपी किंवा पिन विचारतो.",
          "लगेच कृती करण्याची घाई (२ ते ५ मिनिटांत पैसे कापले जातील अशी भीती).",
          "रिफंड मिळवण्यासाठी किंवा पैसे जमा होण्यासाठी ओटीपी आवश्यक असल्याचा खोटा दावा.",
          "कॉलरला तुमचे नाव किंवा कार्डचे शेवटचे अंक आधीच माहिती असणे."
        ],
        exampleScenario: {
          sender: "एसबीआय कार्ड अलर्ट (बनावट कॉल / मेसेज)",
          channel: "फोन कॉल / एसएमएस",
          message: "प्रिय ग्राहक, तुमच्या कार्ड 4019 वरून ₹24,800 कापले गेले आहेत. हा व्यवहार तुम्ही केला नसल्यास लगेच 9876543210 वर संपर्क करा आणि मिळालेला ६ अंकी ओटीपी सांगा."
        },
        whatToDo: [
          "कॉल लगेच कट करा आणि कोणताही कोड सांगू नका.",
          "बँकेच्या अधिकृत मोबाइल अॅपवरून थेट खाते तपासा.",
          "तुमच्या एटीएम कार्डच्या पाठीमागे छापलेल्या अधिकृत कस्टमर केअर नंबरवरच कॉल करा."
        ],
        neverDo: [
          "कॉल किंवा मेसेजवर कोणालाही ओटीपी, यूपीआय पिन, सीव्हीव्ही किंवा पासवर्ड देऊ नका.",
          "पैसे मिळवण्यासाठी ओटीपी लागतो यावर कधीही विश्वास ठेवू नका."
        ],
        ifAlreadyVictim: [
          "बँकेला ताबडतोब कॉल करून कार्ड व नेटबँकिंग ब्लॉक करा.",
          "तात्काळ राष्ट्रीय सायबर हेल्पलाइन 1930 वर कॉल करा.",
          "cybercrime.gov.in वर व्यवहाराच्या यूटीआर क्रमांकासह तक्रार नोंदवा."
        ]
      }
    }
  },
  {
    id: "fake-kyc",
    category: "banking",
    iconName: "ShieldAlert",
    content: {
      english: {
        title: "Fake KYC & Suspension Threats",
        shortDesc: "Messages claiming your bank account, SIM card, or electricity will be blocked today without e-KYC.",
        categoryName: "Banking & UPI",
        howItWorks: "Scammers send urgent SMS or WhatsApp messages claiming your KYC has expired and services (bank account, SIM card, electricity meter) will be permanently disconnected within hours. They direct you to an unverified link or ask you to call an unknown number, where they harvest Aadhaar, PAN, and banking credentials or get you to download a remote access tool.",
        warningSigns: [
          "Threatens deactivation 'today' or 'within 24 hours' for essential utilities or banking.",
          "Links use generic or unusual domain extensions (.xyz, .top, .online, raw IP address, bit.ly).",
          "Sender number is a regular 10-digit personal mobile number instead of an official bank sender ID.",
          "Urges installing an APK file (e.g. 'SBI_KYC_Update.apk') or remote tool."
        ],
        exampleScenario: {
          sender: "SBI-KYC Alert (+91-9876543210)",
          channel: "SMS",
          message: "Dear Customer, Your SBI account KYC has expired. Your netbanking and ATM card will be suspended today at 9:30 PM. Update your PAN and Aadhaar immediately at: http://sbi-kyc-verify.xyz"
        },
        whatToDo: [
          "Ignore and delete the SMS; do not tap the link.",
          "If in doubt about your KYC status, visit your nearest physical bank branch with your original documents.",
          "Login only through the verified official app or official website URL typed manually."
        ],
        neverDo: [
          "Never click SMS links to update KYC, PAN, or Aadhaar.",
          "Never download any application or APK file sent via WhatsApp, SMS, or Telegram.",
          "Never share identity documents with unverified personal numbers."
        ],
        ifAlreadyVictim: [
          "Immediately lock your netbanking profile from an alternate trusted computer or official mobile app.",
          "Inform your bank's fraud branch to place a debit freeze on the account.",
          "Lock your Aadhaar biometrics using the official UIDAI portal or mAadhaar app.",
          "Report the phishing incident on cybercrime.gov.in or call 1930."
        ]
      },
      hindi: {
        title: "फर्जी केवाईसी व खाता बंद की धमकी",
        shortDesc: "केवाईसी न होने पर खाता, सिम कार्ड या बिजली कनेक्शन आज ही बंद करने की झूठी धमकियां।",
        categoryName: "बैंकिंग व यूपीआई",
        howItWorks: "धोखेबाज संदेश भेजते हैं कि आपका केवाईसी समाप्त हो गया है और कुछ घंटों में खाता या बिजली कनेक्शन काट दिया जाएगा। वे एक फर्जी लिंक देते हैं जहां आपका आधार, पैन और बैंक विवरण चुराया जाता है या कोई खतरनाक ऐप इंस्टॉल कराया जाता है।",
        warningSigns: [
          "आज या 24 घंटे में सेवा बंद करने की चेतावनी।",
          "लिंक में असामान्य डोमेन (.xyz, .top, सीधे IP address) का उपयोग।",
          "मैसेज किसी आधिकारिक बैंक आईडी के बजाय सामान्य 10-अंकों वाले मोबाइल नंबर से आना।",
          "कोई APK फाइल (जैसे SBI_KYC.apk) डाउनलोड करने के लिए कहना।"
        ],
        exampleScenario: {
          sender: "एसबीआई-केवाईसी अलर्ट (+91-9876543210)",
          channel: "एसएमएस",
          message: "प्रिय ग्राहक, आपका एसबीआई बैंक केवाईसी समाप्त हो गया है। आपका खाता आज रात 9:30 बजे बंद कर दिया जाएगा। तुरंत अपना पैन व आधार यहां अपडेट करें: http://sbi-kyc-verify.xyz"
        },
        whatToDo: [
          "मैसेज को अनदेखा करें और लिंक पर क्लिक न करें।",
          "केवाईसी की स्थिति जानने के लिए सीधे अपनी बैंक शाखा जाएं।",
          "केवल आधिकारिक बैंक ऐप या हाथ से टाइप की गई वेबसाइट पर ही जाएं।"
        ],
        neverDo: [
          "केवाईसी अपडेट के लिए एसएमएस लिंक पर कभी क्लिक न करें।",
          "व्हाट्सएप या मैसेज से भेजी गई कोई भी APK फाइल कभी इंस्टॉल न करें।",
          "अनजान नंबरों पर आधार या पैन कार्ड की फोटो न भेजें।"
        ],
        ifAlreadyVictim: [
          "तुरंत बैंक ऐप में जाकर नेटबैंकिंग को लॉक करें।",
          "बैंक को सूचित करके खाते पर डेबिट फ्रीज लगवाएं।",
          "mAadhaar ऐप या UIDAI पोर्टल पर जाकर अपने आधार बायोमेट्रिक्स को लॉक करें।",
          "cybercrime.gov.in पर रिपोर्ट करें या 1930 पर कॉल करें।"
        ]
      },
      marathi: {
        title: "बनावट केवायसी आणि सेवा बंदीची भीती",
        shortDesc: "केवायसी न केल्यास बँक खाते, सिम कार्ड किंवा वीज आजच बंद होण्याची खोटी धमकी.",
        categoryName: "बँकिंग आणि यूपीआय",
        howItWorks: "फसवणूक करणारे मेसेज पाठवून सांगतात की तुमचे केवायसी संपले आहे आणि सेवा काही तासांत बंद होईल. ते एका बनावट लिंकवर आधार, पॅन आणि बँकेचे तपशील भरण्यास सांगतात किंवा धोकादायक अॅप डाऊनलोड करायला लावतात.",
        warningSigns: [
          "आजच किंवा २४ तासांत सेवा खंडित होण्याची धमकी.",
          "लिंकमध्ये .xyz, .top किंवा अनोळखी डोमेन असणे.",
          "मेसेज अधिकृत बँक आयडीऐवजी साध्या १० अंकी मोबाईल नंबरवरून येणे.",
          "APK फाइल किंवा स्क्रीन शेअरिंग अॅप डाऊनलोड करण्याचा आग्रह."
        ],
        exampleScenario: {
          sender: "एसबीआय-केवायसी अलर्ट (+91-9876543210)",
          channel: "एसएमएस",
          message: "प्रिय ग्राहक, तुमचे एसबीआय केवायसी संपले आहे. तुमचे खाते आज रात्री ९:३० वाजता बंद होईल. त्वरित पॅन व आधार अपडेट करा: http://sbi-kyc-verify.xyz"
        },
        whatToDo: [
          "असा मेसेज दुर्लक्षित करा आणि लिंकवर क्लिक करू नका.",
          "केवायसी तपासण्यासाठी जवळच्या बँक शाखेत स्वतः जाऊन खात्री करा.",
          "केवळ अधिकृत बँक अॅप किंवा अधिकृत वेबसाइटच वापरा."
        ],
        neverDo: [
          "एसएमएसमधील कोणत्याही लिंकवरून केवायसी अपडेट करू नका.",
          "व्हाट्सअॅप किंवा टेलिग्रामवरून आलेली कोणतीही APK फाईल इन्स्टॉल करू नका.",
          "अनोळखी व्यक्तीला आधार किंवा पॅन कार्डचे फोटो पाठवू नका."
        ],
        ifAlreadyVictim: [
          "बँक अॅपमधून नेटबँकिंग तात्काळ लॉक करा.",
          "बँकेशी संपर्क साधून खात्यावर डेबिट फ्रीज लावा.",
          "mAadhaar अॅपवरून आधार बायोमेट्रिक्स लॉक करा.",
          "cybercrime.gov.in वर तक्रार करा किंवा 1930 वर कॉल करा."
        ]
      }
    }
  },
  {
    id: "phishing-links",
    category: "ecommerce",
    iconName: "Globe",
    content: {
      english: {
        title: "Phishing Links & Spoofed Websites",
        shortDesc: "Fake web pages styled identically to popular banks, utility portals, and bill desks.",
        categoryName: "Links & Delivery",
        howItWorks: "Attackers register domain names that look similar to trusted brands (e.g. using deceptive subdomains like `sbi.co.in.pay-bill.xyz` or Punycode characters). The visual appearance of the page matches the official site down to logos, font, and layout. When you input your username, password, or card numbers, they are captured in real-time by the attacker.",
        warningSigns: [
          "The address bar does not show the true official domain (e.g. `sbi.co.in` is in the subdomain, but the actual root domain is `pay-bill.xyz`).",
          "Website uses plain HTTP or throws browser security certificate warnings.",
          "Non-standard port numbers appended to the URL (such as `:8080` or `:8443`).",
          "Contains `@` sign in the link to obscure the real destination domain."
        ],
        exampleScenario: {
          sender: "BSES Electricity Bill Desk",
          channel: "WhatsApp / SMS",
          message: "Your electricity connection will be disconnected tonight at 10 PM due to previous month bill ₹1,420 unpaid. Pay immediately to avoid fee: http://bses-billdesk.xyz:8080/quick-pay"
        },
        whatToDo: [
          "Always inspect the address bar carefully to verify the actual domain name before entering credentials.",
          "Bookmark official banking and utility portals in your browser.",
          "Use official utility service apps from Google Play Store or Apple App Store directly."
        ],
        neverDo: [
          "Never enter sensitive passwords or credit card numbers on links received via chat or SMS.",
          "Never click past browser SSL/TLS certificate warnings on sensitive login portals."
        ],
        ifAlreadyVictim: [
          "Change your passwords immediately on the real official website.",
          "If the password was reused on other services (email, shopping, social media), change those immediately.",
          "Enable two-factor authentication (2FA) with an authenticator app.",
          "Report the phishing URL and any unauthorized transactions to 1930 and cybercrime.gov.in."
        ]
      },
      hindi: {
        title: "फिशिंग लिंक व नकली वेबसाइट",
        shortDesc: "बैंकों, बिजली बोर्डों और भुगतान पोर्टलों की हूबहू नकली वेबसाइटें बनाकर डेटा चुराना।",
        categoryName: "लिंक व डिलीवरी",
        howItWorks: "धोखेबाज आधिकारिक वेबसाइटों जैसे दिखने वाले नाम (.xyz, सबडोमेन) रजिस्टर करते हैं। वेबपेज का रंग, लोगो और बनावट बिल्कुल असली जैसी होती है। जब आप वहां यूजरनेम, पासवर्ड या कार्ड नंबर डालते हैं, तो वे सीधे धोखेबाज के पास चले जाते हैं।",
        warningSigns: [
          "एड्रेस बार में असली डोमेन न होना (जैसे sbi.co.in सबडोमेन में लिखा हो और मुख्य डोमेन कुछ और हो)।",
          "वेबसाइट पर HTTPS न होना या सुरक्षा प्रमाणपत्र की चेतावनी दिखना।",
          "यूआरएल में असामान्य पोर्ट (जैसे :8080 या :8443) लगे होना।",
          "लिंक में @ का निशान होना जो असली वेबसाइट को छुपाता है।"
        ],
        exampleScenario: {
          sender: "बिजली बिल डेस्क",
          channel: "व्हाट्सएप / एसएमएस",
          message: "पिछले महीने का ₹1,420 बिल न भरने के कारण आज रात 10 बजे बिजली काट दी जाएगी। तुरंत भुगतान करें: http://bses-billdesk.xyz:8080/quick-pay"
        },
        whatToDo: [
          "कोई भी विवरण दर्ज करने से पहले ब्राउज़र के एड्रेस बार में असली डोमेन ध्यान से देखें।",
          "आधिकारिक बैंकिंग व बिल वेबसाइटों को ब्राउज़र में बुकमार्क करके रखें।",
          "बिल भरने के लिए केवल आधिकारिक सरकारी या कंपनी ऐप का उपयोग करें।"
        ],
        neverDo: [
          "मैसेज या चैट में आए लिंक पर संवेदनशील पासवर्ड या कार्ड की जानकारी कभी न डालें।",
          "ब्राउज़र द्वारा चेतावनी दिखाए जाने पर वेबसाइट पर आगे न बढ़ें।"
        ],
        ifAlreadyVictim: [
          "असली आधिकारिक वेबसाइट पर जाकर तुरंत अपना पासवर्ड बदलें।",
          "यदि यही पासवर्ड अन्य खातों पर इस्तेमाल था, तो उन्हें भी तुरंत बदलें।",
          "अपने खातों पर टू-फैक्टर ऑथेंटिकेशन (2FA) चालू करें।",
          "फिशिंग लिंक की रिपोर्ट cybercrime.gov.in पर करें या 1930 पर कॉल करें।"
        ]
      },
      marathi: {
        title: "फिशिंग लिंक्स आणि बनावट वेबसाइट्स",
        shortDesc: "बँक किंवा वीज बिल भरण्याच्या खऱ्या वेबसाइटसारख्या हुबेहूब बनावट साइट्स तयार करून फसवणूक.",
        categoryName: "लिंक्स आणि डिलिव्हरी",
        howItWorks: "गुन्हेगार अधिकृत वेबसाइटसारखे दिसणारे डोमेन तयार करतात. पेजचा रंग, लोगो आणि डिझाईन हुबेहूब मूळ साइटसारखी असते. तुम्ही तिथे युझरनेम किंवा पासवर्ड टाकताच तो थेट गुन्हेगारांकडे जातो.",
        warningSigns: [
          "अॅड्रेस बारमध्ये मूळ अधिकृत डोमेन नसणे.",
          "वेबसाइटवर HTTPS नसणे किंवा ब्राउझरने सुरक्षेचा इशारा देणे.",
          "लिंकमध्ये :8080 किंवा :8443 सारखे वेगळे पोर्ट नंबर असणे.",
          "लिंकमध्ये @ चिन्ह वापरून मूळ वेबसाइट लपवण्याचा प्रयत्न."
        ],
        exampleScenario: {
          sender: "महावितरण वीज बिल अलर्ट",
          channel: "व्हाट्सअॅप / मेसेज",
          message: "मागील महिन्याचे ₹1,420 बिल न भरल्याने आज रात्री १० वाजता वीज खंडित केली जाईल. कारवाई टाळण्यासाठी येथे भरा: http://bses-billdesk.xyz:8080/quick-pay"
        },
        whatToDo: [
          "माहिती भरण्यापूर्वी अॅड्रेस बारमधील डोमेन काळजीपूर्वक तपासा.",
          "महत्त्वाच्या वेबसाइट्स नेहमी बुकमार्क करून ठेवा.",
          "बिल भरण्यासाठी अधिकृत सरकारी किंवा कंपनीचे अॅपच वापरा."
        ],
        neverDo: [
          "मेसेजमधील कोणत्याही लिंकवर कार्ड किंवा नेटबँकिंग पासवर्ड टाकू नका.",
          "ब्राउझरने सुरक्षेचा धोका दाखवल्यास लिंक उघडू नका."
        ],
        ifAlreadyVictim: [
          "अधिकृत वेबसाइटवर जाऊन पासवर्ड लगेच बदला.",
          "तोच पासवर्ड इतर खात्यांवर असल्यास तिथलाही बदला.",
          "सर्व महत्त्वाच्या खात्यांवर टू-फॅक्टर ऑथेंटिकेशन (2FA) सुरू करा.",
          "सायबर फसवणुकीची तक्रार 1930 वर किंवा cybercrime.gov.in वर नोंदवा."
        ]
      }
    }
  },
  {
    id: "digital-arrest",
    category: "impersonation",
    iconName: "BadgeAlert",
    content: {
      english: {
        title: "Digital Arrest & Police Impersonation",
        shortDesc: "Video callers pretending to be CBI, ED, Police, or Customs threatening arrest over illegal parcels.",
        categoryName: "Impersonation",
        howItWorks: "Fraudsters call on WhatsApp or Skype posing as officers from CBI, ED, Mumbai Police, or Customs. They often show a fake police station background with uniforms and official seals. They claim a parcel seized at an airport contains drugs, fake passports, or illegal currency registered in your Aadhaar name. They place you under 'digital arrest' and demand large money transfers to 'RBI verification accounts' to clear your name.",
        warningSigns: [
          "Demands continuous video call presence (claiming 'digital arrest').",
          "Police or judges appearing on WhatsApp, Skype, or Telegram video calls.",
          "Threats of imminent arrest or public humiliation if you disconnect or consult family.",
          "Directing you to transfer money to a bank account for 'case clearance' or 'court bail'."
        ],
        exampleScenario: {
          sender: "CBI Cyber Crime Cell (Fake video call)",
          channel: "WhatsApp / Skype Video Call",
          message: "Notice from Cyber Crime Cell: 16 fake passports and 150 grams of MDMA drugs seized in a DHL courier bearing your Aadhaar. Supreme Court non-bailable warrant issued. You are in digital arrest. Transfer ₹2,50,000 security deposit to the government escrow account immediately."
        },
        whatToDo: [
          "Disconnect the call immediately. Remember: Indian law enforcement NEVER conducts 'digital arrests' over video calls.",
          "No police officer or court ever demands money transfers to clear an investigation.",
          "Report the caller's phone number to 1930 and local police."
        ],
        neverDo: [
          "Never stay on continuous video calls under intimidation.",
          "Never transfer any money for bail, clearance, or verification to any account.",
          "Never share financial statements or Aadhaar copies during video calls."
        ],
        ifAlreadyVictim: [
          "Dial 1930 immediately to request an emergency freeze on the recipient account.",
          "Visit your local police station cyber cell and file an FIR with all call and payment records.",
          "Notify your bank branch manager to initiate a transaction reversal request."
        ]
      },
      hindi: {
        title: "डिजिटल अरेस्ट व पुलिस की नकली पहचान",
        shortDesc: "सीबीआई, पुलिस या कस्टम अधिकारी बनकर वीडियो कॉल करना और गैरकानूनी पार्सल के नाम पर डराना।",
        categoryName: "अधिकारी नकल",
        howItWorks: "धोखेबाज पुलिस वर्दी पहनकर फर्जी थाने के सेटअप से वीडियो कॉल करते हैं। वे दावा करते हैं कि आपके आधार कार्ड पर एक पार्सल पकड़ा गया है जिसमें ड्रग्स या नकली पासपोर्ट हैं। वे आपको 'डिजिटल अरेस्ट' में रखने की बात कहते हैं और मामला खत्म करने के नाम पर लाखों रुपये सरकारी खाते के बहाने ट्रांसफर करवा लेते हैं।",
        warningSigns: [
          "लगातार वीडियो कॉल पर बने रहने की मांग ('डिजिटल अरेस्ट' का दावा)।",
          "व्हाट्सएप या स्काइप वीडियो कॉल पर पुलिस या कोर्ट की कार्यवाही दिखाना।",
          "परिवार या वकील से बात करने पर तुरंत जेल भेजने की धमकी।",
          "जांच या जमानत के नाम पर बैंक खाते में पैसे ट्रांसफर करने की मांग।"
        ],
        exampleScenario: {
          sender: "सीबीआई साइबर सेल (फर्जी वीडियो कॉल)",
          channel: "व्हाट्सएप / स्काइप वीडियो कॉल",
          message: "साइबर सेल नोटिस: आपके आधार पर बुक पार्सल में 150 ग्राम ड्रग्स पाई गई हैं। गैर-जमानती वारंट जारी हो चुका है। आप डिजिटल अरेस्ट पर हैं। मामले के सत्यापन के लिए सरकारी एस्क्रो खाते में तुरंत ₹2,50,000 ट्रांसफर करें।"
        },
        whatToDo: [
          "कॉल तुरंत काट दें। याद रखें: भारत में 'डिजिटल अरेस्ट' नाम का कोई कानूनी प्रावधान नहीं है।",
          "कोई भी पुलिस अधिकारी या अदालत कभी फोन पर पैसे ट्रांसफर करने की मांग नहीं करती।",
          "नंबर की शिकायत तुरंत 1930 और स्थानीय पुलिस में करें।"
        ],
        neverDo: [
          "डर के कारण वीडियो कॉल पर बने रहने की गलती कभी न करें।",
          "जमानत या जांच के नाम पर कभी किसी खाते में पैसे न भेजें।",
          "वीडियो कॉल पर अपने बैंक खाते या आधार की जानकारी साझा न करें।"
        ],
        ifAlreadyVictim: [
          "तुरंत 1930 पर कॉल करें ताकि धोखेबाज के खाते में पैसे फ्रीज किए जा सकें।",
          "स्थानीय पुलिस थाने के साइबर सेल में जाकर सभी सबूतों के साथ एफआईआर दर्ज कराएं।",
          "अपने बैंक को सूचित करके लेन-देन वापस मंगाने का अनुरोध करें।"
        ]
      },
      marathi: {
        title: "डिजिटल अरेस्ट आणि पोलिसांची तोतयागिरी",
        shortDesc: "सीबीआय, ईडी किंवा पोलीस अधिकारी असल्याचे भासवून बेकायदेशीर पार्सलच्या नावाखाली खंडणी उकळणे.",
        categoryName: "तोतयागिरी",
        howItWorks: "गुन्हेगार पोलिसांचा गणवेश घालून व्हॉट्सअॅप किंवा स्काईपवर व्हिडिओ कॉल करतात. ते सांगतात की तुमच्या आधारवर बुक केलेल्या पार्सलमध्ये अमली पदार्थ सापडले आहेत. तुम्हाला 'डिजिटल अरेस्ट' केल्याचे सांगून, कारवाई टाळण्यासाठी 'पडताळणी खात्यात' पैसे ट्रान्सफर करायला लावतात.",
        warningSigns: [
          "व्हिडिओ कॉलवरून न हटण्याची सक्ती ('डिजिटल अरेस्ट'चा खोटा दावा).",
          "व्हॉट्सअॅप किंवा स्काईपवर पोलिसांची चौकशी चालवणे.",
          "कोणाशीही बोलल्यास थेट अटकेची भीती दाखवणे.",
          "केस रद्द करण्यासाठी बँक खात्यात पैसे पाठवण्याची मागणी."
        ],
        exampleScenario: {
          sender: "सीबीआय सायबर सेल (बनावट व्हिडिओ कॉल)",
          channel: "व्हॉट्सअॅप / स्काईप व्हिडिओ कॉल",
          message: "सायबर सेल सूचना: तुमच्या आधार कार्डावरील पार्सलमध्ये अमली पदार्थ सापडले आहेत. कोर्टाचे अटक वॉरंट निघाले आहे. तुम्ही डिजिटल अरेस्टमध्ये आहात. पडताळणीसाठी सरकारी खात्यात ₹2,50,000 जमा करा."
        },
        whatToDo: [
          "कॉल ताबडतोब बंद करा. भारतीय कायद्यात 'डिजिटल अरेस्ट' असा कोणताही प्रकार नाही.",
          "कोणतेही पोलीस किंवा न्यायालय पैशांची मागणी करत नाही.",
          "या नंबरची तक्रार तत्काळ 1930 आणि स्थानिक पोलिसांकडे करा."
        ],
        neverDo: [
          "भीतीपोटी व्हिडिओ कॉलवर राहू नका.",
          "केस मिटवण्यासाठी कधीही कोणाच्या खात्यात पैसे पाठवू नका.",
          "व्हिडिओ कॉलवर बँक किंवा आधारचे तपशील दाखवू नका."
        ],
        ifAlreadyVictim: [
          "पैसे फ्रीज करण्यासाठी तात्काळ 1930 क्रमांकावर कॉल करा.",
          "जवळच्या सायबर पोलीस ठाण्यात जाऊन त्वरित एफआयआर नोंदवा.",
          "आपल्या बँकेशी संपर्क साधून ट्रॅन्झॅक्शन परत मागवण्याची विनंती करा."
        ]
      }
    }
  },
  {
    id: "job-task-scams",
    category: "offers",
    iconName: "Briefcase",
    content: {
      english: {
        title: "Work-from-Home & Task Scams",
        shortDesc: "Offers promising ₹3,000–₹8,000 daily for liking videos, which turn into prepaid deposit traps.",
        categoryName: "Jobs & Offers",
        howItWorks: "Fraudsters contact you via WhatsApp or Telegram with flexible part-time work (e.g. liking YouTube videos, rating Google Maps places). They pay small initial sums (₹150–₹500) to build credibility. Then, they ask you to deposit 'prepaid funds' (₹5,000–₹50,000) for 'VIP high-commission tasks'. Once you deposit the money, they freeze your balance and demand more payments to unlock withdrawals.",
        warningSigns: [
          "Unsolicited job offer received via WhatsApp or Telegram with unrealistic pay.",
          "Simple tasks like clicking 'like' on videos paying thousands of rupees daily.",
          "Demands payment or security deposit from you to receive assignments or unlock earnings.",
          "Communication hosted entirely on Telegram anonymous groups."
        ],
        exampleScenario: {
          sender: "HR Recruiter Maya (+91-9876543210)",
          channel: "WhatsApp / Telegram",
          message: "Part-time job offer: Earn ₹2,500 to ₹6,000 per day by rating hotels and YouTube videos. 20 minutes daily. Join our Telegram manager @TaskBonus to receive ₹500 joining bonus immediately."
        },
        whatToDo: [
          "Block the sender and report the group.",
          "Remember that legitimate companies never ask candidates to pay money to get work.",
          "Search the recruiter's company on LinkedIn or official corporate websites."
        ],
        neverDo: [
          "Never transfer money to 'unlock' commissions or withdraw your earnings.",
          "Never pay a registration fee, equipment fee, or training fee for a job."
        ],
        ifAlreadyVictim: [
          "Stop transferring any more money immediately (they will always promise that 'one final fee' will release all funds).",
          "Note down all beneficiary UPI IDs and bank account details.",
          "Call 1930 to lodge an official financial fraud report."
        ]
      },
      hindi: {
        title: "वर्क फ्रॉम होम व टास्क स्कैम",
        shortDesc: "वीडियो लाइक करने के ₹3,000–₹8,000 रोज का लालच देकर प्रीपेड डिपॉजिट के जाल में फंसाना।",
        categoryName: "नौकरी व ऑफर",
        howItWorks: "धोखेबाज व्हाट्सएप या टेलीग्राम पर पार्ट-टाइम काम का लालच देते हैं (जैसे यूट्यूब वीडियो लाइक करना, होटल रेटिंग)। विश्वास जीतने के लिए वे शुरू में ₹150–₹500 खाते में भेजते हैं। इसके बाद वे 'वीआईपी टास्क' के नाम पर ₹5,000 से ₹50,000 जमा करने को कहते हैं। पैसे जमा होते ही निकासी बंद हो जाती है।",
        warningSigns: [
          "व्हाट्सएप पर बिना आवेदन किए नौकरी का लुभावना संदेश आना।",
          "वीडियो लाइक करने जैसे आसान काम के लिए हजारों रुपये देने का वादा।",
          "कमीशन या वेतन निकालने के लिए खुद पैसे जमा करने की शर्त।",
          "पूरी बातचीत केवल टेलीग्राम के अनजान ग्रुप में होना।"
        ],
        exampleScenario: {
          sender: "एचआर रिक्रूटर (+91-9876543210)",
          channel: "व्हाट्सएप / टेलीग्राम",
          message: "पार्ट-टाइम नौकरी: यूट्यूब वीडियो लाइक करके रोज ₹2,500 से ₹6,000 कमाएं। दिन में 20 मिनट काम। तुरंत ₹500 वेलकम बोनस पाने के लिए हमारे टेलीग्राम मैनेजर @TaskBonus से जुड़ें।"
        },
        whatToDo: [
          "मैसेज भेजने वाले को ब्लॉक करें और ग्रुप को रिपोर्ट करें।",
          "याद रखें कि कोई भी असली कंपनी काम देने के लिए पैसे नहीं मांगती।",
          "कंपनी की आधिकारिक वेबसाइट पर जाकर नौकरी की पुष्टि करें।"
        ],
        neverDo: [
          "कमीशन या वेतन पाने के लिए कभी अपनी जेब से पैसे ट्रांसफर न करें।",
          "रजिस्ट्रेशन या ट्रेनिंग फीस के नाम पर कभी भुगतान न करें।"
        ],
        ifAlreadyVictim: [
          "आगे और पैसे देना तुरंत बंद करें (वे हर बार निकासी के लिए और पैसे मांगेंगे)।",
          "जिन खातों या यूपीआई आईडी में पैसे भेजे हैं, उनके स्क्रीनशॉट रखें।",
          "तुरंत 1930 पर कॉल करके शिकायत दर्ज कराएं।"
        ]
      },
      marathi: {
        title: "वर्क फ्रॉम होम आणि टास्क घोटाळा",
        shortDesc: "व्हिडिओ लाईक करून रोज ₹३,००० ते ₹८,००० मिळवण्याचे आमिष दाखवून पैसे उकळणे.",
        categoryName: "नोकरी आणि ऑफर्स",
        howItWorks: "व्हॉट्सअॅपवर घरबसल्या सोप्या कामाची ऑफर दिली जाते (व्हिडिओ लाईक करणे, गुगल मॅप्सवर रेटिंग देणे). विश्वास बसण्यासाठी सुरुवातीला ₹२००-₹५०० देतात. नंतर मोठ्या कमिशनच्या 'टास्क'साठी स्वतःचे ₹५,००० ते ₹५०,००० भरायला लावतात. पैसे भरले की ते काढता येत नाहीत.",
        warningSigns: [
          "कोणताही अर्ज न करता व्हॉट्सअॅपवर गलेलठ्ठ पगाराची ऑफर येणे.",
          "केवळ लाईक करण्यासारख्या सोप्या कामासाठी दिवसाला हजारो रुपये देण्याचे आमिष.",
          "पैसे काढण्यासाठी आधी पैसे भरण्याची अट घालणे.",
          "सर्व संवाद केवळ टेलिग्राम ग्रुपवरच चालणे."
        ],
        exampleScenario: {
          sender: "एचआर रिक्रूटर (+91-9876543210)",
          channel: "व्हॉट्सअॅप / टेलिग्राम",
          message: "पार्ट-टाइम नोकरी: हॉटेल्स आणि व्हिडिओ लाईक करून दररोज ₹२,५०० ते ₹६,००० कमवा. ₹५०० बोनससाठी आमच्या टेलिग्राम मॅनेजरशी @TaskBonus संपर्क साधा."
        },
        whatToDo: [
          "पाठवणाऱ्याला ब्लॉक करा आणि मेसेज रिपोर्ट करा.",
          "कोणतीही खरी कंपनी नोकरी देण्यासाठी उमेदवाराकडून पैसे मागत नाही हे लक्षात ठेवा.",
          "संबंधित कंपनीच्या अधिकृत वेबसाइटवर खात्री करा."
        ],
        neverDo: [
          "कमिशन मिळवण्यासाठी स्वतःचे पैसे कधीही पाठवू नका.",
          "नोंदणी किंवा टास्कसाठी कोणतीही फी भरू नका."
        ],
        ifAlreadyVictim: [
          "पुढील पैसे भरणे तात्काळ थांबवा.",
          "पैसे पाठवलेल्या बँक आणि यूपीआय तपशीलांचे पुरावे ठेवा.",
          "तात्काळ 1930 वर सायबर फसवणुकीची नोंद करा."
        ]
      }
    }
  },
  {
    id: "lottery-advance-fee",
    category: "offers",
    iconName: "Gift",
    content: {
      english: {
        title: "Lottery & Advance-Fee Fraud",
        shortDesc: "Fake KBC or WhatsApp lottery letters demanding processing or tax fees to release winnings.",
        categoryName: "Jobs & Offers",
        howItWorks: "Victims receive a congratulatory certificate, letter, or audio message claiming their SIM card won ₹25 Lakh in a lucky draw (KBC, WhatsApp, corporate anniversary). To receive the cheque or wire transfer, the victim is asked to pay a 'file registration fee', 'GST charge', or 'TDS processing fee' of ₹10,000 to ₹50,000 upfront.",
        warningSigns: [
          "Winning a prize, lottery, or car from a contest you never bought a ticket for.",
          "Letters with misspelled government seals, fake RBI stamps, or celebrity photos.",
          "Demands for upfront money to release prize money or lottery payouts.",
          "Audio voice notes urging you not to tell family members until the money is received."
        ],
        exampleScenario: {
          sender: "KBC Lucky Draw Head Office",
          channel: "WhatsApp / SMS",
          message: "Congratulations! Your mobile number won ₹25,00,000 in KBC All India WhatsApp Lucky Draw 2026. Contact Manager Rana Pratap at +91-9876543210. Pay ₹12,500 file processing fee to claim your prize cheque today."
        },
        whatToDo: [
          "Remember the golden rule: You can NEVER win a lottery or contest you did not enter.",
          "Block the number and delete the message.",
          "Legitimate prize distributions deduct taxes at source (TDS); they never ask winners to send money in advance."
        ],
        neverDo: [
          "Never pay processing fees, registration charges, or customs fees to claim prize money.",
          "Never share your bank details, photo, or Aadhaar card for prize claims."
        ],
        ifAlreadyVictim: [
          "Preserve all fake certificates, audio notes, and bank receipts.",
          "Dial 1930 to freeze the fraudster's receiving bank account.",
          "Lodge a complaint on cybercrime.gov.in."
        ]
      },
      hindi: {
        title: "लॉटरी व एडवांस फीस फ्रॉड",
        shortDesc: "केबीसी या व्हाट्सएप लकी ड्रा में 25 लाख जीतने का झांसा देकर प्रोसेसिंग फीस मांगना।",
        categoryName: "नौकरी व ऑफर",
        howItWorks: "धोखेबाज फर्जी लेटर या ऑडियो भेजकर दावा करते हैं कि आपके नंबर पर केबीसी या व्हाट्सएप लकी ड्रा में ₹25 लाख का इनाम निकला है। चेक पाने के लिए वे फाइल चार्ज, जीएसटी या टैक्स के नाम पर ₹10,000 से ₹50,000 पहले जमा करने को कहते हैं।",
        warningSigns: [
          "बिना टिकट खरीदे या बिना भाग लिए लॉटरी या कार जीतने का दावा।",
          "लेटर पर फर्जी सरकारी मुहरें या अमिताभ बच्चन की तस्वीरें होना।",
          "इनाम का पैसा पाने के लिए पहले एडवांस फीस जमा करने की शर्त।",
          "ऑडियो में परिवार को न बताने और गुप्त रखने का दबाव।"
        ],
        exampleScenario: {
          sender: "केबीसी लकी ड्रा हेड ऑफिस",
          channel: "व्हाट्सएप / एसएमएस",
          message: "बधाई हो! आपके मोबाइल नंबर ने केबीसी व्हाट्सएप लकी ड्रा 2026 में ₹25,00,000 जीते हैं। मैनेजर राणा प्रताप से संपर्क करें। अपना चेक पाने के लिए ₹12,500 फाइल प्रोसेसिंग फीस तुरंत जमा करें।"
        },
        whatToDo: [
          "याद रखें: जिसमें आपने कभी भाग नहीं लिया, उसमें आप कभी नहीं जीत सकते।",
          "नंबर को तुरंत ब्लॉक करें और संदेश डिलीट करें।",
          "असली पुरस्कारों में टैक्स काटकर भुगतान होता है, अलग से पैसे नहीं मांगे जाते।"
        ],
        neverDo: [
          "इनाम पाने के लिए कभी कोई फाइल चार्ज, जीएसटी या टैक्स पहले न भरें।",
          "इनाम के लालच में आधार कार्ड या बैंक विवरण किसी को न भेजें।"
        ],
        ifAlreadyVictim: [
          "फर्जी लेटर और पैसे भेजने की रसीदों के स्क्रीनशॉट सुरक्षित रखें।",
          "तुरंत 1930 पर कॉल करके धोखेबाज का खाता फ्रीज करवाएं।",
          "cybercrime.gov.in पर आधिकारिक शिकायत दर्ज कराएं।"
        ]
      },
      marathi: {
        title: "लॉटरी आणि आगाऊ शुल्क फसवणूक",
        shortDesc: "केबीसी किंवा व्हॉट्सअॅप लकी ड्रॉमध्ये २५ लाख जिंकल्याचे सांगून प्रोसेसिंग फीच्या नावाखाली पैसे उकळणे.",
        categoryName: "नोकरी आणि ऑफर्स",
        howItWorks: "बनावट लेटर किंवा व्हॉइस मेसेज पाठवून सांगितले जाते की तुमच्या नंबरला २५ लाखांची लॉटरी लागली आहे. चेक मिळवण्यासाठी फाईल चार्ज, जीएसटी किंवा टॅक्सच्या नावाखाली आधी ₹१०,००० ते ₹५०,००० भरण्यास सांगितले जाते.",
        warningSigns: [
          "ज्या स्पर्धेत भागच घेतला नाही किंवा तिकीट काढले नाही, त्यात लॉटरी लागल्याचा दावा.",
          "लेटरवर खोटे सरकारी शिक्के किंवा सेलिब्रिटींचे फोटो असणे.",
          "बक्षीस मिळवण्यासाठी आधी स्वतः पैसे भरण्याची सक्ती.",
          "घरातील कोणालाही न सांगण्याचा दबाव."
        ],
        exampleScenario: {
          sender: "केबीसी लकी ड्रॉ कार्यालय",
          channel: "व्हॉट्सअॅप / एसएमएस",
          message: "अभिनंदन! तुमच्या मोबाईल नंबरने केबीसी लकी ड्रॉ 2026 मध्ये ₹25,00,000 जिंकले आहेत. व्यवस्थापक राणा प्रताप यांच्याशी संपर्क साधा. चेक मिळवण्यासाठी ₹12,500 फाईल प्रोसेसिंग फी त्वरित भरा."
        },
        whatToDo: [
          "लक्षात ठेवा: ज्या स्पर्धेत भाग घेतला नाही, तिथे बक्षीस मिळूच शकत नाही.",
          "मेसेज डिलीट करा आणि नंबर ब्लॉक करा.",
          "खऱ्या बक्षीसांवर टॅक्स थेट कापून उरलेले पैसे दिले जातात, आधी पैसे मागत नाहीत."
        ],
        neverDo: [
          "बक्षीसासाठी कधीही फाईल चार्ज किंवा कर आगाऊ भरू नका.",
          "अनोळखी व्यक्तीला बँक किंवा आधारची माहिती देऊ नका."
        ],
        ifAlreadyVictim: [
          "बनावट कागदपत्रे आणि पैशांच्या पावत्या पुरावा म्हणून ठेवा.",
          "तात्काळ 1930 वर कॉल करून बँक खाते फ्रीज करण्याची विनंती करा.",
          "cybercrime.gov.in वर तक्रार नोंदवा."
        ]
      }
    }
  },
  {
    id: "investment-crypto",
    category: "offers",
    iconName: "TrendingUp",
    content: {
      english: {
        title: "Investment & Guaranteed Returns",
        shortDesc: "VIP trading groups promising zero-risk 20%–100% returns using AI bots or secret signals.",
        categoryName: "Jobs & Offers",
        howItWorks: "Victims are invited to private Telegram or WhatsApp groups showing screenshots of massive profits. Fraudsters claim their proprietary AI bots, institutional crypto signals, or forex strategies deliver guaranteed double returns in 24–48 hours. A fake trading portal shows your deposited ₹10,000 growing to ₹80,000. When you attempt to withdraw, they demand heavy 'taxes' or 'withdrawal fees'.",
        warningSigns: [
          "Promises of guaranteed high returns with zero financial risk.",
          "Directs money transfers to personal savings accounts or random UPI IDs instead of verified SEBI brokers.",
          "Trading platform dashboard is hosted on an unverified web domain with no regulatory license.",
          "Requests for high 'withdrawal tax' or 'service fees' before you can take out your money."
        ],
        exampleScenario: {
          sender: "VIP Elite Institutional Signals",
          channel: "Telegram / Instagram",
          message: "Guaranteed 200% returns in 48 hours! Invest ₹10,000 and get ₹30,000 with our automated AI crypto trading bot. Regulated & 100% safe. Join VIP group: https://t.me/vip_signals_india"
        },
        whatToDo: [
          "Verify the broker's registration on the official SEBI portal (sebi.gov.in).",
          "Remember: Legitimate markets never guarantee risk-free profits.",
          "Never invest through personal UPI addresses or anonymous Telegram groups."
        ],
        neverDo: [
          "Never transfer money to personal savings accounts for stock/crypto trading.",
          "Never pay extra fees or taxes to withdraw your own investment balance."
        ],
        ifAlreadyVictim: [
          "Do not pay any 'withdrawal fee' or 'unlock tax' under any circumstance.",
          "Preserve all transaction UTR numbers, UPI IDs, and chat screenshots.",
          "Report immediately to 1930 and file a complaint on cybercrime.gov.in."
        ]
      },
      hindi: {
        title: "इन्वेस्टमेंट व गारंटीड रिटर्न स्कैम",
        shortDesc: "एआई ट्रेडिंग बॉट या गुप्त सिग्नलों से बिना जोखिम के 20% से 100% मुनाफे का झूठा वादा।",
        categoryName: "नौकरी व ऑफर",
        howItWorks: "धोखेबाज टेलीग्राम या इंस्टाग्राम पर भारी मुनाफे के स्क्रीनशॉट दिखाकर ग्रुप में जोड़ते हैं। वे दावा करते हैं कि उनका एआई बॉट 24 से 48 घंटे में पैसा दोगुना कर देगा। एक फर्जी डैशबोर्ड पर आपका पैसा बढ़ता दिखता है, लेकिन पैसे निकालने के लिए वे भारी टैक्स या निकासी फीस मांगने लगते हैं।",
        warningSigns: [
          "बिना किसी जोखिम के गारंटीड भारी मुनाफे का वादा।",
          "सेबी मान्यता प्राप्त ब्रोकर के बजाय किसी व्यक्ति के निजी बैंक खाते या यूपीआई में पैसे ट्रांसफर करवाना।",
          "फर्जी वेबसाइट पर ट्रेडिंग डैशबोर्ड होना जिसका कोई सरकारी लाइसेंस न हो।",
          "अपना पैसा निकालने के लिए अलग से भारी टैक्स या फीस जमा करने की मांग।"
        ],
        exampleScenario: {
          sender: "वीआईपी ट्रेडिंग सिग्नल्स",
          channel: "टेलीग्राम / इंस्टाग्राम",
          message: "48 घंटे में 200% गारंटीड रिटर्न! एआई क्रिप्टो बॉट से ₹10,000 लगाएं और ₹30,000 पाएं। 100% सुरक्षित। अभी जुड़ें: https://t.me/vip_signals_india"
        },
        whatToDo: [
          "सेबी की आधिकारिक वेबसाइट (sebi.gov.in) पर ब्रोकर का रजिस्ट्रेशन जांचें।",
          "याद रखें: कोई भी वैध निवेश बिना जोखिम के गारंटीड भारी मुनाफा नहीं दे सकता।",
          "टेलीग्राम या व्हाट्सएप ग्रुपों के जरिए कभी निवेश न करें।"
        ],
        neverDo: [
          "शेयर या क्रिप्टो ट्रेडिंग के लिए कभी किसी के व्यक्तिगत खाते में पैसे न भेजें।",
          "अपना फंसा हुआ पैसा निकालने के लिए और फीस या टैक्स कभी न भरें।"
        ],
        ifAlreadyVictim: [
          "निकासी के नाम पर आगे एक भी रुपया न दें।",
          "पैसे ट्रांसफर करने के सभी यूटीआर नंबर और यूपीआई आईडी सुरक्षित रखें।",
          "तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर शिकायत दर्ज करें।"
        ]
      },
      marathi: {
        title: "गुंतवणूक आणि हमीभाव परतावा घोटाळा",
        shortDesc: "एआय बॉट किंवा गुप्त सिग्नल्सच्या नावाखाली २४ तासांत पैसे दुप्पट करण्याचे खोटे आमिष.",
        categoryName: "नोकरी आणि ऑफर्स",
        howItWorks: "टेलिग्राम ग्रुपमध्ये नफ्याचे बनावट स्क्रीनशॉट दाखवून आकर्षित केले जाते. एआय क्रिप्टो किंवा फॉरेक्स बॉटद्वारे २४ ते ४८ तासांत खात्रीशीर परताव्याचा दावा केला जातो. बनावट वेबसाइटवर नफा वाढताना दिसतो, पण पैसे काढायला गेले की प्रचंड टॅक्स किंवा फी मागितली जाते.",
        warningSigns: [
          "कोणताही धोका नसताना हमखास मोठ्या नफ्याचे आश्वासन.",
          "सेबी नोंदणीकृत ब्रोकरऐवजी वैयक्तिक बँक खात्यात पैसे भरायला लावणे.",
          "कोणताही कायदेशीर परवाना नसलेली बनावट ट्रेडिंग साइट असणे.",
          "स्वतःचे पैसे काढण्यासाठी आधी टॅक्स किंवा फी भरण्याची सक्ती."
        ],
        exampleScenario: {
          sender: "व्हीआयपी ट्रेडिंग सिग्नल्स",
          channel: "टेलिग्राम / इंस्टाग्राम",
          message: "४८ तासांत २००% खात्रीशीर नफा! ₹१०,००० गुंतवा आणि ₹३०,००० मिळवा. एआय क्रिप्टो ट्रेडिंग बॉट. १००% सुरक्षित. त्वरित सामील व्हा: https://t.me/vip_signals_india"
        },
        whatToDo: [
          "सेबीच्या अधिकृत पोर्टलवर (sebi.gov.in) ब्रोकरची नोंदणी तपासा.",
          "कोणतीही खरी गुंतवणूक जोखीममुक्त मोठ्या नफ्याची हमी देऊ शकत नाही हे ध्यानात ठेवा.",
          "अनोळखी टेलिग्राम ग्रुप्सद्वारे कधीही पैसे गुंतवू नका."
        ],
        neverDo: [
          "ट्रेडिंगसाठी कोणत्याही वैयक्तिक खात्यात किंवा यूपीआयवर पैसे पाठवू नका.",
          "पैसे काढण्यासाठी आणखी फी किंवा टॅक्स भरू नका."
        ],
        ifAlreadyVictim: [
          "पैसे काढण्याच्या नावाखाली अधिक पैसे देणे त्वरित थांबवा.",
          "सर्व व्यवहारांचे यूटीआर नंबर आणि बँक खात्यांचे पुरावे ठेवा.",
          "तात्काळ 1930 वर सायबर फसवणुकीची तक्रार नोंदवा."
        ]
      }
    }
  },
  {
    id: "parcel-customs",
    category: "ecommerce",
    iconName: "Package",
    content: {
      english: {
        title: "Parcel Delivery & Customs Fees",
        shortDesc: "India Post or courier SMS claiming address is incomplete and requiring ₹25–₹50 redelivery fee.",
        categoryName: "Links & Delivery",
        howItWorks: "Fraudsters send SMS claiming your India Post, DHL, or Blue Dart package could not be delivered due to an incorrect house number. They request an urgent token fee of ₹25–₹50 to update the address. The link leads to a phishing payment gateway that captures your full debit card details and OTP, draining thousands of rupees.",
        warningSigns: [
          "Unsolicited parcel delivery message when you have not recently placed an order.",
          "SMS sent from an ordinary 10-digit mobile number instead of official carrier sender headers (e.g. `IP-INPOST`).",
          "Tiny nominal fee (₹25–₹48) requested to make clicking feel low-risk.",
          "Link does not lead to the official postal domain (e.g. `indiapost.gov.in`), using `.xyz` or `.top` instead."
        ],
        exampleScenario: {
          sender: "India Post Delivery (+91-9876543210)",
          channel: "SMS",
          message: "India Post: Your parcel IND-91028 could not be delivered due to missing house number. Please update your address and pay ₹38 redelivery fee within 12 hours: http://indiapost-update.xyz"
        },
        whatToDo: [
          "Check tracking numbers only on official courier apps or official postal websites typed manually.",
          "Verify your order status on the original shopping app (Amazon, Flipkart, etc.) where you made the purchase.",
          "Ignore and report messages from personal phone numbers."
        ],
        neverDo: [
          "Never click SMS links to update delivery addresses or pay redelivery fees.",
          "Never enter card numbers or CVV on third-party links received via SMS."
        ],
        ifAlreadyVictim: [
          "If you entered card details, block your debit/credit card immediately via your mobile banking app.",
          "If money was deducted, notify your bank's fraud helpline within 1 hour.",
          "Lodge a report on cybercrime.gov.in."
        ]
      },
      hindi: {
        title: "पार्सल डिलीवरी व कस्टम फीस स्कैम",
        shortDesc: "इंडिया पोस्ट या कूरियर के नाम पर अधूरा पता बताकर ₹25–₹50 डिलीवरी फीस मांगने वाले संदेश।",
        categoryName: "लिंक व डिलीवरी",
        howItWorks: "धोखेबाज इंडिया पोस्ट या कूरियर के नाम से मैसेज भेजते हैं कि घर का नंबर न होने से पार्सल रुका हुआ है। पता अपडेट करने के लिए ₹25 से ₹50 की मामूली फीस मांगी जाती है। लिंक पर कार्ड नंबर डालते ही धोखेबाज खाते से हजारों रुपये निकाल लेते हैं।",
        warningSigns: [
          "बिना कोई सामान मंगवाए पार्सल डिलीवरी का मैसेज आना।",
          "आधिकारिक कूरियर आईडी के बजाय आम 10-अंकों वाले मोबाइल नंबर से एसएमएस आना।",
          "कम जोखिम दिखाने के लिए केवल ₹25 से ₹48 की बहुत छोटी फीस मांगना।",
          "लिंक indiapost.gov.in के बजाय किसी .xyz या .top वेबसाइट पर ले जाना।"
        ],
        exampleScenario: {
          sender: "इंडिया पोस्ट डिलीवरी (+91-9876543210)",
          channel: "एसएमएस",
          message: "इंडिया पोस्ट: अधूरा पता होने के कारण आपका पार्सल IND-91028 डिलीवर नहीं हो सका। 12 घंटे के भीतर अपना पता अपडेट करें और ₹38 फीस जमा करें: http://indiapost-update.xyz"
        },
        whatToDo: [
          "ट्रैकिंग नंबर की जांच केवल आधिकारिक कूरियर वेबसाइट या ऐप पर ही करें।",
          "जिस शॉपिंग ऐप (अमेज़न, फ्लिपकार्ट आदि) से खरीदारी की है, सीधे वहां जाकर ऑर्डर देखें।",
          "अनोखे नंबरों से आए ऐसे मैसेज को अनदेखा करें।"
        ],
        neverDo: [
          "पता बदलने या डिलीवरी फीस भरने के लिए एसएमएस लिंक पर कभी क्लिक न करें।",
          "एसएमएस में आए लिंक पर कभी अपने कार्ड का नंबर या सीवीवी न डालें।"
        ],
        ifAlreadyVictim: [
          "यदि कार्ड का विवरण दर्ज कर दिया है, तो बैंक ऐप से कार्ड तुरंत ब्लॉक करें।",
          "पैसे कटते ही 1 घंटे के भीतर बैंक की फ्रॉड हेल्पलाइन पर कॉल करें।",
          "cybercrime.gov.in पर शिकायत दर्ज कराएं।"
        ]
      },
      marathi: {
        title: "पार्सल डिलिव्हरी आणि कस्टम्स फी घोटाळा",
        shortDesc: "इंडिया पोस्ट किंवा कुरिअरच्या नावाने पत्ता अपूर्ण असल्याचे सांगून ₹२५–₹५० फी मागणे.",
        categoryName: "लिंक्स आणि डिलिव्हरी",
        howItWorks: "इंडिया पोस्ट किंवा कुरिअरचे नाव सांगून मेसेज येतो की पत्ता अपूर्ण असल्याने पार्सल अडकले आहे. पत्ता बदलण्यासाठी ₹२५ ते ₹५० इतकी नाममात्र फी मागितली जाते. लिंक उघडून कार्डचे तपशील भरताच खात्यातून हजारो रुपये गायब होतात.",
        warningSigns: [
          "कोणतीही ऑर्डर केली नसताना पार्सल अडकल्याचा मेसेज येणे.",
          "मेसेज अधिकृत कंपनीऐवजी साध्या १० अंकी मोबाईल नंबरवरून येणे.",
          "संशय येऊ नये म्हणून केवळ ₹२५ ते ₹५० इतकीच किरकोळ फी मागणे.",
          "लिंक indiapost.gov.in ऐवजी .xyz किंवा .top अशा बनावट साइटची असणे."
        ],
        exampleScenario: {
          sender: "इंडिया पोस्ट डिलिव्हरी (+91-9876543210)",
          channel: "एसएमएस",
          message: "इंडिया पोस्ट: अपूर्ण पत्त्यामुळे तुमचे पार्सल IND-91028 डिलिव्हर होऊ शकले नाही. १२ तासांत पत्ता अपडेट करा आणि ₹३८ फी भरा: http://indiapost-update.xyz"
        },
        whatToDo: [
          "पार्सल ट्रॅकिंग केवळ अधिकृत कुरिअर वेबसाइट किंवा अॅपवरच करा.",
          "ज्या शॉपिंग अॅपवरून खरेदी केली आहे तिथे जाऊन ऑर्डर स्टेटस तपासा.",
          "अनोळखी नंबरवरून आलेले मेसेज दुर्लक्षित करा."
        ],
        neverDo: [
          "डिलिव्हरी फी भरण्यासाठी एसएमएसमधील लिंकवर कधीही क्लिक करू नका.",
          "अशा लिंकवर डेबिट/क्रेडिट कार्डची माहिती भरू नका."
        ],
        ifAlreadyVictim: [
          "कार्डचे तपशील टाकले असल्यास बँक अॅपवरून कार्ड लगेच ब्लॉक करा.",
          "पैसे कापले गेल्यास १ तासाच्या आत बँकेला कळवा.",
          "cybercrime.gov.in वर तक्रार नोंदवा."
        ]
      }
    }
  },
  {
    id: "romance-engineering",
    category: "social",
    iconName: "Heart",
    content: {
      english: {
        title: "Romance & Social Engineering",
        shortDesc: "Profiles building emotional trust over weeks, then claiming gifts or emergencies needing money.",
        categoryName: "Social & Romance",
        howItWorks: "Fraudsters create attractive profiles on matrimonial, dating, or social media apps. They pose as successful NRI professionals, doctors, or foreign citizens. Over weeks of charming conversations, they build deep emotional trust. Eventually, they claim they shipped you expensive gold/cash gifts that got held by customs, or an urgent medical emergency occurred requiring wire transfers.",
        warningSigns: [
          "Refuses to meet in person or conduct live video calls (making excuses about camera issues or defense jobs).",
          "Professes love or matrimonial commitment unusually quickly.",
          "Claims expensive jewelry or currency sent from abroad is held at Delhi or Mumbai airport.",
          "A fake 'customs officer' calls demanding money to avoid criminal investigation for illegal package."
        ],
        exampleScenario: {
          sender: "David / Matrimonial match",
          channel: "WhatsApp / Matrimonial App",
          message: "My dear, I sent an anniversary surprise box with gold watch and $60,000 cash from London. The customs officer at Delhi airport says it requires ₹75,000 clearance tax immediately, otherwise they will confiscate it and arrest you. Please transfer the fee to their officer account."
        },
        whatToDo: [
          "Remember that Indian customs NEVER demands tax payments into individual personal bank accounts.",
          "Perform a reverse image search on the profile picture using Google Images or TinEye.",
          "Confide in trusted friends or family members when online acquaintances ask for financial help."
        ],
        neverDo: [
          "Never send money, gifts, or cryptocurrency to someone you have never met in person.",
          "Never pay customs clearance fees into personal bank accounts."
        ],
        ifAlreadyVictim: [
          "Immediately stop all communication with the scammer; do not confront them.",
          "Keep complete records of chat histories, profile photos, and bank transaction receipts.",
          "Report the incident to the Cyber Crime Helpline 1930 and file an FIR."
        ]
      },
      hindi: {
        title: "रोमांस व भावनात्मक धोखाधड़ी",
        shortDesc: "हफ्तों तक प्यार का नाटक करके विदेश से कीमती पार्सल या मुसीबत के बहाने पैसे ऐंठना।",
        categoryName: "सोशल व संबंध",
        howItWorks: "धोखेबाज वैवाहिक या डेटिंग साइटों पर एनआरआई या विदेशी डॉक्टर बनकर आकर्षक प्रोफाइल बनाते हैं। मीठी बातों से हफ्तों में भरोसा जीतते हैं। फिर वे दावा करते हैं कि उन्होंने आपके लिए सोने के गहने या डॉलर भेजे हैं जो एयरपोर्ट पर कस्टम्स ने रोक लिए हैं, या कोई अचानक बीमारी आ गई है जिसके लिए पैसे चाहिए।",
        warningSigns: [
          "व्यक्तिगत मिलने या लाइव वीडियो कॉल से हमेशा बचना।",
          "बहुत जल्दी शादी या गहरे प्यार का वादा करना।",
          "विदेश से महंगे गहने या नकदी भेजने का दावा और कस्टम्स में फंसने की बात।",
          "कस्टम्स अधिकारी बनकर कॉल आना और केस न करने के बदले पैसे मांगना।"
        ],
        exampleScenario: {
          sender: "डेविड / वैवाहिक साथी",
          channel: "व्हाट्सएप",
          message: "मेरी जान, मैंने लंदन से सोने की घड़ी और $60,000 कैश का गिफ्ट भेजा है। दिल्ली एयरपोर्ट पर कस्टम्स अधिकारी कह रहा है कि ₹75,000 क्लीयरेंस टैक्स देना होगा वरना पार्सल जब्त हो जाएगा। कृपया उनके खाते में यह रकम तुरंत भेज दो।"
        },
        whatToDo: [
          "याद रखें: भारतीय कस्टम्स कभी किसी के निजी बैंक खाते में टैक्स जमा नहीं करवाता।",
          "प्रोफाइल फोटो की सत्यता जानने के लिए गूगल रिवर्स इमेज सर्च करें।",
          "इंटरनेट पर मिले किसी भी व्यक्ति द्वारा पैसे मांगे जाने पर परिवार से सलाह लें।"
        ],
        neverDo: [
          "जिससे आप व्यक्तिगत रूप से कभी न मिले हों, उसे कभी पैसे न भेजें।",
          "कस्टम्स क्लीयरेंस के नाम पर निजी बैंक खातों में कभी पैसे ट्रांसफर न करें।"
        ],
        ifAlreadyVictim: [
          "धोखेबाज से तुरंत बातचीत बंद करें।",
          "सभी चैट और बैंक ट्रांसफर के स्क्रीनशॉट सुरक्षित रखें।",
          "साइबर हेल्पलाइन 1930 पर कॉल करें और पुलिस में शिकायत दर्ज कराएं।"
        ]
      },
      marathi: {
        title: "भावनिक आणि मॅट्रिमोनियल फसवणूक",
        shortDesc: "आधी प्रेमाचे किंवा लग्नाचे नाटक करणे, नंतर परदेशातून महागड्या गिफ्टच्या नावाखाली पैसे उकळणे.",
        categoryName: "सोशल आणि भावनिक",
        howItWorks: "मॅट्रिमोनियल किंवा डेटिंग अॅप्सवर बनावट प्रोफाइल तयार केले जाते. गोड बोलून विश्वास संपादन केला जातो. नंतर सांगितले जाते की परदेशातून कोट्यवधींचे गिफ्ट किंवा सोने पाठवले आहे, जे विमानतळावर कस्टम्सने अडवले आहे. ते सोडवण्यासाठी लाखांची मागणी केली जाते.",
        warningSigns: [
          "प्रत्यक्ष भेटणे किंवा व्हिडिओ कॉल करणे नेहमी टाळणे.",
          "फार कमी वेळात लग्नाचा किंवा प्रेमाचा बनाव करणे.",
          "परदेशातून पाठवलेले महागडे पार्सल कस्टम्सने अडवल्याचा दावा.",
          "कस्टम्स अधिकारी बनून कारवाईची धमकी देत पैशांची मागणी."
        ],
        exampleScenario: {
          sender: "डेव्हिड / मॅट्रिमोनियल प्रोफाईल",
          channel: "व्हॉट्सअॅप",
          message: "प्रिये, मी लंडनहून सोन्याचे दागिने आणि $60,000 कॅश पाठवली आहे. दिल्ली कस्टम्स अधिकारी ₹75,000 टॅक्स मागत आहे, नाहीतर जप्ती होईल. प्लीज त्यांच्या खात्यात पैसे पाठवून मदत कर."
        },
        whatToDo: [
          "लक्षात ठेवा: भारतीय कस्टम्स कधीही वैयक्तिक बँक खात्यात टॅक्स जमा करून घेत नाही.",
          "प्रोफाइल फोटो गुगल रिव्हर्स इमेज सर्चवर तपासा.",
          "अशा आर्थिक मागण्यांबद्दल घरातील विश्वासू व्यक्तीशी चर्चा करा."
        ],
        neverDo: [
          "प्रत्यक्ष न भेटलेल्या व्यक्तीला कधीही पैसे पाठवू नका.",
          "कस्टम्सच्या नावाखाली कोणाच्याही वैयक्तिक खात्यात पैसे भरू नका."
        ],
        ifAlreadyVictim: [
          "धोकेबाजाशी त्वरित सर्व संवाद थांबवा.",
          "चॅटिंगचे स्क्रीनशॉट आणि बँक व्यवहारांचे पुरावे ठेवा.",
          "सायबर हेल्पलाइन 1930 वर संपर्क साधून एफआयआर दाखल करा."
        ]
      }
    }
  },
  {
    id: "upi-payment-requests",
    category: "banking",
    iconName: "QrCode",
    content: {
      english: {
        title: "UPI Collect & QR Code Scams",
        shortDesc: "Buyers on marketplaces sending QR codes claiming entering your UPI PIN is needed to receive money.",
        categoryName: "Banking & UPI",
        howItWorks: "When you list an item for sale on OLX or Facebook Marketplace, a scammer immediately agrees to buy it without haggling. They claim to pay via Google Pay, PhonePe, or Paytm. They send you a QR code or an authorization Collect Request, claiming: 'Scan this QR code and enter your UPI PIN to receive the money into your account.' Entering your PIN instantly debits your account instead.",
        warningSigns: [
          "Buyer insists on paying advance money immediately without inspecting the product in person.",
          "Buyer sends a QR code or payment link claiming it is required to 'receive' money.",
          "Buyer sends a UPI Collect Request that prompts you to enter your secret 4 or 6 digit UPI PIN.",
          "Screenshots showing fake balance deductions or corporate approval notices."
        ],
        exampleScenario: {
          sender: "Buyer Ramesh (Army Officer impersonator)",
          channel: "WhatsApp / OLX Chat",
          message: "I am ready to buy your sofa for ₹18,000. I have sent an official Army payment QR code. Please scan it in PhonePe and enter your UPI PIN now to accept the funds into your bank account."
        },
        whatToDo: [
          "Memorize the fundamental rule of UPI: **UPI PIN IS ONLY FOR SENDING MONEY. YOU NEVER NEED A PIN TO RECEIVE MONEY.**",
          "If someone is paying you, they only need your UPI ID or phone number; no scanning or PIN is ever involved.",
          "Insist on cash on delivery or direct bank account transfer."
        ],
        neverDo: [
          "Never enter your UPI PIN on any screen when you are expecting to receive money.",
          "Never scan a QR code sent to you by a buyer or unknown person."
        ],
        ifAlreadyVictim: [
          "Open your UPI app immediately, unlink the affected bank account, and change your UPI PIN.",
          "Call 1930 immediately to freeze the recipient's UPI VPA and bank account.",
          "Raise a payment dispute directly in your UPI app (Google Pay, PhonePe, Paytm, BHIM)."
        ]
      },
      hindi: {
        title: "यूपीआई कलेक्ट व क्यूआर कोड फ्रॉड",
        shortDesc: "ओएलएक्स या मार्केटप्लेस पर पैसे भेजने के बहाने क्यूआर कोड भेजकर पिन डलवाना।",
        categoryName: "बैंकिंग व यूपीआई",
        howItWorks: "जब आप ओएलएक्स या सोशल मीडिया पर कोई सामान बेचने का विज्ञापन डालते हैं, तो धोखेबाज तुरंत सामान खरीदने को तैयार हो जाता है। वह कहता है कि मैं गूगल पे या फोनपे से पैसे भेज रहा हूं। फिर वह एक क्यूआर कोड भेजकर कहता है: 'इस क्यूआर कोड को स्कैन करें और पैसे पाने के लिए अपना यूपीआई पिन डालें।' जैसे ही आप पिन डालते हैं, पैसे मिलने के बजाय आपके खाते से कट जाते हैं।",
        warningSigns: [
          "सामान देखे बिना तुरंत पूरा एडवांस पैसा देने की जल्दी दिखाना।",
          "पैसे पाने के लिए क्यूआर कोड स्कैन करने या लिंक पर क्लिक करने को कहना।",
          "यूपीआई ऐप में पैसे मांगने (Collect Request) का नोटिफिकेशन आना और पिन मांगने की स्क्रीन खुलना।",
          "खुद को आर्मी ऑफिसर या सरकारी कर्मचारी बताकर विश्वास दिलाना।"
        ],
        exampleScenario: {
          sender: "रमेश (आर्मी ऑफिसर का फर्जी नाम)",
          channel: "व्हाट्सएप / चैट",
          message: "मैं आपका सोफा ₹18,000 में खरीद रहा हूं। मैंने मिलिट्री कैंटीन का पेमेंट क्यूआर कोड भेजा है। फोनपे से इसे स्कैन करें और अपना यूपीआई पिन डालकर पैसे सीधे खाते में स्वीकार करें।"
        },
        whatToDo: [
          "यूपीआई का पक्का नियम याद रखें: **यूपीआई पिन केवल पैसे भेजने के लिए होता है, पैसे प्राप्त करने के लिए कभी पिन नहीं लगता।**",
          "पैसे मंगाने के लिए केवल अपना मोबाइल नंबर या यूपीआई आईडी दें; कोई क्यूआर स्कैन करने की जरूरत नहीं होती।",
          "सामान देने के समय ही आमने-सामने भुगतान लें।"
        ],
        neverDo: [
          "पैसे प्राप्त करने के लिए कभी किसी स्क्रीन पर अपना यूपीआई पिन न डालें।",
          "खरीदार द्वारा भेजा गया कोई भी क्यूआर कोड कभी स्कैन न करें।"
        ],
        ifAlreadyVictim: [
          "तुरंत यूपीआई ऐप में जाकर अपना यूपीआई पिन बदलें।",
          "गोल्डन ऑवर में 1930 पर कॉल करें ताकि धोखेबाज का यूपीआई खाता फ्रीज हो सके।",
          "अपने यूपीआई ऐप में उस लेन-देन पर Dispute Raise करें।"
        ]
      },
      marathi: {
        title: "यूपीआय आणि क्यूआर कोड घोटाळा",
        shortDesc: "मार्केटप्लेसवर वस्तू खरेदीच्या नावाखाली क्यूआर कोड पाठवून पैसे स्वीकारण्यासाठी पिन टाकायला लावणे.",
        categoryName: "बँकिंग आणि यूपीआय",
        howItWorks: "ओएलएक्सवर वस्तू विक्रीसाठी टाकल्यावर खरेदीदार त्वरित होकार देतो. तो फोनपे किंवा गुगल पे वरून पैसे पाठवण्याचा दावा करतो आणि एक क्यूआर कोड पाठवून सांगतो: 'हा कोड स्कॅन करून तुमचा यूपीआय पिन टाका, म्हणजे पैसे तुमच्या खात्यात जमा होतील.' पिन टाकताच पैसे जमा होण्याऐवजी तुमच्याच खात्यातून कापले जातात.",
        warningSigns: [
          "वस्तू न पाहताच लगेच पूर्ण पैसे पाठवण्याची घाई करणे.",
          "पैसे 'मिळवण्यासाठी' क्यूआर कोड स्कॅन करण्याची विचित्र अट घालणे.",
          "स्क्रीनवर 'Pay' किंवा 'Collect Request' दिसणे आणि पिन मागणे.",
          "स्वतःला लष्करी अधिकारी भासवून बनावट ओळखपत्रे पाठवणे."
        ],
        exampleScenario: {
          sender: "रमेश (लष्करी अधिकारी तोतया)",
          channel: "व्हॉट्सअॅप / चॅट",
          message: "मी तुमचा सोफा ₹१८,००० मध्ये घेतोय. मी आर्मीचा पेमेंट क्यूआर कोड पाठवला आहे. फोनपेमध्ये स्कॅन करून तुमचा यूपीआय पिन टाका आणि पैसे स्वीकार करा."
        },
        whatToDo: [
          "यूपीआयचा सर्वात महत्त्वाचा नियम लक्षात ठेवा: **पैसे पाठवण्यासाठीच पिन लागतो, पैसे स्वीकारण्यासाठी कधीही यूपीआय पिन टाकावा लागत नाही.**",
          "पैसे मिळवण्यासाठी फक्त तुमचा यूपीआय आयडी द्या, कोणताही कोड स्कॅन करू नका.",
          "वस्तू प्रत्यक्ष दिल्यावरच पैसे घ्या."
        ],
        neverDo: [
          "पैसे मिळताना कधीही कोणत्याही स्क्रीनवर यूपीआय पिन टाकू नका.",
          "अनोळखी व्यक्तीने पाठवलेला क्यूआर कोड कधीही स्कॅन करू नका."
        ],
        ifAlreadyVictim: [
          "यूपीआय अॅपमध्ये जाऊन लगेच तुमचा यूपीआय पिन बदला.",
          "तात्काळ 1930 वर कॉल करून पैसे वळते झालेले खाते फ्रीज करा.",
          "आपल्या यूपीआय अॅपमध्ये त्या व्यवहारावर त्वरित Dispute नोंदवा."
        ]
      }
    }
  }
];
