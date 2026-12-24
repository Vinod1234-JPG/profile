"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { solutionCategories, solutions, type SolutionCategory } from "@/data/vovalyx";

type Filter = "All" | SolutionCategory;

const inCategory = (filter: Filter) =>
  solutions.filter((s) => filter === "All" || s.category === filter);

const filters: Filter[] = ["All", ...solutionCategories];

export function Solutions() {
  const [active, setActive] = useState<Filter>("All");

  return (
    <>
      <div role="group" aria-label="Filter solutions by category" className="filters">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            className="btn"
            aria-pressed={active === name}
            onClick={() => setActive(name)}
          >
            {name} ({inCategory(name).length})
          </button>
        ))}
      </div>
      <MotionConfig reducedMotion="user">
        <div className="cards sol">
          {inCategory(active).map((solution) => (
            <motion.article
              key={solution.code}
              layout
              initial={{ opacity: 0.4, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="card"
            >
              <span className="code">{solution.code}</span>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
              <ul>
                {solution.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </MotionConfig>
    </>
  );
}
