import { useTranslation } from "react-i18next";
import { ArrowUpRight, Download } from "lucide-react";
import SectionHeader from "./SectionHeader";
import oncoagentLogo from "@/assets/oncoagente-logo.png.asset.json";
import pegaxusLogo from "@/assets/pegaxus-logo.png.asset.json";
import oxliticaLogo from "@/assets/oxlitica-logo.png.asset.json";

interface Line {
  title: string;
  scope: string;
  desc: string;
}

// Only verified, existing destinations. An agent without one falls back to an access request.
const agentLinks = [
  { key: "onco", name: "OncoAgente Auditor", logo: oncoagentLogo.url, href: "https://www.youtube.com/watch?v=A8SiGn--lsA", linkKey: "demo" },
  { key: "pegaxus", name: "PegaXus", logo: pegaxusLogo.url, href: "https://www.youtube.com/watch?v=2xFvBjOZF_4", linkKey: "demo" },
  { key: "oxlitica", name: "Oxlítica", logo: oxliticaLogo.url, href: "https://oxlitica.com/", linkKey: "site" },
];

const SolutionsSection = () => {
  const { t } = useTranslation();
  const lines = t("solutions.lines", { returnObjects: true }) as Line[];

  return (
    <section id="soluciones" className="py-20 md:py-28">
      <span id="servicios" data-anchor aria-hidden="true" />
      <span id="ciclo" data-anchor aria-hidden="true" />
      <span id="manifiesto" data-anchor aria-hidden="true" />
      <div className="container">
        <SectionHeader
          eyebrow={t("solutions.tag")}
          title={<>{t("solutions.title1")} <span className="accent-serif">{t("solutions.titleAccent")}</span></>}
          lead={t("solutions.lead")}
        />

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href="/portafolio-oxler-2027.pdf"
            download="portafolio-oxler-2027.pdf"
            className="btn-outline"
            aria-label={t("solutions.portfolioAria")}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" /> {t("solutions.portfolioCta")}
          </a>
          <span className="font-mono text-xs text-muted-foreground">{t("solutions.portfolioMeta")}</span>
        </div>

        <ol className="mt-14 border-t border-foreground">
          {lines.map((line, i) => (
            <li key={line.title} className="grid gap-3 border-b border-border py-8 md:grid-cols-12 md:gap-8">
              <span className="font-mono text-sm text-primary md:col-span-1">0{i + 1}</span>
              <div className="md:col-span-5">
                <h3 className="text-2xl">{line.title}</h3>
                <p className="mt-2 text-sm font-medium text-secondary">{line.scope}</p>
              </div>
              <div className="md:col-span-6">
                <p className="leading-relaxed text-muted-foreground">{line.desc}</p>
                {i === 2 && (
                  <a href="#educacion" className="link-inline mt-4">
                    {t("solutions.academyCta")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span id="agentes-ia" data-anchor aria-hidden="true" />
            <h3 className="text-2xl md:text-3xl">{t("solutions.agentsTitle")}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("solutions.agentsNote")}</p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {agentLinks.map((agent) => (
              <li key={agent.key} className="flex flex-col">
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-sm border border-border bg-card">
                  <img src={agent.logo} alt="" loading="lazy" className="h-full w-full object-contain p-2 mix-blend-multiply" />
                </div>
                <h4 className="mt-5 text-lg">{agent.name}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{t(`solutions.agents.${agent.key}`)}</p>
                <a href={agent.href} target="_blank" rel="noopener noreferrer" className="link-inline mt-4" aria-label={`${t(`solutions.${agent.linkKey}`)}: ${agent.name}`}>
                  {t(`solutions.${agent.linkKey}`)} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 grid items-center gap-10 border-t border-border pt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-2xl md:text-3xl">{t("solutions.videoTitle")}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t("solutions.videoText")}</p>
          </div>
          <div className="lg:col-span-7">
            <iframe
              src="https://www.youtube-nocookie.com/embed/ZySR8lRK2Po?rel=0"
              title={t("solutions.videoTitle")}
              loading="lazy"
              className="aspect-video w-full rounded-sm border border-border"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
