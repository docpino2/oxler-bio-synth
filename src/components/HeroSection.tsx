import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  const { t } = useTranslation();
  const audience = t("hero.audience", { returnObjects: true }) as string[];

  return (
    <section id="inicio" className="section-dark pt-16">
      <div className="container grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <div className="lg:col-span-8">
          <p className="eyebrow mb-8">{t("hero.eyebrow")}</p>
          <h1 className="text-4xl leading-[1.04] sm:text-5xl lg:text-7xl">
            {t("hero.title1")} <span className="accent-serif text-primary">{t("hero.titleAccent")}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{t("hero.text")}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#impacto" className="btn-primary">
              {t("hero.cta1")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#penta" className="btn-outline">
              {t("hero.cta2")}
            </a>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:self-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t("hero.audienceLabel")}</p>
          <ul className="mt-4 border-t border-border">
            {audience.map((item) => (
              <li key={item} className="border-b border-border py-3.5 text-base text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default HeroSection;
