"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, ExternalLink } from "lucide-react";
import Link from "next/link";
import { VOVALYX_LINKS } from "@/data/vovalyx";

const studioLinks = [
  { name: "vovalyx.in", href: VOVALYX_LINKS.site },
  { name: "Start a project", href: VOVALYX_LINKS.contact },
  { name: "Open roles", href: VOVALYX_LINKS.careers },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-transparent relative overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start relative z-10">
          <div>
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Vinod Patel</h3>
            <p className="text-white/70 text-sm font-medium">
              Designer • Developer • Founder
            </p>
            <div className="flex gap-4 mt-8">
              <Link href="https://github.com/vinodpatel" target="_blank" className="text-white/60 hover:text-white transition-colors">
                <ExternalLink size={18} />
              </Link>
              <Link href="https://instagram.com/vinodpatel" target="_blank" className="text-white/60 hover:text-white transition-colors">
                <ExternalLink size={18} />
              </Link>
              <Link href="https://youtube.com/@vinodpatel" target="_blank" className="text-white/60 hover:text-white transition-colors">
                <ExternalLink size={18} />
              </Link>
            </div>
          </div>

          <div className="md:justify-self-center">
            <h3 className="text-sm font-bold text-white mb-4">Studio</h3>
            <ul className="space-y-3">
              {studioLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col md:items-end justify-center md:text-right space-y-6">
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors group w-fit"
            >
              <span>Back to top</span>
              <span className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 border border-white/15 transition-all">
                <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
              </span>
            </button>
            <a href="mailto:vvinod95792@gmail.com" className="text-sm font-semibold text-white/70 hover:text-white transition-colors flex items-center gap-2">
              <Mail size={16} /> vvinod95792@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold tracking-widest uppercase text-white/50 relative z-10">
          <p>© {new Date().getFullYear()} VINOD PATEL. ALL RIGHTS RESERVED.</p>
          <p>BUILT WITH INTENTIONALITY.</p>
        </div>
      </div>
    </footer>
  );
}
