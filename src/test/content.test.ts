import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import es from "@/i18n/locales/es.json";
import en from "@/i18n/locales/en.json";
import pt from "@/i18n/locales/pt.json";
import { CONTACT, whatsappUrl } from "@/lib/contact";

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
  "militar", "ctic", "neuroncol", "surcolombiana", "rimac", "bolívar", "bolivar", "andes", "aipocrat", "mit ", "zadorex", "cuenta de alto costo",
];

describe("landing content rules", () => {
  it("has the same keys in ES, EN and PT", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(es).sort());
    expect(keyPaths(pt).sort()).toEqual(keyPaths(es).sort());
  });

  for (const [lang, locale] of Object.entries(locales)) {
    it(`${lang}: six customer interests generate distinct localized WhatsApp links`, () => {
      expect(locale.conversation.entries).toHaveLength(6);
      expect(new Set(locale.conversation.entries.map(entry => entry.message)).size).toBe(6);
      for (const entry of locale.conversation.entries) {
        const url = new URL(whatsappUrl(entry.message));
        expect(url.origin + url.pathname).toBe("https://wa.me/573103291325");
        expect(url.searchParams.get("text")).toBe(entry.message);
        expect(entry.message).not.toBe(locale.contact.whatsappMessage);
      }
    });

    it(`${lang}: cases 2–4 describe qualitative value without invented figures`, () => {
      const cases = locale.impact.cases;
      expect(cases).toHaveLength(4);
      for (const c of cases.slice(1)) {
        expect(c.metric).toBe("");
        expect(c.result.length).toBeGreaterThan(0);
        expect(JSON.stringify(c)).not.toMatch(/\d|%/);
      }
    });

    it(`${lang}: CEO's 12% belongs only to the private insurance case, not ASCO`, () => {
      const first = locale.impact.cases[0];
      expect(first.metric).toBe("12%");
      expect(first.place).toMatch(/Col[oô]mbia/);
      expect(first.place).toContain("Per");
      expect(first.metricContext).toMatch(/experien|experiên/i);
      expect(JSON.stringify(first)).not.toMatch(/ASCO|JCO|USD|e13783/);
      expect(JSON.stringify(locale.hero)).not.toContain("12%");
      expect(JSON.stringify(locale.evidence)).not.toContain("12%");
      expect(JSON.stringify(locale.impact.scienceText)).not.toContain("12%");
    });

    it(`${lang}: impact avoids internal editorial uncertainty language`, () => {
      expect(JSON.stringify(locale.impact)).not.toMatch(/sin cifras|sin verificar|en evaluación|hoy podemos|contables auditados|no figures|under evaluation|show today|audited accounting|sem números|em avaliação|hoje podemos|contábeis auditados|indicadores de evaluaci|evaluation indicators|indicadores de avalia/i);
    });

    it(`${lang}: Education includes four distinct offers and four Hub lines`, () => {
      expect(locale.learning.entries).toHaveLength(4);
      expect(new Set(locale.learning.entries.map(entry => entry.title)).size).toBe(4);
      expect(locale.learning.entries[2].lines).toHaveLength(4);
      expect(locale.learning.entries.filter(entry => entry.cta)).toHaveLength(3);
      expect(locale.solutions.lines).toHaveLength(4);
      expect(JSON.stringify(locale.learning.entries)).not.toMatch(/\d|%/);
    });

    it(`${lang}: impact cases name no client or collaborating organization`, () => {
      const text = JSON.stringify(locale.impact).toLowerCase();
      // Match the start of an organization name, not a suffix in words such as “grandes”.
      for (const name of organizationNames) expect(text).not.toMatch(new RegExp(`(^|[^\\p{L}])${name}`, "u"));
    });

    it(`${lang}: the two estimated figures are shown separately, never combined`, () => {
      expect(locale.evidence.figures).toHaveLength(2);
      const text = JSON.stringify(locale);
      expect(text).not.toMatch(/2[.,]3\s*(mill|milh)/i);
    });
  }

  it("keeps academy and invitation-only Hub links on their public homepages", () => {
    expect(CONTACT.academy).toBe("https://www.oxlearning.com.co/");
    expect(CONTACT.educationHub).toBe("https://oxlearninghub.live/");
    expect(new URL(CONTACT.educationHub).pathname).toBe("/");
  });

  it("uses the official phone for visible contact, calls and WhatsApp", () => {
    expect(CONTACT.phoneDisplay).toBe("+57 310 329 1325");
    expect(CONTACT.phoneHref).toBe("tel:+573103291325");
    expect(CONTACT.whatsappNumber).toBe("573103291325");
    for (const locale of Object.values(locales)) {
      const url = new URL(whatsappUrl(locale.contact.whatsappMessage));
      expect(url.origin + url.pathname).toBe("https://wa.me/573103291325");
      expect(url.searchParams.get("text")).toBe(locale.contact.whatsappMessage);
    }
  });

  it("serves the exact approved 2027 portfolio PDF and localized Spanish-PDF labels", () => {
    const pdfBytes = readFileSync(resolve(process.cwd(), "public/portafolio-oxler-2027.pdf"));
    expect(pdfBytes.byteLength).toBe(3_995_462);
    expect(createHash("sha256").update(pdfBytes).digest("hex")).toBe(
      "46637bb1e76c1298c7cbe8f8d5ca4792af65b5c89ff40ba47c9f3661787b2724"
    );
    for (const locale of Object.values(locales)) {
      expect(locale.solutions.portfolioCta.length).toBeGreaterThan(0);
      expect(locale.solutions.portfolioMeta).toMatch(/PDF/i);
      expect(locale.solutions.portfolioAria).toMatch(/PDF/i);
    }
  });

  it("wires versioned favicon assets and 1200x630 social metadata in static index.html", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    expect(html).toContain('<link rel="canonical" href="https://oxler.ai/" />');
    expect(html).toContain('<link rel="icon" href="/oxler-icon-20270101.svg" type="image/svg+xml" />');
    expect(html).toContain('<link rel="icon" href="/oxler-favicon-20270101.ico" sizes="any" />');
    expect(html).toContain('<link rel="apple-touch-icon" sizes="180x180" href="/oxler-apple-touch-icon-20270101.png" />');
    expect(html).toContain('<meta property="og:url" content="https://oxler.ai/" />');
    expect(html).toContain('<meta property="og:site_name" content="OxLER" />');
    expect(html).toContain('<meta property="og:image" content="https://oxler.ai/oxler-social-penta-20270101.png" />');
    expect(html).toContain('<meta property="og:image:width" content="1200" />');
    expect(html).toContain('<meta property="og:image:height" content="630" />');
    expect(html).toContain('<meta name="twitter:image" content="https://oxler.ai/oxler-social-penta-20270101.png" />');
    expect(html).toContain('<meta property="og:image:alt" content="OxLER — IA nativa. Optimización y eficiencia con sentido humano." />');
    expect(html).toContain('<meta name="twitter:image:alt" content="OxLER — IA nativa. Optimización y eficiencia con sentido humano." />');
    expect(html).not.toContain("?v=2027");
    expect(html).not.toContain("og-image.png");

    const socialPng = readFileSync(resolve(process.cwd(), "public/oxler-social-penta-20270101.png"));
    expect(createHash("sha256").update(socialPng).digest("hex")).toBe(
      "bee0bbad7adb5caa7112d97807383bf4f0a47ed40a4b44d63394a6e1b6b110c3"
    );
    // PNG IHDR width/height at bytes 16..24
    expect(socialPng.readUInt32BE(16)).toBe(1200);
    expect(socialPng.readUInt32BE(20)).toBe(630);
    const fallbackOg = readFileSync(resolve(process.cwd(), "public/og-image.png"));
    expect(fallbackOg.equals(socialPng)).toBe(true);
  });
});
