import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/contact";

const EvidenceBand = () => {
  const { t } = useTranslation();
  const figures = t("evidence.figures", { returnObjects: true }) as { country: string; value: string; phase: string }[];

  return (
    <section aria-labelledby="evidence-title" className="border-b border-border bg-card">
      <div className="container grid gap-10 py-14 md:py-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 id="evidence-title" className="eyebrow">{t("evidence.label")}</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t("evidence.note")}</p>
          <a href={CONTACT.ascoSource} target="_blank" rel="noopener noreferrer" className="link-inline mt-4">
            {t("evidence.source")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <dl className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
          {figures.map((f) => (
            <div key={f.country} className="border-t-2 border-foreground pt-5">
              <dt className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium">
                <span>{f.country} · {f.phase}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">{t("evidence.estimated")}</span>
              </dt>
              <dd className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default EvidenceBand;
