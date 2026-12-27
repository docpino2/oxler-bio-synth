import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";
import logoJnj from "@/assets/logo-jnj.png";
import logoSanofi from "@/assets/logo-sanofi.png";
import logoRoche from "@/assets/logo-roche.png";
import logoAstrazeneca from "@/assets/logo-astrazeneca.png";
import logoAbbott from "@/assets/logo-abbott.png";
import logoLilly from "@/assets/logo-lilly.png";
import logoLaCardio from "@/assets/logo-lacardio.webp";
import logoHic from "@/assets/logo-hic.png";
import logoHomil from "@/assets/logo-homil.jpg";
import logoCtic from "@/assets/logo-ctic.png";
import logoFno from "@/assets/logo-fno.png";
import logoUso from "@/assets/logo-uso.png";
import logoRimac from "@/assets/logo-rimac.png";
import logoSegurosBolivar from "@/assets/logo-seguros-bolivar.png";
import logoUniandes from "@/assets/logo-uniandes.png";
import logoAipocrates from "@/assets/logo-aipocrates.png";
import logoMitCriticalData from "@/assets/logo-mit-critical-data.png";
import logoZadorex from "@/assets/logo-zadorex.png";
import logoCac from "@/assets/logo-cuenta-de-alto-costo.png.asset.json";

const pharmaLogos: { name: string; logo: string }[] = [
  { name: "Johnson & Johnson", logo: logoJnj },
  { name: "Sanofi", logo: logoSanofi },
  { name: "Roche", logo: logoRoche },
  { name: "AstraZeneca", logo: logoAstrazeneca },
  { name: "Abbott", logo: logoAbbott },
  { name: "Lilly", logo: logoLilly },
];

const stakeholderLogos: { name: string; logo: string }[] = [
  { name: "La Cardio", logo: logoLaCardio },
  { name: "Hospital Internacional de Colombia", logo: logoHic },
  { name: "Hospital Militar Central", logo: logoHomil },
  { name: "CTIC", logo: logoCtic },
  { name: "Fundación Neuroncológica del Oriente", logo: logoFno },
  { name: "Unidad Oncológica Surcolombiana", logo: logoUso },
  { name: "RIMAC Seguros", logo: logoRimac },
  { name: "Seguros Bolívar", logo: logoSegurosBolivar },
  { name: "Cuenta de Alto Costo", logo: logoCac.url },
];

const academicLogos: { name: string; logo: string }[] = [
  { name: "Universidad de los Andes", logo: logoUniandes },
  { name: "AIpocratΣs", logo: logoAipocrates },
  { name: "MIT Critical Data", logo: logoMitCriticalData },
  { name: "Zadorex", logo: logoZadorex },
];

const AlliesSection = () => {
  const { t } = useTranslation();

  const categories = [
    { title: t("allies.pharma"), logos: pharmaLogos },
    { title: t("allies.stakeholders"), logos: stakeholderLogos },
    { title: t("allies.academic"), logos: academicLogos },
  ];

  return (
    <section id="aliados" className="border-t border-border bg-card py-16 md:py-20">
      <div className="container">
        <SectionHeader eyebrow={t("allies.tag")} title={t("allies.title")} lead={t("allies.note")} />

        <div className="mt-12 space-y-10">
          {categories.map((category) => (
            <div key={category.title} className="grid gap-5 border-t border-border pt-6 lg:grid-cols-12 lg:gap-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground lg:col-span-3">{category.title}</h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4">
                {category.logos.map((ally) => (
                  <li key={ally.name} className="flex h-16 items-center justify-start">
                    <span className="flex items-center justify-center">
                      <img src={ally.logo} alt={ally.name} loading="lazy" className={ally.name === "Cuenta de Alto Costo" ? "h-auto w-[104px] max-w-full object-contain" : "max-h-12 max-w-[140px] object-contain mix-blend-multiply"} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AlliesSection;
