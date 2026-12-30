import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";
import fotoLuisPino from "@/assets/foto-luis-pino.png";
import fotoAndreaFranco from "@/assets/foto-andrea-franco.jpg";
import fotoLilianaClavijo from "@/assets/foto-liliana-clavijo.jpg";
import fotoGerardoOspina from "@/assets/foto-gerardo-ospina.png";
import fotoJulianMartinez from "@/assets/foto-julian-martinez.jpg";
import fotoTatianaSierra from "@/assets/foto-tatiana-sierra.jpg";
import fotoManuelGomez from "@/assets/foto-manuel-gomez.png";
import fotoJuanPabloPino from "@/assets/foto-juan-pablo-pino.png";
import fotoIvanTriana from "@/assets/foto-ivan-triana.jpeg";
import fotoFelipeFigueroa from "@/assets/foto-felipe-figueroa.jpeg";
import fotoLuisCarlosQuintero from "@/assets/foto-luis-carlos-quintero.jpg";
import fotoAlejandroLeonAsset from "@/assets/foto-alejandro-leon.jpeg.asset.json";
import fotoAndresRicoAsset from "@/assets/foto-andres-rico.jpeg.asset.json";

interface Member {
  name: string;
  role: string;
  description: string;
  photo: string;
  /** When set, role and description come from team.members.<key> in the locale files. */
  i18nKey?: string;
}

// People, portraits and roles are kept exactly as previously published; only the grouping is new.
const groups: { key: string; members: Member[] }[] = [
  {
    key: "leadership",
    members: [
      { name: "Luis Eduardo Pino V.", role: "Socio Fundador y CEO", description: "Médico Hematólogo y Oncólogo · Magíster en Administración (MBA) · Magíster en IA/ML · Experto en Farmacoeconomía", photo: fotoLuisPino },
      { name: "Andrea Franco Corredor", role: "Socio Fundador y Gerente General", description: "Médica Oftalmóloga", photo: fotoAndreaFranco },
    ],
  },
  {
    key: "consulting",
    members: [
      { name: "Alejandro León Garrido-Lecca", role: "Consultor", description: "Médico Oncólogo · MBA · MSc Farmacoeconomía", photo: fotoAlejandroLeonAsset.url },
      { name: "Andrés Rico Carrillo", role: "Consultor", description: "Médico Internista · Experto en Modelos de Gestión e IA", photo: fotoAndresRicoAsset.url },
      { name: "Tatiana Sierra", role: "Consultora", description: "Enfermera Oncóloga · MSc en Gerencia de Salud", photo: fotoTatianaSierra },
      { name: "Luis Carlos Quintero M.", role: "Consultor", description: "Médico, Magíster en Bioética y experto en IA", photo: fotoLuisCarlosQuintero, i18nKey: "luisCarlosQuintero" },
      { name: "Felipe Figueroa", role: "Asesor en Derecho de IA y Propiedad Intelectual", description: "Abogado · MSc Biociencias y Derecho · Especialista en PI", photo: fotoFelipeFigueroa },
    ],
  },
  {
    key: "engineering",
    members: [
      { name: "Gerardo Ospina H.", role: "Líder de Ingeniería", description: "Ingeniero de Sistemas · MSc Educación", photo: fotoGerardoOspina },
      { name: "Julián Martínez L.", role: "Desarrollador", description: "Ingeniero Biomédico · Ingeniero Electrónico", photo: fotoJulianMartinez },
    ],
  },
  {
    key: "research",
    members: [
      { name: "Iván Camilo Triana A.", role: "Líder de Investigación", description: "Médico Internista, Epidemiólogo · Fellowship Hemato-Oncología", photo: fotoIvanTriana },
    ],
  },
  {
    key: "management",
    members: [
      { name: "Liliana Clavijo Alvarez", role: "Gerente de Proyectos", description: "Médica Auditora · Especialista en Derecho Médico", photo: fotoLilianaClavijo },
      { name: "Manuel Gómez Chávez", role: "Director Financiero y Contable", description: "", photo: fotoManuelGomez },
      { name: "Juan Pablo Pino Franco", role: "Community Manager / Asistente de Gerencia", description: "", photo: fotoJuanPabloPino },
    ],
  },
];

const TeamSection = () => {
  const { t } = useTranslation();

  return (
    <section id="equipo" className="border-t border-border bg-card py-20 md:py-28">
      <div className="container">
        <SectionHeader
          eyebrow={t("team.tag")}
          title={<>{t("team.title1")} <span className="accent-serif">{t("team.titleAccent")}</span></>}
          lead={t("team.lead")}
        />

        <div className="mt-14 border-t border-foreground">
          {groups.map((group) => (
            <div key={group.key} className="grid gap-6 border-b border-border py-8 lg:grid-cols-12 lg:gap-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary lg:col-span-3 lg:pt-2">{t(`team.groups.${group.key}`)}</h3>
              <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-9">
                {group.members.map((m) => {
                  const role = m.i18nKey ? t(`team.members.${m.i18nKey}.role`) : m.role;
                  const description = m.i18nKey ? t(`team.members.${m.i18nKey}.description`) : m.description;
                  return (
                  <li key={m.name} className="flex items-start gap-4">
                    <img src={m.photo} alt={m.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-full bg-muted object-cover object-top" />
                    <div className="min-w-0">
                      <p className="text-lg font-semibold leading-snug">{m.name}</p>
                      <p className="mt-1 text-sm font-medium text-secondary">{role}</p>
                      {description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>}
                    </div>
                  </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("team.note")}</p>
      </div>
    </section>
  );
};

export default TeamSection;
