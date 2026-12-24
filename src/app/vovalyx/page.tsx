import type { Metadata } from "next";
import clsx from "clsx";
import { Mail } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import {
  CardLink,
  ExternalButton,
  Reveal,
  SectionHeader,
} from "@/components/vovalyx/primitives";
import { cardClass } from "@/components/vovalyx/styles";
import { FounderIntro } from "@/components/vovalyx/FounderIntro";
import { PillarCards } from "@/components/vovalyx/PillarCards";
import { FoundingTeam } from "@/components/vovalyx/FoundingTeam";
import { HiringBanner } from "@/components/vovalyx/HiringBanner";
import { Solutions } from "@/components/vovalyx/Solutions";
import {
  VOVALYX_LINKS,
  me,
  process,
  products,
  services,
  stats,
} from "@/data/vovalyx";

export const metadata: Metadata = {
  title: "Vovalyx — Vinod Patel, Co-Founder",
  description:
    "Vinod Patel is CPO & QA Lead and one of six co-founders of Vovalyx, an independent technology studio from Mysuru, India.",
};

export default function VovalyxPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col flex-grow bg-[#080605]/60">
        {/* About Vovalyx */}
        <section id="about-vovalyx" className="pt-36 md:pt-44 pb-24 relative">
          <div className="container mx-auto px-6 md:px-12">
            <Reveal>
              <span className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase mb-8 block">
                01 // The studio
              </span>
              <h1
                className="text-[15vw] md:text-[120px] lg:text-[160px] font-black tracking-tighter leading-[0.95] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                VOVALYX
              </h1>
              <p className="text-base md:text-xl font-semibold tracking-[0.2em] text-orange-300 mt-6">
                ENGINEER YOUR VISION.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mt-14">
              <Reveal>
                <p className="text-lg md:text-xl text-white/85 leading-relaxed">
                  Vovalyx is an independent technology studio based in India,
                  building everywhere. We&apos;re a team of six building custom
                  software, products and systems around the way a business
                  actually works — not the other way around.
                </p>
                <div className="flex flex-wrap gap-4 mt-10">
                  <ExternalButton href={VOVALYX_LINKS.site}>Visit vovalyx.in</ExternalButton>
                  <ExternalButton href={VOVALYX_LINKS.contact} variant="outline">
                    Start a project
                  </ExternalButton>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:border-l lg:border-white/15 lg:pl-16">
                <h2 className="text-lg font-bold text-white mb-4 tracking-tight">
                  Why we started
                </h2>
                <p className="text-base text-white/75 leading-[1.8]">
                  Off-the-shelf software makes you change how you work. We think
                  it should be the other way around. Vovalyx turns the complex,
                  manual and disconnected parts of an operation into clear
                  systems people want to use.
                </p>
              </Reveal>
            </div>

            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
              {stats.map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={0.1 * idx}
                  className={clsx(cardClass, "p-6 md:p-8 flex flex-col-reverse justify-end gap-3")}
                >
                  <dt className="text-sm font-semibold text-black/70 leading-snug">
                    {stat.label}
                  </dt>
                  <dd className="text-4xl md:text-5xl font-black tracking-tighter text-black">
                    {stat.value}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* Co-founder & founding team */}
        <section id="co-founder" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-6 md:px-12">
            <SectionHeader label="02 // Co-Founder" title={me.name} accent={me.role}>
              <FounderIntro />
            </SectionHeader>
            <PillarCards />
            <FoundingTeam />
          </div>
        </section>

        {/* What we build & how we work */}
        <section id="what-we-build" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-6 md:px-12">
            <SectionHeader label="03 // Services" title="What" accent="we build." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, idx) => (
                <Reveal key={service.id} delay={0.1 * (idx % 2)} className={clsx(cardClass, "p-8 md:p-10")}>
                  <span className="text-xs font-bold text-orange-700 tracking-widest">
                    {service.id}
                  </span>
                  <h3 className="text-2xl font-bold text-black tracking-tight mt-4 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-base text-black/70 leading-relaxed">
                    {service.description}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-24 mb-10">
              <h2
                className="text-4xl md:text-5xl font-black tracking-tighter text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                How we work
              </h2>
            </Reveal>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, idx) => (
                <li key={step.id}>
                  <Reveal delay={0.1 * idx} className="border-t border-white/30 pt-6">
                    <span className="text-xs font-bold text-orange-300 tracking-widest">
                      {step.id}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight mt-4 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-base text-white/75 leading-relaxed">
                      {step.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Shipped products */}
        <section id="products" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-6 md:px-12">
            <SectionHeader label="04 // Products" title="Shipped" accent="products." />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product, idx) => (
                <Reveal
                  key={product.title}
                  delay={0.1 * (idx % 3)}
                  className={clsx(cardClass, "p-8 flex flex-col")}
                >
                  <span className="px-3 py-1 rounded-full bg-black/5 text-xs font-bold text-black/70 w-fit mb-6">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-bold text-black tracking-tight mb-3">
                    {product.title}
                  </h3>
                  <p className="text-base text-black/70 leading-relaxed flex-grow">
                    {product.description}
                  </p>
                  {product.link && (
                    <div className="mt-8">
                      <CardLink href={product.link} label="View product" subject={product.title} />
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Solutions />
        <HiringBanner showCulture />

        <section className="pt-8 pb-24 relative">
          <Reveal className="container mx-auto px-6 md:px-12 flex flex-col sm:flex-row sm:items-center gap-4 text-white/75 font-medium">
            <span>Want to reach me at Vovalyx?</span>
            <a
              href={`mailto:${me.email}`}
              className="inline-flex items-center gap-2 font-semibold text-white hover:opacity-80 transition-opacity"
            >
              <Mail size={18} aria-hidden="true" />
              {me.email}
            </a>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
