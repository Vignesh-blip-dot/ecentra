import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PageTransition } from "@/components/site/Chrome";

const state = vi.hoisted(() => ({
  location: { pathname: "/" },
  matches: [{ routeId: "/" }],
}));
vi.mock("@tanstack/react-router", () => ({
  useRouterState: ({ select }: { select: (value: typeof state) => unknown }) => select(state),
}));

afterEach(() => {
  state.location.pathname = "/";
  state.matches = [{ routeId: "/" }];
  vi.restoreAllMocks();
});

describe("page transition", () => {
  it("does not remount or animate the old page when only the pending URL changes", () => {
    const { container, rerender } = render(<PageTransition><div>Explore ECENTRA</div></PageTransition>);
    const main = container.querySelector("main")!;
    const oldContent = main.firstElementChild;
    const animate = vi.fn(() => ({ cancel: vi.fn() }));
    const curtain = container.querySelector<HTMLElement>("[data-page-curtain]")!;
    const animation = { cancel: vi.fn(), onfinish: null as (() => void) | null };
    const wipe = vi.fn(() => animation);
    Object.defineProperty(main, "animate", { value: animate });
    Object.defineProperty(curtain, "animate", { value: wipe });
    state.location.pathname = "/workshops";
    rerender(<PageTransition><div>Explore ECENTRA</div></PageTransition>);
    expect(container.querySelector("main")).toBe(main);
    expect(main.firstElementChild).toBe(oldContent);
    expect(animate).not.toHaveBeenCalled();
    expect(wipe).not.toHaveBeenCalled();
    expect(curtain.style.visibility).toBe("hidden");
    state.matches = [{ routeId: "/workshops" }];
    rerender(<PageTransition><section>Workshops</section></PageTransition>);
    expect(container.querySelector("main")).toBe(main);
    expect(main.textContent).toBe("Workshops");
    expect(animate).toHaveBeenCalledTimes(1);
    expect(animate).toHaveBeenCalledWith([{ opacity: 0 }, { opacity: 1 }], {
      duration: 700, delay: 250, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards",
    });
    expect(wipe).toHaveBeenCalledWith(
      [{ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)" }],
      { duration: 800, delay: 50, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "both" },
    );
    expect(curtain.textContent).toBe("workshops");
    expect(curtain.style.visibility).toBe("visible");
    animation.onfinish?.();
    expect(curtain.style.visibility).toBe("hidden");
  });
});
