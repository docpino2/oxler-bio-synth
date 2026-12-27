import { useTranslation } from "react-i18next";
import oxlerLogo from "@/assets/oxler-logo.png";
import { CONTACT } from "@/lib/contact";

const FooterSection = () => {
  const { t } = useTranslation();

  const navItems = [
    { label: t("nav.soluciones"), href: "#soluciones" },
    { label: t("nav.penta"), href: "#penta" },
    { label: t("nav.impacto"), href: "#impacto" },
    { label: t("nav.educacion"), href: "#educacion" },
    { label: "OxLEARNING", href: "#oxlearning" },
    { label: t("nav.equipo"), href: "#equipo" },
    { label: t("allies.short"), href: "#aliados" },
    { label: t("nav.contacto"), href: "#contacto" },
  ];

  return (
    <footer className="section-dark py-14">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src={oxlerLogo} alt="OxLER" className="h-10 w-auto" />
            <p className="mt-4 text-base font-medium">{t("nav.tagline")}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{t("footer.description")}</p>
          </div>

          <nav className="md:col-span-3" aria-label={t("footer.navigation")}>
            <h2 className="font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-muted-foreground">{t("footer.navigation")}</h2>
            <ul className="mt-4 space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-block py-1.5 text-sm text-foreground/90 hover:text-primary">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-muted-foreground">{t("footer.company")}</h2>
            <ul className="mt-4 space-y-1 text-sm text-foreground/90">
              <li className="py-1.5">OxLER · {CONTACT.nit}</li>
              <li>
                <a href={`mailto:${CONTACT.mediaEmail}`} className="inline-block py-1.5 hover:text-primary">{t("footer.media")}: {CONTACT.mediaEmail}</a>
              </li>
              <li>
                <a href={CONTACT.site} className="inline-block py-1.5 hover:text-primary">oxler.ai</a>
              </li>
              <li className="py-1.5">Colombia</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
          <p>{t("footer.disclaimer")}</p>
          <p className="mt-3">© {new Date().getFullYear()} OxLER. {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
