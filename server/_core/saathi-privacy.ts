const SENSITIVE_PATTERNS: RegExp[] = [
  // Card numbers and other long numeric identifiers
  /\b(?:\d[ -]?){12,18}\d\b/g,

  // Aadhaar numbers
  /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,

  // PAN numbers
  /\b[A-Z]{5}\d{4}[A-Z]\b/gi,

  // Explicit OTP, PIN and CVV values
  /\b(otp|upi\s*pin|pin|cvv)\s*(?:(?:is|was)\s+|[:=]\s*)?\d{3,8}\b/gi,

  // Explicit password values
  /\b(password|passcode|pwd)\s*(?:(?:is|was)\s+|[:=]\s*)\S+/gi,

  // Explicit bank account numbers
  /\b(?:bank\s+)?account\s*(?:number|no\.?)?\s*(?:(?:is|was)\s+|[:=]\s*)?\d{8,18}\b/gi,
];

export function redactSensitiveData(
  text: string
): string {
  let sanitized = text;

  for (const pattern of SENSITIVE_PATTERNS) {
    sanitized = sanitized.replace(
      pattern,
      "[REDACTED]"
    );
  }

  return sanitized;
}