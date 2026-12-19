import { motion } from "motion/react";
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export const btnSolid =
  "group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-3.5 label-mono text-primary-foreground transition-colors duration-300 hover:bg-accent";
export const btnGhost =
  "group inline-flex items-center justify-center gap-3 rounded-full border border-foreground/35 px-6 py-3.5 label-mono text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background";

export function Arrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block transition-transform duration-300 group-hover:translate-x-1",
        className,
      )}
    >
      →
    </span>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose words rise out of a mask when scrolled into view. */
export function SplitHeading({
  text,
  as = "h2",
  className,
  wordClassName,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  wordClassName?: string;
}) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: "115%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.07, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Marquee({
  children,
  className,
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div className={cn("flex overflow-hidden select-none", className)}>
      <div
        className="flex shrink-0 animate-marquee items-center whitespace-nowrap hover:[animation-play-state:paused]"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Subtle mouse-driven 3D tilt. Does nothing on touch. */
export function Tilt({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (
      !el ||
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn(
        "transition-transform duration-300 ease-out will-change-transform motion-reduce:transform-none",
        className,
      )}
      style={
        {
          transform: "perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

export function PlaceholderTag({
  children = "Placeholder",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-current/40 px-2.5 py-1 label-mono text-[0.58rem]",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

const PATTERNS = ["bg-grid", "bg-stripes", "bg-halftone", "bg-checker"] as const;

/** Designed stand-in for artwork that has not been supplied yet. */
export function Poster({
  index,
  label = "Poster placeholder",
  title,
  className,
}: {
  index: number;
  label?: string;
  title?: string;
  className?: string;
}) {
  const pattern = PATTERNS[index % PATTERNS.length] ?? "bg-grid";
  const no = String(index + 1).padStart(2, "0");
  return (
    <div
      className={cn(
        "@container relative isolate overflow-hidden bg-card text-card-foreground",
        className,
      )}
    >
      <div aria-hidden className={cn("absolute inset-0 opacity-40", pattern)} />
      <div
        aria-hidden
        className="absolute -right-[18%] -bottom-[22%] aspect-square w-[80%] rounded-full bg-primary opacity-90 blur-[2px] transition-transform duration-700 ease-out-expo group-hover:scale-125"
      />
      <div
        aria-hidden
        className="absolute top-[14%] left-[10%] aspect-square w-[34%] rounded-full border border-current/50 transition-transform duration-700 ease-out-expo group-hover:translate-x-6"
      />
      <span
        aria-hidden
        className="display absolute -bottom-[0.08em] left-3 text-[clamp(5rem,30cqw,11rem)] text-outline opacity-80"
      >
        {no}
      </span>
      <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2 label-mono text-[0.58rem]">
        <span>{label}</span>
        <span className="text-right">{title ?? "ECENTRA 2K27"}</span>
      </div>
      <span
        aria-hidden
        className="absolute right-3 bottom-3 size-3 border-r border-b border-current"
      />
    </div>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden fill="currentColor">
      <path d="M50 0l9 28 26-14-14 26 29 10-29 10 14 26-26-14-9 28-9-28-26 14 14-26L0 50l29-10-14-26 26 14z" />
    </svg>
  );
}
