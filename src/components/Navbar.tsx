import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import oxlerLogo from "@/assets/oxler-logo.png";
import LanguageSelector from "./LanguageSelector";
import { whatsappUrl } from "@/lib/contact";

const Navbar = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: t("nav.soluciones"), href: "#soluciones" },
    { label: t("nav.penta"), href: "#penta" },
    { label: t("nav.impacto"), href: "#impacto" },
    { label: t("nav.educacion"), href: "#educacion" },
    { label: t("nav.equipo"), href: "#equipo" },
    { label: t("nav.contacto"), href: "#contacto" },
  ];

  const ctaHref = whatsappUrl(t("contact.whatsappMessage"));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label="OxLER">
          <img src={oxlerLogo} alt="OxLER" className="h-8 w-auto shrink-0" />
          <span className="hidden border-l border-border pl-3 text-xs font-medium leading-tight text-muted-foreground sm:block lg:hidden xl:block">
            {t("nav.tagline")}
          </span>
        </a>

        <nav className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-5" aria-label={t("nav.aria")}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !min-h-[40px] !px-4 !py-2 sm:inline-flex">
            {t("nav.cta")}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-foreground lg:hidden"
            aria-label={t("nav.menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-border bg-background lg:hidden" aria-label={t("nav.aria")}>
          <div className="container flex flex-col py-3">
            <p className="py-2 text-xs font-medium text-muted-foreground sm:hidden">{t("nav.tagline")}</p>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-base font-medium text-foreground last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 sm:hidden">
              {t("nav.cta")}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
