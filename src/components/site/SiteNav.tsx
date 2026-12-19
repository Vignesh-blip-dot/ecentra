import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV } from "@/data/fest";
import { BrandLogo } from "./BrandLogo";

const MAIN_NAV = [
  ...NAV.slice(0, 2),
  NAV[4],
  ...NAV.slice(2, 4),
  ...NAV.slice(5),
];

export function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <BrandLogo compact />
      <span className="display text-[0.78rem] tracking-[-0.02em]">
        ECENTRA<span className="text-primary">/</span>27
      </span>
    </span>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5">
        <nav
          aria-label="Main"
          className="theme-obsidian pointer-events-auto flex w-full max-w-7xl items-center justify-between gap-2 xl:gap-4 rounded-full border border-border bg-background/95 py-2 pr-2 pl-4 backdrop-blur-sm"
        >
          <Link to="/" aria-label="ECENTRA 2K27 home" className="shrink-0">
            <Wordmark />
          </Link>
          <ul className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
            {MAIN_NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  className="relative block whitespace-nowrap rounded-full px-[0.35rem] py-2 label-mono text-[0.62rem] tracking-[0.055em] xl:px-2 xl:text-[0.65rem] xl:tracking-[0.09em] text-foreground/65 transition-colors hover:text-foreground data-[status=active]:text-primary"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 label-mono text-[0.62rem] text-background transition-colors hover:bg-primary lg:hidden"
          >
            <span aria-hidden className="relative block h-2 w-4">
              <span
                className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`}
              />
              <span
                className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </span>
            {open ? "Close" : "Menu"}
          </button>
          <Link
            to="/schedule"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 label-mono text-[0.62rem] text-primary-foreground transition-colors hover:bg-accent xl:block"
          >
            Schedule →
          </Link>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="theme-obsidian grain fixed inset-0 z-40 flex flex-col overflow-y-auto px-5 pt-24 pb-8 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2.6rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3.5rem) 2.6rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2.6rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-primary opacity-30 blur-3xl"
            />
            <p className="label-mono text-muted-foreground">Explore ECENTRA</p>
            <ul className="mt-5 flex-1">
              {MAIN_NAV.map((n, i) => (
                <motion.li
                  key={n.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.045, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-border"
                >
                  <Link
                    to={n.to}
                    activeOptions={{ exact: n.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between gap-4 py-3 data-[status=active]:text-primary"
                  >
                    <span className="display text-[clamp(1.45rem,6vw,2.8rem)]">{n.label}</span>
                    <span aria-hidden className="label-mono text-muted-foreground">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex items-end justify-between gap-4">
              <p className="font-serif text-2xl leading-none italic">Beyond the screen.</p>
              <Link
                to="/magazine"
                onClick={() => setOpen(false)}
                className="label-mono text-accent underline underline-offset-4"
              >
                Magazine →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
