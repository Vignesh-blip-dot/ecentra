import { useRouterState } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Curtain wipe plus content rise whenever the page changes. */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const initialPath = useRef(pathname);
  const [navigated, setNavigated] = useState(false);
  useEffect(() => {
    if (pathname !== initialPath.current) setNavigated(true);
  }, [pathname]);
  const animate = navigated || pathname !== initialPath.current;

  return (
    <>
      {animate && (
        <motion.div
          key={`curtain-${pathname}`}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[60] flex items-end bg-voltage p-6 text-obsidian"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        >
          <span className="display text-[clamp(2rem,9.5vw,9rem)]">
            {pathname === "/"
              ? "home"
              : pathname === "/playground"
                ? "non-technical"
                : pathname.slice(1)}
          </span>
        </motion.div>
      )}
      <motion.main
        key={pathname}
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: animate ? 0.25 : 0 }}
      >
        {children}
      </motion.main>
    </>
  );
}
