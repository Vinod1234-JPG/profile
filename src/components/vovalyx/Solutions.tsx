"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import clsx from "clsx";
import {
  VOVALYX_LINKS,
  solutionCategories,
  solutions,
  type SolutionCategory,
} from "@/data/vovalyx";
import { ExternalButton, Reveal, SectionHeader } from "./primitives";
import { cardClass } from "./styles";

type Filter = "All" | SolutionCategory;

const filters: { name: Filter; count: number }[] = [
  { name: "All", count: solutions.length },
  ...solutionCategories.map((name) => ({
    name,
    count: solutions.filter((s) => s.category === name).length,
  })),
];

export function Solutions() {
  const [active, setActive] = useState<Filter>("All");
  const visible = solutions.filter(
    (s) => active === "All" || s.category === active
  );

  return (
    <section id="solutions" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeader label="05 // Solutions" title="Software" accent="we've built.">
          <strong className="text-white">
            16 Types of business software delivered with Vovalyx.
          </strong>{" "}
          Beyond the products above, the Vovalyx team has designed and shipped
          software across almost every kind of business system — built around how
          each client actually works. Client names stay confidential.
        </SectionHeader>

        <div
          role="group"
          aria-label="Filter solutions by category"
          className="flex flex-wrap gap-3 mb-8"
        >
          {filters.map(({ name, count }) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              onClick={() => setActive(name)}
              className={clsx(
                "px-5 py-2.5 rounded-full border text-sm font-semibold transition-colors",
                active === name
                  ? "bg-white text-black border-white"
                  : "bg-black/30 text-white/75 border-white/20 hover:text-white hover:bg-white/10"
              )}
            >
              {name} ({count})
            </button>
          ))}
        </div>

        <MotionConfig reducedMotion="user">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((solution) => (
                <motion.article
                  key={solution.code}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={clsx(cardClass, "p-6 flex flex-col")}
                >
                  <span className="px-3 py-1.5 rounded-lg bg-orange-100 border border-orange-200 text-xs font-bold tracking-widest text-orange-700 w-fit mb-6">
                    {solution.code}
                  </span>
                  <h3 className="text-lg font-bold text-black tracking-tight mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed mb-6 flex-grow">
                    {solution.description}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {solution.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-black/5 text-xs font-semibold text-black/70"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </MotionConfig>

        <Reveal className="mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p
            className="text-3xl md:text-4xl font-black tracking-tighter text-white"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Need one of these — or something new?
          </p>
          <ExternalButton href={VOVALYX_LINKS.contact}>Start a project</ExternalButton>
        </Reveal>
      </div>
    </section>
  );
}
