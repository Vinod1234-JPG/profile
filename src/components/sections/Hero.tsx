"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Monitor, Box, Code2, PenTool } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-center pt-28 md:pt-36 pb-12 overflow-hidden bg-transparent"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8 text-left lg:pr-8"
          >
            {/* Greeting */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold tracking-[0.2em] text-white/70 uppercase">
                HELLO, I'M
              </span>
              <div className="w-12 h-[2px] bg-white/60" />
            </div>

            {/* Main Headline - Serif */}
            <h1 className="text-6xl sm:text-7xl md:text-[88px] font-black tracking-tighter text-white leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]" style={{ fontFamily: "var(--font-playfair)" }}>
              Hi, I'm <br className="hidden md:block" />
              Vinod Patel —<br />
              <span className="text-white/85">I build digital products<br />that make an impact.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed font-normal pt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              I’m a passionate UI/UX designer and front-end developer who loves turning ideas into meaningful digital experiences. I focus on clean design, smooth interactions and products that solve real problems.
            </p>

            {/* Buttons matching Fig 2 */}
            <div className="flex flex-wrap items-center gap-6 pt-6">
              <Link
                href="#projects"
                className="flex items-center gap-4 group"
              >
                <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <ArrowDownRight size={24} className="text-white" />
                </div>
                <span className="text-sm font-semibold tracking-widest text-white/75 uppercase group-hover:text-white transition-colors">
                  View My Work
                </span>
              </Link>
              
              <Link
                href="#contact"
                className="px-8 py-4 rounded-full border-2 border-white/30 bg-black/30 backdrop-blur-sm hover:bg-white/10 text-white font-semibold text-sm tracking-widest uppercase transition-all duration-300"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Hero Portrait + Floating Badges */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center items-center mt-12 lg:mt-0"
          >
            <div className="relative w-full max-w-[520px] aspect-[16/9] flex items-center justify-center my-6">
              
              {/* Portrait Frame */}
              <div className="relative z-10 w-full h-full rounded-[28px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.45)] border border-white/15 bg-black/20 backdrop-blur-sm">
                <Image 
                  src="/hero-portrait.jpg"
                  alt="Vinod Patel - Chief Product Officer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating Badge 1 (Top Left) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-5 -left-2 md:-left-6 z-20 pointer-events-auto"
              >
                <div className="bg-white/85 backdrop-blur-md px-4 py-2.5 rounded-full border border-black/10 flex items-center gap-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                  <Monitor size={16} className="text-black" />
                  <span className="text-sm font-bold text-black/80">UI/UX Design</span>
                </div>
              </motion.div>

              {/* Floating Badge 2 (Top Right) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -top-5 -right-2 md:-right-6 z-20 pointer-events-auto"
              >
                <div className="bg-white/85 backdrop-blur-md px-4 py-2.5 rounded-full border border-black/10 flex items-center gap-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                  <Box size={16} className="text-black" />
                  <span className="text-sm font-bold text-black/80">Product Strategy</span>
                </div>
              </motion.div>

              {/* Floating Badge 3 (Bottom Left) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute -bottom-5 -left-2 md:-left-6 z-20 pointer-events-auto"
              >
                <div className="bg-white/85 backdrop-blur-md px-4 py-2.5 rounded-full border border-black/10 flex items-center gap-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                  <Code2 size={16} className="text-black" />
                  <span className="text-sm font-bold text-black/80">Web Development</span>
                </div>
              </motion.div>

              {/* Floating Badge 4 (Bottom Right) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-5 -right-2 md:-right-6 z-20 pointer-events-auto"
              >
                <div className="bg-white/85 backdrop-blur-md px-4 py-2.5 rounded-full border border-black/10 flex items-center gap-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                  <PenTool size={16} className="text-black" />
                  <span className="text-sm font-bold text-black/80">Brand Design</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
