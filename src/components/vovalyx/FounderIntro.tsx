import { VOVALYX_LINKS } from "@/data/vovalyx";

/** Shared by the home page section and the /vovalyx page. */
export function FounderIntro() {
  return (
    <>
      I&apos;m one of{" "}
      <a
        href={VOVALYX_LINKS.site}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white transition-colors"
      >
        six co-founders of Vovalyx
      </a>{" "}
      — an independent technology studio from Mysuru building custom software,
      products and systems around the way institutions and businesses actually
      work. Everyone on the founding team codes. Our platforms run in production
      every day.
    </>
  );
}
