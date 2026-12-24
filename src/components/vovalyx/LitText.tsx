"use client";

import { useEffect, useRef } from "react";

/** Words light up as you scroll, like the About text on the home page. */
export function LitText({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [...el.children] as HTMLElement[];
    const update = () => {
      const progress = (innerHeight * 0.92 - el.getBoundingClientRect().top) / (innerHeight * 0.5);
      words.forEach((word, i) => {
        word.style.opacity = i < progress * words.length ? "1" : "0.28";
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <p ref={ref} className="lead">
      {children.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  );
}
