import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { me } from "@/data/vovalyx";
import { FounderIntro } from "@/components/vovalyx/FounderIntro";
import { PillarCards } from "@/components/vovalyx/PillarCards";
import { Reveal, SectionHeader } from "@/components/vovalyx/primitives";

export function Vovalyx() {
  return (
    <section id="vovalyx" className="py-32 relative bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
          <div className="lg:col-span-5 pt-4 lg:pr-8">
            <SectionHeader label="04 // CO-FOUNDER" title="Co-founder," accent="Vovalyx.">
              <FounderIntro />
            </SectionHeader>
          </div>

          <div className="lg:col-span-7">
            <Reveal className="mb-6">
              <p className="text-sm font-semibold text-white/75">
                My role: <span className="text-white">{me.role}</span>
              </p>
            </Reveal>
            <PillarCards stacked />
            <Reveal className="mt-8">
              <Link
                href="/vovalyx"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border-2 border-white bg-white text-black hover:bg-white/90 font-semibold text-sm tracking-widest uppercase transition-colors group"
              >
                Meet the team and our work
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
