import { describe, expect, it } from "vitest";
import { learnTopics, categoryLabels, type LearnTopic } from "../src/data/learnTopics";
import { copy } from "../src/lib/app-language";

describe("Learn Tab - Curriculum & Content Verification", () => {
  const expectedTopicIds = [
    "otp-banking",
    "fake-kyc",
    "phishing-links",
    "digital-arrest",
    "job-task-scams",
    "lottery-advance-fee",
    "investment-crypto",
    "parcel-customs",
    "romance-engineering",
    "upi-payment-requests",
  ];

  it("contains all 10 required educational scam topics", () => {
    expect(learnTopics.length).toBe(10);
    const topicIds = learnTopics.map((t) => t.id);
    for (const expectedId of expectedTopicIds) {
      expect(topicIds).toContain(expectedId);
    }
  });

  const languages = ["english", "hindi", "marathi"] as const;

  for (const lang of languages) {
    describe(`Localization completeness for ${lang}`, () => {
      it(`has non-empty navigation label in ${lang}`, () => {
        expect(copy[lang].learn).toBeDefined();
        expect(copy[lang].learn.length).toBeGreaterThan(0);
        expect(copy[lang].learnTitle.length).toBeGreaterThan(0);
      });

      it(`has complete category labels in ${lang}`, () => {
        const categories = ["banking", "impersonation", "offers", "ecommerce", "social"] as const;
        for (const cat of categories) {
          expect(categoryLabels[cat][lang]).toBeDefined();
          expect(categoryLabels[cat][lang].length).toBeGreaterThan(0);
        }
      });

      it(`provides full structured content across all 10 topics in ${lang}`, () => {
        for (const topic of learnTopics) {
          const content = topic.content[lang];
          expect(content, `Missing content for ${topic.id} in ${lang}`).toBeDefined();
          expect(content.title.length, `Title too short for ${topic.id} in ${lang}`).toBeGreaterThan(3);
          expect(content.shortDesc.length, `Desc too short for ${topic.id} in ${lang}`).toBeGreaterThan(10);
          expect(content.howItWorks.length, `How it works too short for ${topic.id} in ${lang}`).toBeGreaterThan(20);
          expect(content.warningSigns.length, `Too few warning signs for ${topic.id} in ${lang}`).toBeGreaterThanOrEqual(3);
          expect(content.whatToDo.length, `Too few whatToDo steps for ${topic.id} in ${lang}`).toBeGreaterThanOrEqual(2);
          expect(content.neverDo.length, `Too few neverDo steps for ${topic.id} in ${lang}`).toBeGreaterThanOrEqual(2);
          expect(content.ifAlreadyVictim.length, `Too few ifAlreadyVictim steps for ${topic.id} in ${lang}`).toBeGreaterThanOrEqual(2);

          // Example scenario checks
          expect(content.exampleScenario.sender.length).toBeGreaterThan(2);
          expect(content.exampleScenario.channel.length).toBeGreaterThan(1);
          expect(content.exampleScenario.message.length).toBeGreaterThan(20);
        }
      });
    });
  }

  it("references the official National Cyber Crime Helpline (1930) or cybercrime.gov.in in emergency guidance", () => {
    for (const topic of learnTopics) {
      const enSteps = topic.content.english.ifAlreadyVictim.join(" ");
      const referencesHelpline = enSteps.includes("1930") || enSteps.includes("cybercrime.gov.in");
      expect(referencesHelpline, `Topic ${topic.id} does not reference official helpline`).toBe(true);
    }
  });

  it("filters topics accurately by category and search keyword", () => {
    // Banking category should return OTP, KYC, and UPI topics
    const bankingTopics = learnTopics.filter((t) => t.category === "banking");
    expect(bankingTopics.length).toBe(3);
    const bankingIds = bankingTopics.map((t) => t.id);
    expect(bankingIds).toContain("otp-banking");
    expect(bankingIds).toContain("fake-kyc");
    expect(bankingIds).toContain("upi-payment-requests");

    // Search query for "KBC" should match lottery fraud in English and Hindi
    const enMatches = learnTopics.filter((t) =>
      t.content.english.title.toLowerCase().includes("lottery") ||
      t.content.english.howItWorks.toLowerCase().includes("kbc")
    );
    expect(enMatches.length).toBeGreaterThanOrEqual(1);
    expect(enMatches.some((t) => t.id === "lottery-advance-fee")).toBe(true);

    // Search query for "digital arrest" should match impersonation
    const daMatches = learnTopics.filter((t) =>
      t.content.english.title.toLowerCase().includes("digital arrest")
    );
    expect(daMatches.length).toBe(1);
    expect(daMatches[0].id).toBe("digital-arrest");
  });
});
