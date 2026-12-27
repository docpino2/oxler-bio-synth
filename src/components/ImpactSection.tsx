import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CONTACT } from "@/lib/contact";

interface ImpactCase {
  type: string;
  place: string;
  title: string;
  challenge: string;
  intervention: string;
  result: string;
  metric: string;
  metricContext: string;
}

const ImpactSection = () => {
  const { t } = useTranslation();
  const cases = t("impact.cases", { returnObjects: true }) as ImpactCase[];

  return (
    <section id="impacto" className="py-20 md:py-28">
      <div className="container">
        <SectionHeader
          eyebrow={t("impact.tag")}
          title={<>{t("impact.title1")} <span className="accent-serif">{t("impact.titleAccent")}</span></>}
          lead={t("impact.lead")}
        />

        <div className="mt-14 border-t border-foreground">
          {cases.map((c, i) => (
            <article key={c.title} className="border-b border-border py-10" data-testid={`impact-case-${i + 1}`}>
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    {t("impact.caseLabel")} 0{i + 1}{c.place ? ` · ${c.place}` : ""}
                  </p>
                  {c.metric && <p className="mt-4 text-5xl font-semibold tracking-tight text-primary md:text-6xl">{c.metric}</p>}
                  <h3 className="mt-3 text-2xl">{c.title}</h3>
                  {c.metricContext && <p className="mt-2 text-sm text-muted-foreground">{c.metricContext}</p>}
                  <p className="mt-4 text-sm font-medium">{c.type}</p>
                </div>

                <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                  <div className="border-l-2 border-secondary pl-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">{t("impact.results")}</dt>
                    <dd className="mt-2 text-sm leading-relaxed">{c.result}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{t("impact.challenge")}</dt>
                    <dd className="mt-2 text-sm leading-relaxed">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{t("impact.intervention")}</dt>
                    <dd className="mt-2 text-sm leading-relaxed">{c.intervention}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <aside className="mt-12 grid gap-6 rounded-sm bg-muted p-6 md:grid-cols-12 md:p-8" aria-labelledby="science-title">
          <h3 id="science-title" className="text-xl md:col-span-4">{t("impact.scienceTitle")}</h3>
          <div className="md:col-span-8">
            <p className="text-sm leading-relaxed text-muted-foreground">{t("impact.scienceText")}</p>
            <p className="mt-3 text-sm leading-relaxed">
              <cite className="not-italic">{t("impact.scienceCite")}</cite>
            </p>
            <a href={CONTACT.ascoSource} target="_blank" rel="noopener noreferrer" className="link-inline mt-3">
              {t("impact.scienceCta")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default ImpactSection;
