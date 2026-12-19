import { useRouterState } from "@tanstack/react-router";
import { useLayoutEffect, useRef, type ReactNode } from "react";

/** Original cinematic curtain, but only after the destination route commits. */
export function PageTransition({ children }: { children: ReactNode }) {
  const routeId = useRouterState({ select: (s) => s.matches.at(-1)?.routeId });
  const previous = useRef(routeId);
  const main = useRef<HTMLElement>(null);
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const previousRoute = previous.current;
    previous.current = routeId;
    if (!previousRoute || previousRoute === routeId || !routeId) return;
    const node = main.current;
    const overlay = curtain.current;
    if (!node || !overlay || typeof node.animate !== "function" || typeof overlay.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Keep the Outlet mounted while the URL is pending. Once it commits,
    // cover the new page and play the original wipe and content fade.
    overlay.style.visibility = "visible";
    const wipe = overlay.animate(
      [{ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)" }],
      { duration: 800, delay: 50, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "both" },
    );
    const fade = node.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 700, delay: 250, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" },
    );
    wipe.onfinish = () => {
      overlay.style.visibility = "hidden";
      wipe.cancel();
    };
    return () => {
      wipe.onfinish = null;
      overlay.style.visibility = "hidden";
      wipe.cancel();
      fade.cancel();
    };
  }, [routeId]);

  const label = routeId === "/" ? "home" : routeId === "/playground" ? "non-technical" : routeId?.slice(1) ?? "";

  return (
    <>
      <div
        ref={curtain}
        data-page-curtain
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] flex items-end bg-voltage p-6 text-obsidian"
        style={{ visibility: "hidden", clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <span className="display text-[clamp(2rem,9.5vw,9rem)]">{label}</span>
      </div>
      <main ref={main}>{children}</main>
    </>
  );
}
