import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { CONTACT, NAV } from "@/data/fest";
import { Marquee, Star } from "./motion";

import { Instagram, Linkedin, ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  const wordmark = useRef<HTMLDivElement>(null);
  const letters = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const container = wordmark.current;
    const text = letters.current;
    if (!container || !text) return;
    let active = true;
    let lastWidth = 0;
    let frame = 0;
    const fit = () => {
      if (!active || !container.clientWidth) return;
      lastWidth = container.clientWidth;
      const width = text.getBoundingClientRect().width;
      const fontSize = parseFloat(getComputedStyle(text).fontSize);
      if (width > 0 && fontSize > 0) {
        text.style.fontSize = `${Math.floor((container.clientWidth * 0.92 * fontSize) / width)}px`;
      }
    };
    fit();
    const observer = new ResizeObserver(() => {
      if (container.clientWidth === lastWidth) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    });
    observer.observe(container);
    void document.fonts.ready.then(fit);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return (
    <footer className="theme-obsidian grain relative overflow-hidden">
      <Marquee className="border-y border-border py-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 display text-2xl sm:text-4xl">
            Beyond the screen <Star className="size-5 text-primary sm:size-7" />{" "}
            <span className="text-outline">See you there</span>
            <Star className="size-5 text-accent sm:size-7" />
          </span>
        ))}
      </Marquee>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label-mono text-muted-foreground">
            The annual fest of electronics & communication
          </p>
          <p className="mt-4 font-serif text-4xl leading-[1.02] sm:text-5xl">
            Two days of engineering, learning and <em className="text-primary">creativity.</em>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-foreground/35 px-5 py-3 label-mono transition-colors hover:bg-foreground hover:text-background"
          >
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-1"
            >
              ↑
            </span>{" "}
            Back to top
          </button>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label-mono text-muted-foreground">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-lg transition-colors hover:text-primary">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="label-mono text-muted-foreground">Follow</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base transition-colors hover:text-primary"
              >
                <Instagram size={18} aria-hidden /> Instagram <ArrowUpRight size={16} aria-hidden />
              </a>
            </li>
            <li>
              {CONTACT.linkedin ? (
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base hover:text-primary"
                >
                  <Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-base text-muted-foreground">
                  <Linkedin size={18} aria-hidden /> LinkedIn{" "}
                  <span className="sr-only">(coming soon)</span>
                </span>
              )}
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="label-mono text-muted-foreground">Contact</p>
          <ul className="mt-4 space-y-3 text-sm leading-snug text-foreground/85">
            <li>
              <span className="block label-mono text-[0.58rem] text-muted-foreground">Email</span>
              <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-primary">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <span className="block label-mono text-[0.58rem] text-muted-foreground">Phone</span>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <span className="block label-mono text-[0.58rem] text-muted-foreground">Venue</span>
              JNTU-GV, Vizianagaram
            </li>
          </ul>
        </div>
      </div>

      <div
        ref={wordmark}
        aria-hidden
        className="display footer-wordmark px-2 text-center text-outline opacity-40 select-none"
      >
        <span ref={letters} className="inline-block tracking-[-0.055em]">
          ECENTRA
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-2 border-t border-border px-5 py-5 label-mono text-[0.6rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© ECENTRA 2K27 — Demo site with placeholder content</span>
        <span>Dates & registration details to be announced</span>
      </div>
    </footer>
  );
}
