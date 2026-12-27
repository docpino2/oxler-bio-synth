import { describe, it, expect } from "vitest";
import es from "@/i18n/locales/es.json";
import en from "@/i18n/locales/en.json";
import pt from "@/i18n/locales/pt.json";

const locales = { es, en, pt };

const keyPaths = (value: unknown, prefix = ""): string[] => {
  if (Array.isArray(value)) return value.flatMap((v, i) => keyPaths(v, `${prefix}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
};

// Organizations shown in the collaborations block; none may appear in the impact cases.
const organizationNames = [
  "johnson", "sanofi", "roche", "astrazeneca", "abbott", "lilly", "cardio", "hospital internacional",
  "militar", "ctic", "neuroncol", "surcolombiana", "rimac", "bolívar", "bolivar", "andes", "aipocrat", "mit ", "zadorex",
];

describe("landing content rules", () => {
  it("has the same keys in ES, EN and PT", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(es).sort());
    expect(keyPaths(pt).sort()).toEqual(keyPaths(es).sort());
  });

  for (const [lang, locale] of Object.entries(locales)) {
    it(`${lang}: the three non-quantified cases report no figures`, () => {
      const cases = locale.impact.cases;
      expect(cases).toHaveLength(4);
      for (const c of cases.slice(1)) {
        expect(c.cited).toBe(false);
        expect(c.indicators).toHaveLength(3);
        expect(JSON.stringify(c)).not.toMatch(/\d|%/);
      }
    });

    it(`${lang}: impact cases name no client or collaborating organization`, () => {
      const text = JSON.stringify(locale.impact).toLowerCase();
      for (const name of organizationNames) expect(text).not.toContain(name);
    });

    it(`${lang}: the two estimated figures are shown separately, never combined`, () => {
      expect(locale.evidence.figures).toHaveLength(2);
      const text = JSON.stringify(locale);
      expect(text).not.toMatch(/2[.,]3\s*(mill|milh)/i);
    });
  }
});
