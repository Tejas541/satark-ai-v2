import { describe, expect, it } from "vitest";
import { reportData, type IncidentScenarioId } from "../src/data/reportGuidance";
import { copy } from "../src/lib/app-language";

describe("Report Tab - Incident Guidance & Safety Compliance", () => {
  const languages = ["english", "hindi", "marathi"] as const;
  const expectedScenarios: IncidentScenarioId[] = [
    "money_transferred",
    "credentials_shared",
    "app_installed",
    "impersonation_scam",
    "suspicious_contact",
  ];

  for (const lang of languages) {
    describe(`Localization and Guidance Completeness for ${lang}`, () => {
      it(`has non-empty navigation labels in ${lang}`, () => {
        expect(copy[lang].report).toBeDefined();
        expect(copy[lang].report.length).toBeGreaterThan(0);
        expect(copy[lang].reportTitle.length).toBeGreaterThan(0);
        expect(copy[lang].reportSubtitle.length).toBeGreaterThan(0);
      });

      it(`has both primary pathways defined in ${lang}`, () => {
        const data = reportData[lang];
        expect(data.pathwaySuspectTitle.length).toBeGreaterThan(3);
        expect(data.pathwaySuspectDesc.length).toBeGreaterThan(10);
        expect(data.pathwayLostTitle.length).toBeGreaterThan(3);
        expect(data.pathwayLostDesc.length).toBeGreaterThan(10);
      });

      it(`includes essential emergency notices in ${lang}`, () => {
        const data = reportData[lang];
        expect(data.goldenHourNotice.length).toBeGreaterThan(15);
        expect(data.noGuaranteedRecoveryNote.length).toBeGreaterThan(15);
        expect(data.disclaimerNotice.length).toBeGreaterThan(15);
      });

      it(`explicitly disclaims automated police submission or guaranteed recovery in ${lang}`, () => {
        const data = reportData[lang];
        // Must clearly clarify educational/guidance role without claiming direct submission
        expect(data.disclaimerNotice.toLowerCase()).not.toContain("we will file an fir");
        expect(data.disclaimerNotice.toLowerCase()).not.toContain("complaint submitted");
      });

      it(`contains all 5 essential incident scenarios in ${lang}`, () => {
        const data = reportData[lang];
        expect(data.scenarios.length).toBe(5);

        const scenarioIds = data.scenarios.map((s) => s.id);
        for (const expectedId of expectedScenarios) {
          expect(scenarioIds).toContain(expectedId);
        }

        for (const scenario of data.scenarios) {
          expect(scenario.title.length).toBeGreaterThan(3);
          expect(scenario.summary.length).toBeGreaterThan(15);
          expect(scenario.immediateSteps.length).toBeGreaterThanOrEqual(3);
          expect(scenario.evidenceToCollect.length).toBeGreaterThanOrEqual(2);
          expect(scenario.whatNeverToDo.length).toBeGreaterThanOrEqual(2);
          expect(scenario.externalContacts.length).toBeGreaterThanOrEqual(1);
        }
      });

      it(`provides evidence checklist items in ${lang}`, () => {
        const data = reportData[lang];
        expect(data.evidenceItems.length).toBeGreaterThanOrEqual(4);
        for (const item of data.evidenceItems) {
          expect(item.id.length).toBeGreaterThan(0);
          expect(item.label.length).toBeGreaterThan(3);
          expect(item.tip.length).toBeGreaterThan(10);
        }
      });
    });
  }

  it("references the official National Cyber Crime Reporting Portal URL accurately", () => {
    for (const lang of languages) {
      const data = reportData[lang];
      expect(data.openPortalSub).toContain("cybercrime.gov.in");

      // Verify financial loss scenario includes official cybercrime portal link
      const moneyScenario = data.scenarios.find((s) => s.id === "money_transferred");
      expect(moneyScenario).toBeDefined();

      const portalContact = moneyScenario?.externalContacts.find((c) => c.actionType === "portal");
      expect(portalContact).toBeDefined();
      expect(portalContact?.value).toBe("https://cybercrime.gov.in/");

      const helplineContact = moneyScenario?.externalContacts.find((c) => c.actionType === "call");
      expect(helplineContact).toBeDefined();
      expect(helplineContact?.value).toBe("1930");
    }
  });

  it("preserves navigation contract across all 5 app tabs", () => {
    for (const lang of languages) {
      const c = copy[lang];
      expect(c.check).toBeDefined();
      expect(c.learn).toBeDefined();
      expect(c.report).toBeDefined();
      expect(c.history).toBeDefined();
      expect(c.about).toBeDefined();
    }
  });
});
