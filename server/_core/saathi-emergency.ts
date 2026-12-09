import type { SupportedLanguage } from "../../src/data/assistantKnowledge";

const EMERGENCY_PATTERNS = [
  // English
  /\b(shared|gave|sent|disclosed|revealed)\b.{0,60}\b(otp|pin|password|credentials)\b/i,
  /\b(otp|pin|password)\b.{0,60}\b(shared|given|leaked|stolen)\b/i,
  /\b(lost money|money deducted|money stolen|unauthorized transaction|unauthorised transaction|got scammed|been scammed)\b/i,
  /\b(report|reporting)\b.{0,60}\b(fraud|scam)\b/i,

  // Hindi
  /(?:ओटीपी|OTP|पिन|पासवर्ड).{0,40}(?:दे दिया|बता दिया|शेयर किया)/i,
  /पैसे कट गए|पैसे चोरी|धोखाधड़ी हुई|ठगी हुई/,

  // Marathi
  /(?:ओटीपी|OTP|पिन|पासवर्ड).{0,40}(?:दिला|सांगितला|शेअर केला)/i,
  /पैसे कट झाले|पैसे गेले|फसवणूक झाली|पैसे चोरीला/,

  // Hinglish
  /(?:otp|pin|password).{0,40}(?:de diya|bata diya|share kiya)/i,
  /paise kat gaye|paise chale gaye|fraud ho gaya/i,
];

export function isEmergencyIntent(message: string): boolean {
  return EMERGENCY_PATTERNS.some((pattern) =>
    pattern.test(message)
  );
}

const EMERGENCY_REPLIES: Record<SupportedLanguage, string> = {
  english: `Take these steps immediately:

1. Contact your bank using its official helpline and secure the affected account or payment method.
2. Change compromised passwords or PINs through official banking applications.
3. For financial cyber fraud, call 1930 immediately.
4. Report the incident at https://cybercrime.gov.in.
5. Preserve transaction records, screenshots and messages as evidence.

Do not share any more OTPs, PINs or passwords.

Prompt reporting may improve recovery chances, but recovery is not guaranteed.`,

  hindi: `तुरंत ये कदम उठाएं:

1. बैंक की आधिकारिक हेल्पलाइन पर संपर्क करें और प्रभावित खाते को सुरक्षित करें।
2. प्रभावित पासवर्ड या पिन बदलें।
3. वित्तीय साइबर धोखाधड़ी के लिए तुरंत 1930 पर कॉल करें।
4. https://cybercrime.gov.in पर शिकायत दर्ज करें।
5. लेनदेन के रिकॉर्ड, स्क्रीनशॉट और संदेश सुरक्षित रखें।

किसी के साथ OTP, पिन या पासवर्ड साझा न करें।

पैसे वापस मिलने की गारंटी नहीं है।`,

  marathi: `तात्काळ पुढील उपाय करा:

1. बँकेच्या अधिकृत हेल्पलाइनवर संपर्क साधा आणि संबंधित खाते सुरक्षित करा.
2. संबंधित पासवर्ड किंवा पिन बदला.
3. आर्थिक सायबर फसवणुकीसाठी लगेच 1930 वर कॉल करा.
4. https://cybercrime.gov.in वर तक्रार नोंदवा.
5. व्यवहाराचे पुरावे, स्क्रीनशॉट आणि मेसेज जतन करा.

OTP, पिन किंवा पासवर्ड कोणालाही सांगू नका.

पैसे परत मिळण्याची हमी नाही.`,
};

export function getEmergencyReply(
  language: SupportedLanguage
): string {
  return EMERGENCY_REPLIES[language] ||
    EMERGENCY_REPLIES.english;
}