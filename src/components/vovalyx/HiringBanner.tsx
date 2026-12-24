import { VOVALYX_LINKS, culture } from "@/data/vovalyx";
import { ExternalButton, Reveal } from "./primitives";

export function HiringBanner({ showCulture = false }: { showCulture?: boolean }) {
  return (
    <section id="open-roles" className="py-16 relative scroll-mt-12">
      <div className="container mx-auto px-6 md:px-12">
        <Reveal className="rounded-[32px] border border-orange-400/40 bg-[#1a0d06]/85 p-8 md:p-12 shadow-[0_8px_40px_rgba(255,121,46,0.15)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-orange-300 text-xs font-bold tracking-[0.2em] uppercase mb-4">
                Open roles — remote across India.
              </p>
              <h2
                className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Vovalyx is hiring.
              </h2>
              <p className="text-base text-white/75 leading-relaxed font-medium">
                Engineering, design and internships — remote across India. Work
                directly with the founders and ship to production. No whiteboard
                puzzles.
              </p>
            </div>
            <ExternalButton href={VOVALYX_LINKS.careers}>See open roles</ExternalButton>
          </div>

          {showCulture && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-10 border-t border-white/15">
              {culture.map((item) => (
                <div key={item.id}>
                  <span className="text-xs font-bold tracking-widest text-orange-300">
                    {item.id}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-tight mt-3 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
