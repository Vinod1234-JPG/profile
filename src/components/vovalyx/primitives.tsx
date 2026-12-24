"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

/** Same fade-up entrance used by the home page sections. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function SectionHeader({
  label,
  title,
  accent,
  children,
}: {
  label: string;
  title: string;
  accent: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <span className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase mb-8 block">
        {label}
      </span>
      <h2
        className="text-5xl md:text-6xl lg:text-[72px] font-black tracking-tighter leading-[1.05] drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        <span className="text-white block">{title}</span>
        <span className="text-white/45 block">{accent}</span>
      </h2>
      {children && (
        <div className="flex gap-6 max-w-2xl mt-10">
          <div className="mt-1.5 shrink-0 flex items-center justify-center w-6 h-6 rounded-full border border-white/30">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          <p className="text-base text-white/75 leading-relaxed font-medium">
            {children}
          </p>
        </div>
      )}
    </Reveal>
  );
}

const buttonStyles = {
  light: "bg-white text-black border-white hover:bg-white/90",
  outline: "bg-black/30 text-white border-white/30 hover:bg-white/10",
  dark: "bg-black text-white border-black hover:bg-black/80",
};

/** Pill button for links that leave the portfolio. */
export function ExternalButton({
  href,
  children,
  variant = "light",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof buttonStyles;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "group/btn inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 font-semibold text-sm tracking-widest uppercase transition-colors duration-300 w-fit",
        buttonStyles[variant]
      )}
    >
      {children}
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="shrink-0 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      />
    </a>
  );
}

/** Inline text link used at the bottom of white cards. */
export function CardLink({
  href,
  label,
  subject,
}: {
  href: string;
  label: string;
  subject: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${subject}`}
      className="inline-flex items-center gap-2 text-sm font-bold text-black hover:opacity-70 transition-opacity group/link w-fit"
    >
      {label}
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  );
}
