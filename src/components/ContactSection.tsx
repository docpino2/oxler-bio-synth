import { useTranslation } from "react-i18next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, whatsappUrl } from "@/lib/contact";

const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <section id="contacto" className="py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5">{t("contact.tag")}</p>
          <h2 className="text-4xl leading-[1.05] md:text-6xl">
            {t("contact.title1")} <span className="accent-serif text-primary">{t("contact.titleAccent")}</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t("contact.text")}</p>
          <a href={whatsappUrl(t("contact.whatsappMessage"))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> {t("contact.whatsapp")}
          </a>
        </div>

        <address className="not-italic lg:col-span-5 lg:self-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t("contact.management")}</p>
          <ul className="mt-4 border-t border-foreground">
            <li className="border-b border-border">
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 py-4 text-lg font-medium hover:text-primary">
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" /> {CONTACT.email}
              </a>
            </li>
            <li className="border-b border-border">
              <a href={CONTACT.phoneHref} className="flex items-center gap-3 py-4 text-lg font-medium hover:text-primary">
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" /> {CONTACT.phoneDisplay}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">{t("contact.location")}</p>
        </address>
      </div>
    </section>
  );
};

export default ContactSection;
