import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollEffects } from "@/components/ui/ScrollEffects";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Vovalyx } from "@/components/sections/Vovalyx";
import { HiringBanner } from "@/components/vovalyx/HiringBanner";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <div className="spark s1" aria-hidden="true" />
      <div className="spark s2" aria-hidden="true" />
      <div className="spark s3" aria-hidden="true" />
      <CustomCursor />
      <ScrollEffects />
      <Navbar />
      <main className="flex flex-col flex-grow">
        {/* Each wrapper div gets scroll-snap alignment */}
        <div className="snap-section">
          <Hero />
        </div>
        <div className="snap-section">
          <About />
        </div>
        <div className="snap-section">
          <Skills />
        </div>

        <div className="snap-section">
          <Projects />
        </div>
        <div className="snap-section">
          <Vovalyx />
        </div>
        <HiringBanner />
        <div className="snap-section">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
