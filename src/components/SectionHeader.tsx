import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}

const SectionHeader = ({ eyebrow, title, lead, className = "" }: SectionHeaderProps) => (
  <header className={`max-w-3xl ${className}`}>
    <p className="eyebrow mb-5">{eyebrow}</p>
    <h2 className="text-3xl leading-[1.08] md:text-5xl">{title}</h2>
    {lead && <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
  </header>
);

export default SectionHeader;
