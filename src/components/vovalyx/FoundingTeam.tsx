import clsx from "clsx";
import { founders, me } from "@/data/vovalyx";
import { CardLink, Reveal } from "./primitives";
import { cardClass } from "./styles";

export function FoundingTeam() {
  return (
    <div className="mt-24">
      <Reveal className="mb-10">
        <h3
          className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          The founding team
        </h3>
        <p className="text-base text-white/75 leading-relaxed font-medium">
          Six people, one standard. Everyone on the founding team writes code.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {founders.map((founder, idx) => {
          const isMe = founder.name === me.name;
          return (
            <Reveal
              key={founder.id}
              delay={0.1 * (idx % 3)}
              className={clsx(
                cardClass,
                "p-8 flex flex-col",
                isMe && "ring-2 ring-orange-500"
              )}
            >
              <div className="flex items-center justify-between mb-8">
                <span
                  aria-hidden="true"
                  className={clsx(
                    "w-12 h-12 rounded-xl border flex items-center justify-center text-sm font-bold",
                    isMe
                      ? "bg-orange-100 border-orange-200 text-orange-700"
                      : "bg-black/5 border-black/10 text-black/70"
                  )}
                >
                  {founder.initials}
                </span>
                <span className="text-xs font-bold text-black/60 tracking-widest">
                  {founder.id}
                </span>
              </div>
              <h4 className="text-xl font-bold text-black tracking-tight">
                {founder.name}
              </h4>
              <p className="text-sm font-semibold text-orange-700 mt-1 mb-4">
                {founder.role}
              </p>
              <p className="text-base text-black/70 leading-relaxed mb-8 flex-grow">
                {founder.bio}
              </p>
              {isMe ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-xs font-bold w-fit">
                  You are here
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-orange-500" />
                </span>
              ) : (
                <CardLink
                  href={founder.link}
                  label={founder.linkLabel}
                  subject={founder.name}
                />
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
