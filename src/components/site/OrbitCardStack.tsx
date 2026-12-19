import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Cpu, Gamepad2, Wrench } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";

const CATEGORIES = [
  { title: "Workshops", description: "Explore hands-on learning and practical skills in engineering.", to: "/workshops", icon: Wrench, theme: "theme-cream" },
  { title: "Technical Events", description: "Put electronics, engineering and problem-solving into practice.", to: "/technical", icon: Cpu, theme: "theme-obsidian" },
  { title: "Non-Technical Events", description: "Discover competitions beyond the classroom and connect with fellow students.", to: "/playground", icon: Gamepad2, theme: "theme-voltage" },
  { title: "Two-Day Schedule", description: "Plan your ECENTRA experience. Dates and timings will be announced.", to: "/schedule", icon: CalendarDays, theme: "theme-obsidian" },
] as const;

const desktopOrbit = "(min-width: 900px) and (hover: hover) and (pointer: fine)";
const reducedMotion = "(prefers-reduced-motion: reduce)";
const shortViewport = "(max-height: 420px)";
const restingIndex = 0;
const midpoint = (CATEGORIES.length - 1) / 2;
const wrap = (index: number) => (index + CATEGORIES.length) % CATEGORIES.length;

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => { const x = clamp01(n); return x * x * (3 - 2 * x); };

/** The same scroll position always produces the same pose, in either direction. */
export function scrollDeckExpansion(progress: number) {
  const p = clamp01(progress);
  return p < 0.34 ? smooth(p / 0.34) : p <= 0.68 ? 1 : smooth((1 - p) / 0.32);
}

