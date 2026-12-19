import { useId, useRef, type CSSProperties, type PointerEvent } from "react";

export const LOGO_URL = "/brand/ecentra-logo.webp";

// Keep the official artwork unchanged. A colour-key filter removes its near-black
// backdrop, and copies of the exact silhouette form a shallow 3D extrusion.
const KEY = "4 4 4 0 -0.58";
const FRONT_MATRIX = `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${KEY}`;
const SIDE_MATRIX = `0.32 0 0 0 0  0 0.32 0 0 0  0 0 0.32 0 0  ${KEY}`;
const DEPTHS = [-15, -12, -9, -6, -3, 0];

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  const face = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const front = `logo-front-${id}`;
  const side = `logo-side-${id}`;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (e.pointerType !== "mouse" && (compact || e.buttons === 0)) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height || !face.current) return;
    const x = Math.max(-1, Math.min(1, ((e.clientX - box.left) / box.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((e.clientY - box.top) / box.height) * 2 - 1));
    face.current.style.setProperty("--logo-rx", `${-y * (compact ? 10 : 27)}deg`);
    face.current.style.setProperty("--logo-ry", `${x * (compact ? 12 : 32)}deg`);
  };
  const reset = () => {
    face.current?.style.removeProperty("--logo-rx");
    face.current?.style.removeProperty("--logo-ry");
  };

  const plane = (z: number, isFront = false) => (
    <svg
      key={z}
      aria-hidden="true"
      className={`brand-plane${isFront ? " brand-plane--front" : ""}`}
      viewBox="185 112 700 700"
      style={{ "--logo-z": `${z}px` } as CSSProperties}
    >
      <image href={LOGO_URL} width="1080" height="1080" filter={`url(#${isFront ? front : side})`} />
    </svg>
  );

  return (
    <div
      className={`brand-stage ${compact ? "brand-stage--compact" : "brand-stage--hero"}`}
      role={compact ? undefined : "img"}
      aria-label={compact ? undefined : "Official ECENTRA logo"}
      aria-hidden={compact || undefined}
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={reset}
    >
      <svg aria-hidden="true" className="brand-filter-definitions" width="0" height="0">
        <defs>
          <filter id={front} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={FRONT_MATRIX} /></filter>
          <filter id={side} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={SIDE_MATRIX} /></filter>
        </defs>
      </svg>
      <div className="brand-face" ref={face}>
        {!compact && DEPTHS.map(z => plane(z))}
        {plane(compact ? 0 : 3, true)}
      </div>
    </div>
  );
}
