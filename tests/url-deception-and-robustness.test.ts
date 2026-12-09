import { describe, expect, it } from "vitest";
import { createSafetyFallback, extractMeaningfulUrls } from "../server/scam-analysis";
import { lookupSafeBrowsing } from "../server/safe-browsing";

describe("URL Deception and Heuristic Accuracy", () => {
  it("resolves the actual destination domain for URLs with user-info before @", () => {
    const analysis1 = createSafetyFallback("Open this link: https://google.com@evil.example", "english");
    expect(analysis1.tactics).toContain("URL user-info deception");
    expect(analysis1.urlFindings[0]).toContain("actual destination domain is evil.example");

    const analysis2 = createSafetyFallback("Open this link: https://evil.example@google.com", "english");
    expect(analysis2.tactics).toContain("URL user-info deception");
    expect(analysis2.urlFindings[0]).toContain("actual destination domain is google.com");
  });

  it("detects brand keywords in subdomains where the destination domain differs", () => {
    const analysis = createSafetyFallback("Verify account at https://sbi.co.in.attacker.xyz/netbanking", "english");
    expect(analysis.tactics).toContain("Misleading Subdomain");
    const finding = analysis.urlFindings.find((f) => f.includes("subdomain"));
    expect(finding).toBeDefined();
    expect(finding).toContain("SBI");
    expect(finding).toContain("attacker.xyz");
  });

  it("flags unusual non-standard ports", () => {
    const analysis = createSafetyFallback("Access portal: https://bank-update.xyz:8443/login", "english");
    const portFinding = analysis.urlFindings.find((f) => f.includes("8443"));
    expect(portFinding).toBeDefined();
  });

  it("identifies private IP and localhost addresses and does not query Safe Browsing for them", async () => {
    const analysis = createSafetyFallback("Check test link: http://localhost:8080/setup", "english");
    expect(analysis.tactics).toContain("Local/Private network address");
    expect(analysis.urlFindings.some((f) => f.includes("private or local network address"))).toBe(true);

    // lookupSafeBrowsing filters private/localhost/IPv6 URLs before external lookup
    const lookup = await lookupSafeBrowsing([
      "http://localhost:8080/setup",
      "http://192.168.1.1/admin",
      "http://127.0.0.1:3000",
      "http://[::1]/setup",
      "http://[fc00::1]/admin",
      "http://2130706433/path",
    ]);
    expect(lookup.verification).toBe("NO_THREAT_FOUND");
    expect(lookup.threats).toEqual([]);
  });

  it("recognizes IPv6 and alternate integer IP notations as IP/private addresses", () => {
    const ipv6Result = createSafetyFallback("Setup link: http://[::1]:8080/config", "english");
    expect(ipv6Result.tactics).toContain("Local/Private network address");

    const intIpResult = createSafetyFallback("Portal: http://2130706433/admin", "english");
    expect(intIpResult.tactics).toContain("Local/Private network address");
  });
});

describe("Scam Detection Robustness and False-Positive Prevention", () => {
  it("does not flag legitimate bank login alerts that advise not to share the OTP", () => {
    const legitimateOtpMessage = "Your OTP for login is 482910. Do not share this OTP with anyone, including bank officials.";
    const result = createSafetyFallback(legitimateOtpMessage, "english");
    expect(result.category).toBe("SAFE");
    expect(result.riskScore).toBeLessThanOrEqual(20);
    expect(result.tactics).not.toContain("OTP/Credential Request");
    expect(result.legitimateSignals.some((s) => s.type === "ANTI_SCAM_EDUCATION")).toBe(true);
  });

  it("accurately classifies high-yield crypto investment scams as SCAM", () => {
    const cryptoScam = "Guaranteed returns: Invest Rs 10,000 and get Rs 50,000 in 24 hours with our AI crypto trading bot. Join VIP group: https://t.me/vip_signals";
    const result = createSafetyFallback(cryptoScam, "english");
    expect(result.category).toBe("SCAM");
    expect(result.riskScore).toBeGreaterThanOrEqual(75);
    expect(result.tactics).toContain("Unrealistic Investment Promise");
  });

  it("accurately classifies brand-subdomain fake KYC messages as SCAM", () => {
    const fakeKyc = "Dear Customer, your SBI account has been suspended due to pending KYC. Visit http://sbi-kyc.update-portal.xyz to complete verification immediately.";
    const result = createSafetyFallback(fakeKyc, "english");
    expect(result.category).toBe("SCAM");
    expect(result.riskScore).toBeGreaterThanOrEqual(50);
    expect(result.tactics).toContain("Misleading Subdomain");
    expect(result.tactics).toContain("Account Threat");
  });
});