/** Desktop hover fan; touch devices unfold the same cards using native page scroll. */
export function OrbitCardStack() {
  const router = useRouter();
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lastPointer = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(restingIndex);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const target = stage.current;
    if (!target) return;
    const preload = () => {
      for (const category of CATEGORIES) {
        void router.preloadRoute({ to: category.to }).catch(() => {});
      }
    };
    if (typeof IntersectionObserver === "undefined") {
      preload();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        preload();
        observer.disconnect();
      }
    }, { rootMargin: "180px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [router]);

  useEffect(() => {
    const root = track.current;
    const sticky = scene.current;
    const deck = stage.current;
    if (!root || !sticky || !deck) return;
    const queries = [desktopOrbit, reducedMotion, shortViewport].map(q => window.matchMedia(q));
    let frame = 0;
    let enabled = false;
    let last = -1;

    const measure = () => {
      frame = 0;
      if (!enabled) return;
      const rect = root.getBoundingClientRect();
      const travel = root.offsetHeight - sticky.offsetHeight;
      const offset = parseFloat(getComputedStyle(sticky).top) || 0;
      const value = travel > 0 ? scrollDeckExpansion((offset - rect.top) / travel) : 1;
      // Only transform variables change. No React render or geometry change on scroll.
      if (Math.abs(value - last) > 0.001 || (value !== last && (value === 0 || value === 1))) {
        deck.style.setProperty("--orbit-progress", value.toFixed(4));
        last = value;
      }
    };
    const schedule = () => {
      if (enabled && !frame) frame = requestAnimationFrame(measure);
    };
    const configure = () => {
      enabled = !queries.some(q => q.matches);
      if (enabled) {
        root.dataset["scrollDriven"] = "true";
        last = -1;
        measure();
      } else {
        delete root.dataset["scrollDriven"];
        deck.style.removeProperty("--orbit-progress");
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(root);
    observer?.observe(sticky);
    queries.forEach(q => q.addEventListener("change", configure));
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      queries.forEach(q => q.removeEventListener("change", configure));
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset["scrollDriven"];
      deck.style.removeProperty("--orbit-progress");
    };
  }, []);

  const close = () => {
    setOpen(false);
    setActive(restingIndex);
    lastPointer.current = null;
  };
  const activate = (index: number) => {
    setOpen(true);
    setActive(wrap(index));
  };

  const move = (direction: number, focus = false) => {
    const next = wrap(active + direction);
    activate(next);
    if (focus) stage.current?.querySelector<HTMLAnchorElement>(`[data-orbit-index="${next}"]`)?.focus({ preventScroll: true });
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !window.matchMedia(desktopOrbit).matches) return;
    const point = { x: event.clientX, y: event.clientY };
    // A moving card can trigger pointer enter/leave without the mouse moving.
    // Only actual pointer movement changes the active card, avoiding jitter.
    if (lastPointer.current?.x === point.x && lastPointer.current?.y === point.y) return;
    lastPointer.current = point;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-orbit-index]");
    if (card) activate(Number(card.dataset["orbitIndex"]));
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget) && window.matchMedia(desktopOrbit).matches) close();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      move(event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1, true);
    }
    if (event.key === "Escape") {
      event.currentTarget.blur();
      close();
    }
  };

  return (
    <div ref={track} className="explore-orbit orbit-scroll-track" onBlur={onBlur}>
      <div ref={scene} className="orbit-scene">
      <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
        <h2 className="display text-xl sm:text-3xl" id="explore-ecentra">Explore ECENTRA</h2>
        <div className="orbit-controls flex shrink-0 gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous fest category" className="grid size-11 place-items-center rounded-full border border-current hover:bg-foreground hover:text-background">
            <ArrowLeft size={20} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next fest category" className="grid size-11 place-items-center rounded-full border border-current hover:bg-foreground hover:text-background">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <p className="orbit-hint mt-4 text-sm text-muted-foreground">
        <span className="orbit-hover-hint">Hover over the deck to explore.</span>
        <span className="orbit-scroll-hint">Scroll to unfold the deck. Tap any card to explore.</span>
      </p>
      <div
        ref={stage}
        className="orbit-stage"
        data-open={open}
        aria-label="Explore fest categories"
        role="group"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && window.matchMedia(desktopOrbit).matches) setOpen(true);
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          if (window.matchMedia(desktopOrbit).matches && !stage.current?.contains(document.activeElement)) close();
        }}

      >
        {CATEGORIES.map(({ title, description, to, icon: Icon, theme }, index) => {
          const orbit = index - midpoint;
          const stack = index - restingIndex;
          const style = {
            "--orbit-slot": orbit,
            "--mobile-col": index % 2 === 0 ? -1 : 1,
            "--mobile-row": index < 2 ? -1 : 1,
            "--orbit-y": `${Math.abs(orbit) * 30 + Math.max(0, Math.abs(orbit) - 1) * 10}px`,
            "--orbit-lift": index === active ? "34px" : "0px",
            "--orbit-rotation": `${orbit * 8.5}deg`,
            "--stack-x": `${stack * 10}px`,
            "--stack-y": `${Math.abs(stack) * 5}px`,
            "--stack-rotation": `${stack * 2.8}deg`,
            zIndex: index === active ? 80 : 50 - Math.abs(index - active),
          } as CSSProperties;
          return (
            <Link
              key={to}
              to={to}
              preload="intent"
              resetScroll
              className={theme + " orbit-card"}
              data-orbit-index={index}
              data-active={index === active}
              style={style}
              onFocus={() => activate(index)}
              onKeyDown={onKeyDown}
            >
              <div className="orbit-portrait" aria-hidden>
                <div className="orbit-portrait-grid bg-grid" />
                <Icon className="orbit-icon" strokeWidth={1.25} size={84} />
                <span className="orbit-arrow"><ArrowUpRight size={20} strokeWidth={1.6} /></span>
              </div>
              <div className="orbit-copy">
                <h3 className="display orbit-title">{title}</h3>
                <p className="orbit-description">{description}</p>
              </div>
            </Link>
          );
        })}
      </div>
      </div>
    </div>
  );
}
