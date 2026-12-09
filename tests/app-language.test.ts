import { describe, it, expect } from "vitest";
import { copy, appLanguages } from "../src/lib/app-language";

describe("App Language and About navigation", () => {
  it("supports English, Hindi, and Marathi language keys", () => {
    expect(appLanguages).toEqual(["hindi", "marathi", "english"]);
  });

  it("renders distinct localized titles for About and Navigation across all 3 languages", () => {
    const en = copy.english;
    const hi = copy.hindi;
    const mr = copy.marathi;

    // About screen titles
    expect(en.aboutTitle).toBe("Safer choices start with a pause.");
    expect(hi.aboutTitle).toBe("सुरक्षित फैसले एक ठहराव से शुरू होते हैं।");
    expect(mr.aboutTitle).toBe("सुरक्षित निर्णय थोडा थांबल्यावर घेतले जातात.");

    // Navigation tab labels
    expect(en.check).toBe("Check");
    expect(hi.check).toBe("जांच");
    expect(mr.check).toBe("तपासा");

    expect(en.history).toBe("History");
    expect(hi.history).toBe("इतिहास");
    expect(mr.history).toBe("इतिहास");

    expect(en.about).toBe("About");
    expect(hi.about).toBe("जानकारी");
    expect(mr.about).toBe("माहिती");
  });

  it("includes emergency helpline and cybercrime reporting text in all languages", () => {
    expect(copy.english.reportFraud).toContain("1930");
    expect(copy.hindi.reportFraud).toContain("1930");
    expect(copy.marathi.reportFraud).toContain("1930");
  });
});
