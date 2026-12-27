import { useTranslation } from "react-i18next";
import { Download, Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, whatsappUrl } from "@/lib/contact";
import SectionHeader from "./SectionHeader";

interface ConversationEntry {
  topic: string;
  question: string;
  answer: string;
  message: string;
}

const ContactSection = () => {
  const { t } = useTranslation();
  const entries = t("conversation.entries", { returnObjects: true }) as ConversationEntry[];

  return (
    <section id="contacto" className="py-20 md:py-28">
      <span id="hablemos" data-anchor aria-hidden="true" />
      <div className="container">
        <SectionHeader eyebrow={t("conversation.tag")} title={t("conversation.title")} />
        <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <li key={entry.topic} className="flex min-w-0 flex-col border-t border-secondary pt-5">
              <p className="mb-3 text-xs font-medium text-secondary">{entry.topic}</p>
              <h3 className="text-xl leading-snug">{entry.question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.answer}</p>
              <div className="mt-auto pt-5">
                <a
                  href={whatsappUrl(entry.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-inline"
                  aria-label={`${t("conversation.cta")}: ${entry.topic}`}
                >
                  {t("conversation.cta")} <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
          <a
            href="/portafolio-oxler-2027.pdf"
            download="portafolio-oxler-2027.pdf"
            className="link-inline"
            aria-label={t("solutions.portfolioAria")}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" /> {t("solutions.portfolioCta")}
          </a>
          <span className="font-mono text-xs">({t("solutions.portfolioMeta")})</span>
        </div>
      </div>
      <div className="container mt-14 grid gap-12 border-t border-border pt-12 lg:grid-cols-12 lg:gap-10">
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
