import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

export const desktopOrbit = "(min-width: 900px) and (hover: hover) and (pointer: fine)";
const reducedMotion = "(prefers-reduced-motion: reduce)";

export type CircularGalleryItem = {
  title: string;
  description: string;
  to: "/workshops" | "/technical" | "/playground" | "/schedule";
  icon: LucideIcon;
  theme: string;
};

export function galleryIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function galleryPose(distance: number, bend: number) {
  const d = Math.max(-2, Math.min(2, distance));
  return {
    y: bend * 9 * d * d,
    angle: bend * 4.6 * d,
    turn: -bend * 3.6 * d,
    scale: 1 - Math.min(Math.abs(d) * .105, .21),
  };
}

/** A circular, continuously wrapping gallery with native touch momentum.
 * The original 4 accessible links are flanked by identical visual copies.
 * On scroll settle we silently return to the central cycle. */
export default function CircularGallery({
  items, bend = 3, borderRadius = .05, scrollEase = .05, textColor = "#ffffff",
}: {
  items: readonly CircularGalleryItem[];
  bend?: number;
  borderRadius?: number;
  scrollEase?: number;
  textColor?: string;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const geometry = useRef({ origin: 0, stride: 0 });
  const activeRef = useRef(0);
  const dragging = useRef<{ startX: number; startScroll: number; id: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const snap = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const length = items.length;
  const cards = [...items, ...items, ...items];

  useEffect(() => {
    const el = rail.current;
    if (!el || !length) return;
    const media = window.matchMedia(desktopOrbit);
    const reduce = window.matchMedia(reducedMotion);
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visual = length;
    let target = length;
    let enabled = false;
    let elements: HTMLElement[] = [];

    const paint = () => {
      frame = 0;
      if (!enabled) return;
      const ease = 1 - Math.pow(1 - Math.max(.01, Math.min(1, scrollEase)), 4);
      visual = reduce.matches ? target : visual + (target - visual) * ease;
      if (Math.abs(target - visual) < .002) visual = target;
      elements.forEach((slot, index) => {
        const d = index - visual;
        const pose = galleryPose(d, reduce.matches ? 0 : bend);
        slot.style.setProperty("--gallery-y", `${pose.y}px`);
        slot.style.setProperty("--gallery-rotation", `${pose.angle}deg`);
        slot.style.setProperty("--gallery-turn", `${pose.turn}deg`);
        slot.style.setProperty("--gallery-scale", String(reduce.matches ? 1 : pose.scale));
        slot.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      });
      if (visual !== target) frame = requestAnimationFrame(paint);
    };
    const schedulePaint = () => { if (!frame && enabled) frame = requestAnimationFrame(paint); };
    const position = () => geometry.current.stride ? (el.scrollLeft - geometry.current.origin) / geometry.current.stride : length;
    const updateActive = () => {
      const next = galleryIndex(Math.round(position()), length);
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };
    const go = (index: number, animate = true) => {
      const { origin, stride } = geometry.current;
      if (!enabled || !stride) return;
      el.scrollTo({ left: origin + index * stride, behavior: animate && !reduce.matches ? "smooth" : "instant" });
      if (!animate) {
        target = visual = index;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        paint();
        updateActive();
      }
    };
    snap.current = (index) => go(index);

    const settle = () => {
      if (!enabled || dragging.current?.moved) return;
      if (timer !== undefined) clearTimeout(timer);
      const index = Math.round(position());
      if (index < length || index >= length * 2) {
        // Identical content in the middle cycle makes this jump visually invisible.
        go(length + galleryIndex(index, length), false);
      }
    };

    const onScroll = () => {
      if (!enabled) return;
      target = position();
      updateActive();
      schedulePaint();
      if (timer !== undefined) clearTimeout(timer);
      timer = setTimeout(settle, 190);
    };

    const measure = () => {
      enabled = !media.matches && el.clientWidth > 0;
      if (!enabled) { if (frame) cancelAnimationFrame(frame); frame = 0; return; }
      elements = [...el.querySelectorAll<HTMLElement>("[data-gallery-slot]")];
      if (elements.length < 2) return;
      const first = elements[0]!, second = elements[1]!;
      geometry.current = { origin: first.offsetLeft + first.offsetWidth / 2 - el.clientWidth / 2, stride: second.offsetLeft - first.offsetLeft };
      go(length + activeRef.current, false);
    };
    measure();
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resize?.observe(el);
    window.addEventListener("resize", measure);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", settle);
    media.addEventListener("change", measure);
    reduce.addEventListener("change", measure);
    return () => {
      enabled = false;
      resize?.disconnect();
      window.removeEventListener("resize", measure);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", settle);
      media.removeEventListener("change", measure);
      reduce.removeEventListener("change", measure);
      if (frame) cancelAnimationFrame(frame);
      if (timer !== undefined) clearTimeout(timer);
      snap.current = () => {};
    };
  }, [length, bend, scrollEase]);

  const currentSlot = () => {
    const el = rail.current, { origin, stride } = geometry.current;
    return el && stride ? Math.round((el.scrollLeft - origin) / stride) : length + activeRef.current;
  };
  const move = (direction: number) => snap.current(currentSlot() + direction);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    }
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      snap.current(length + (e.key === "Home" ? 0 : length - 1));
    }
  };

  // Native touch scrolling retains vertical page scroll. Mouse dragging is a
  // small optional enhancement for narrow desktop browser windows.
  const pointerDown = (e: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    dragging.current = { startX: e.clientX, startScroll: e.currentTarget.scrollLeft, id: e.pointerId, moved: false };
  };
  const pointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragging.current;
    if (!drag || drag.id !== e.pointerId) return;
    if (!e.buttons) { dragging.current = null; return; }
    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      suppressClick.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      e.currentTarget.dataset["dragging"] = "true";
    }
    e.currentTarget.scrollLeft = drag.startScroll - dx;
  };
  const pointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragging.current;
    if (!drag || drag.id !== e.pointerId) return;
    dragging.current = null;
    if (drag.moved) {
      delete e.currentTarget.dataset["dragging"];
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      snap.current(currentSlot());
    }
  };

  return (
    <div className="mobile-circular-gallery" role="group" aria-label="Explore fest categories">
      <p className="mt-4 text-sm text-muted-foreground">Swipe to explore. Tap any card to open.</p>
      <div
        ref={rail}
        className="circular-gallery-rail"
        data-gallery-active={active}
        role="group"
        aria-label="Circular gallery"
        tabIndex={0}
        style={{ "--gallery-radius": `${borderRadius * 100}%`, "--gallery-text": textColor } as CSSProperties}
        onKeyDown={onKeyDown}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onDragStart={e => e.preventDefault()}
        onClickCapture={e => { if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); suppressClick.current = false; } }}
      >
        {cards.map(({ title, description, to, icon: Icon, theme }, index) => {
          const original = index >= length && index < length * 2;
          return (
            <div className="circular-gallery-slot" key={index} data-gallery-slot={index} aria-hidden={!original || undefined}>
              <Link
                to={to}
                preload="intent"
                resetScroll
                tabIndex={original ? 0 : -1}
                className={theme + " circular-gallery-card"}
                onFocus={e => { if (e.currentTarget.matches(":focus-visible")) snap.current(index); }}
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
            </div>
          );
        })}
      </div>
      <div className="circular-gallery-controls">
        <button type="button" aria-label="Previous gallery card" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
        <div className="circular-gallery-dots" aria-label={`Card ${active + 1} of ${length}`}>
          {items.map((item, index) => (
            <button type="button" key={item.to} aria-label={`Show ${item.title}`} aria-current={active === index ? "true" : undefined}
              onClick={() => snap.current(length + index)} />
          ))}
        </div>
        <button type="button" aria-label="Next gallery card" onClick={() => move(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}
