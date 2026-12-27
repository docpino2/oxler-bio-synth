import { useTranslation } from "react-i18next";
import SectionHeader from "./SectionHeader";
import logoPenta from "@/assets/logo-penta.png";

interface Axis {
  title: string;
  def: string;
  deliverable: string;
}

interface Layer {
  name: string;
  kind: string;
  desc: string;
}

// Pentagon vertices on a 100x100 canvas, first axis at the top.
const nodes = [0, 1, 2, 3, 4].map((i) => {
  const angle = ((-90 + 72 * i) * Math.PI) / 180;
  return { x: 50 + 36 * Math.cos(angle), y: 50 + 36 * Math.sin(angle) };
});

const PentaSection = () => {
  const { t } = useTranslation();
  const axes = t("penta.axes", { returnObjects: true }) as Axis[];
  const layers = t("penta.layers", { returnObjects: true }) as Layer[];

  return (
    <section id="penta" className="section-dark py-20 md:py-28">
      <span id="ecosistema" data-anchor aria-hidden="true" />
      <div className="container">
        <SectionHeader
          eyebrow={t("penta.tag")}
          title={<>{t("penta.title1")} <span className="accent-serif text-primary">{t("penta.titleAccent")}</span></>}
          lead={t("penta.lead")}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Map: decorative duplicate of the list beside it */}
          <div className="hidden md:block lg:col-span-5" aria-hidden="true">
            <div className="relative mx-auto aspect-square w-full max-w-[460px] lg:sticky lg:top-24">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                <circle cx="50" cy="50" r="47" fill="none" stroke="hsl(var(--secondary))" strokeWidth="0.3" strokeDasharray="1 1.6" />
                <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke="hsl(var(--border))" strokeWidth="0.4" />
                {nodes.map((n, i) => (
                  <line key={i} x1="50" y1="50" x2={n.x} y2={n.y} stroke="hsl(var(--border))" strokeWidth="0.4" />
                ))}
              </svg>
              <img src={logoPenta} alt="" className="absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2" />
              {nodes.map((n, i) => (
                <div key={i} className="absolute flex w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary bg-background font-mono text-xs text-primary">
                    0{i + 1}
                  </span>
                  <span className="mt-1.5 bg-background px-1 text-[11px] font-medium leading-tight text-foreground">{axes[i]?.title}</span>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-[460px] text-center font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
              {t("penta.transversal1")} · {t("penta.transversal2")}
            </p>
          </div>

          <ol className="border-t border-border lg:col-span-7">
            {axes.map((axis, i) => (
              <li key={axis.title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <div>
                  <h3 className="text-xl">{axis.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{axis.def}</p>
                  <p className="mt-3 text-sm text-foreground">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">{t("penta.deliverableLabel")}</span>{" "}
                    {axis.deliverable}
                  </p>
                </div>
              </li>
            ))}
            <li className="py-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">{t("penta.transversalTitle")}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{t("penta.transversalText")}</p>
            </li>
          </ol>
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <h3 className="text-2xl md:text-3xl">{t("penta.layersTitle")}</h3>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {layers.map((layer) => (
              <div key={layer.name} className="border-l-2 border-primary pl-5">
                <dt>
                  <span className="block text-xl font-semibold">{layer.name}</span>
                  <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">{layer.kind}</span>
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{layer.desc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">{t("penta.note")}</p>
        </div>
      </div>
    </section>
  );
};

export default PentaSection;
