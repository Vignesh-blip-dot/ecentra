import { useRef, type PointerEvent } from "react";

export const LOGO_URL = "/brand/ecentra-logo.webp";

/** The unmodified official logo, with CSS perspective on a fixed hit area. */
export function BrandLogo({ compact = false }: { compact?: boolean }) {
  const face = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (e.pointerType !== "mouse" && (compact || e.buttons === 0)) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height || !face.current) return;
    const x = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height) * 2 - 1));
    face.current.style.setProperty("--logo-rx", `${-y * 12}deg`);
    face.current.style.setProperty("--logo-ry", `${x * 15}deg`);
  };
  const reset = () => {
    face.current?.style.removeProperty("--logo-rx");
    face.current?.style.removeProperty("--logo-ry");
  };

  return (
    <div
      className={`brand-stage ${compact ? "brand-stage--compact" : "brand-stage--hero"}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={reset}
    >
      <div className="brand-face" ref={face}>
        <div aria-hidden className="brand-depth" />
        <div className="brand-image">
          <img
            src={LOGO_URL}
            alt={compact ? "" : "Official ECENTRA logo"}
            width={1080}
            height={1080}
            draggable={false}
            fetchPriority={compact ? "auto" : "high"}
          />
        </div>
      </div>
    </div>
  );
}
