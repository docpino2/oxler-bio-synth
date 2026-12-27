import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CONTACT } from "@/lib/contact";

const OxLearningSection = () => {
  const { t } = useTranslation();
  const entries = t("learning.entries", { returnObjects: true }) as { title: string; desc: string }[];

  return (
    <section id="oxlearning" className="border-y border-border bg-card py-16 md:py-20" aria-labelledby="oxlearning-title">
      <div className="container">
        <SectionHeader
          eyebrow="OxLEARNING"
          title={<span id="oxlearning-title">{t("learning.title1")} <span className="accent-serif">{t("learning.titleAccent")}</span></span>}
          lead={t("learning.lead")}
        />
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {entries.map((entry) => (
            <li key={entry.title} className="border-t-2 border-secondary pt-5">
              <h3 className="text-xl">{entry.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.desc}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a href={CONTACT.academy} target="_blank" rel="noopener noreferrer" className="btn-primary">
            {t("learning.cta")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#contacto" className="link-inline">{t("learning.organizationCta")}</a>
        </div>
      </div>
    </section>
  );
};

export default OxLearningSection;