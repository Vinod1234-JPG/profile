import clsx from "clsx";
import { pillars } from "@/data/vovalyx";
import { Reveal } from "./primitives";
import { cardClass } from "./styles";

export function PillarCards({ stacked = false }: { stacked?: boolean }) {
  return (
    <div className={clsx("grid grid-cols-1 gap-4", !stacked && "md:grid-cols-3")}>
      {pillars.map((pillar, idx) => (
        <Reveal key={pillar.tag} delay={0.1 * idx} className={clsx(cardClass, "p-8")}>
          <div
            className={clsx(
              "flex gap-6",
              stacked ? "flex-col md:flex-row md:items-start" : "flex-col"
            )}
          >
            <span className="shrink-0 w-14 h-12 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-xs font-bold tracking-widest text-orange-700">
              {pillar.tag}
            </span>
            <div>
              <h3 className="text-xl font-bold text-black tracking-tight mb-2">
                {pillar.title}
              </h3>
              <p className="text-base text-black/70 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
