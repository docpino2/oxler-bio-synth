import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CONTACT } from "@/lib/contact";

interface EducationEntry {
  title: string;
  desc: string;
  detail: string;
  lines: { title: string; desc: string }[];
  cta: string;
  note: string;
}

const OxLearningSection = () => {
  const { t } = useTranslation();
  const entries = t("learning.entries", { returnObjects: true }) as EducationEntry[];
  const destinations = [CONTACT.academy, "#contacto", CONTACT.educationHub];

  return (
    <section id="educacion" className="border-y border-border bg-card py-16 md:py-20" aria-labelledby="education-title">
      <span id="oxlearning" data-anchor aria-hidden="true" />
      <div className="container">
        <SectionHeader
          eyebrow={t("learning.tag")}
          title={<span id="education-title">{t("learning.title1")} <span className="accent-serif">{t("learning.titleAccent")}</span></span>}
          lead={t("learning.lead")}
        />
        <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {entries.map((entry, index) => (
            <li key={entry.title} className="flex flex-col border-t-2 border-secondary pt-5">
              <h3 className="text-xl">{entry.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.desc}</p>
              {entry.detail && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.detail}</p>}
              {entry.lines.length > 0 && (
                <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                  {entry.lines.map((line) => (
                    <li key={line.title}>
                      <span className="font-medium">{line.title}</span>
                      <span className="text-muted-foreground"> · {line.desc}</span>
                    </li>
                  ))}
                </ul>
              )}
              {entry.cta && (
                <div className="mt-auto pt-5">
                  <a
                    href={destinations[index]}
                    target={index === 1 ? undefined : "_blank"}
                    rel={index === 1 ? undefined : "noopener noreferrer"}
                    className="link-inline"
                  >
                    {entry.cta} <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  {entry.note && <p className="mt-2 text-xs text-muted-foreground">{entry.note}</p>}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-3 border-t border-border pt-6 lg:grid-cols-[1fr_3fr] lg:gap-10">
          <h3 className="text-base">{t("learning.approachTitle")}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("learning.approachText")}</p>
        </div>
      </div>
    </section>
  );
};

export default OxLearningSection;