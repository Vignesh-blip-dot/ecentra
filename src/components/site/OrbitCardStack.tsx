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
const restingIndex = 0;
const midpoint = (CATEGORIES.length - 1) / 2;
const wrap = (index: number) => (index + CATEGORIES.length) % CATEGORIES.length;

/** Based on the supplied OrbitCardStack: a resting pile, a rotated fan,
 * and an active lifted card. Touch devices get a native scroll-snap rail. */
export function OrbitCardStack() {
  const router = useRouter();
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

  const close = () => {
    setOpen(false);
    setActive(restingIndex);
    lastPointer.current = null;
  };
  const activate = (index: number) => {
    setOpen(true);
    setActive(wrap(index));
  };

  const scrollCard = (index: number) => {
    const rail = stage.current;
    const card = rail?.querySelector<HTMLElement>(`[data-orbit-index="${index}"]`);
    if (!rail || !card || window.matchMedia(desktopOrbit).matches) return;
    const left = card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2;
    rail.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  const move = (direction: number, focus = false) => {
    const next = wrap(active + direction);
    activate(next);
    scrollCard(next);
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
    <div className="explore-orbit" onBlur={onBlur}>
      <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-5">
        <h2 className="display text-xl sm:text-3xl" id="explore-ecentra">Explore ECENTRA</h2>
        <div className="flex shrink-0 gap-2">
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
        <span className="orbit-swipe-hint">Swipe to explore.</span>
      </p>
      <div
        ref={stage}
        className="orbit-stage"
        data-open={open}
        aria-label="Explore fest categories"
        role="group"
        data-lenis-prevent
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && window.matchMedia(desktopOrbit).matches) setOpen(true);
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          if (window.matchMedia(desktopOrbit).matches && !stage.current?.contains(document.activeElement)) close();
        }}
        onScroll={(event) => {
          if (window.matchMedia(desktopOrbit).matches) return;
          const rail = event.currentTarget;
          const center = rail.scrollLeft + rail.clientWidth / 2;
          let closest = 0;
          let distance = Infinity;
          rail.querySelectorAll<HTMLElement>("[data-orbit-index]").forEach((card, index) => {
            const delta = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
            if (delta < distance) { distance = delta; closest = index; }
          });
          setActive(closest);
        }}
      >
        {CATEGORIES.map(({ title, description, to, icon: Icon, theme }, index) => {
          const orbit = index - midpoint;
          const stack = index - restingIndex;
          const style = {
            "--orbit-slot": orbit,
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
  );
}
