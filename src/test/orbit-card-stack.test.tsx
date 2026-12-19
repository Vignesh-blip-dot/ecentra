import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { OrbitCardStack, scrollDeckExpansion } from "@/components/site/OrbitCardStack";

const mocks = vi.hoisted(() => ({
  router: { preloadRoute: vi.fn().mockResolvedValue(undefined) },
}));
vi.mock("@tanstack/react-router", () => ({
  useRouter: () => mocks.router,
  Link: ({ to, children, preload: _preload, resetScroll: _resetScroll, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; children: ReactNode; preload?: string; resetScroll?: boolean }) => (
    <a href={to} {...props}>{children}</a>
  ),
}));
afterEach(() => { vi.restoreAllMocks(); mocks.router.preloadRoute.mockClear(); });

const desktop = () => {
  const original = window.matchMedia;
  vi.spyOn(window, "matchMedia").mockImplementation(query => ({ ...original(query), matches: query.includes("min-width") }));
};

describe("Explore ECENTRA orbit cards", () => {
  it("keeps the four destinations in order and preloads them", () => {
    render(<OrbitCardStack />);
    const links = within(screen.getByLabelText("Explore fest categories")).getAllByRole("link");
    expect(links.map(link => [link.querySelector("h3")?.textContent, link.getAttribute("href")])).toEqual([
      ["Workshops", "/workshops"], ["Technical Events", "/technical"], ["Non-Technical Events", "/playground"], ["Two-Day Schedule", "/schedule"],
    ]);
    expect(mocks.router.preloadRoute.mock.calls.map(([args]) => args.to)).toEqual(["/workshops", "/technical", "/playground", "/schedule"]);
  });
  it("starts as a resting pile and fans the cards with navigation controls", () => {
    desktop();
    render(<OrbitCardStack />);
    const stage = screen.getByLabelText("Explore fest categories");
    const cards = within(stage).getAllByRole("link");
    expect(stage).toHaveAttribute("data-open", "false");
    expect(cards[0]!).toHaveAttribute("data-active", "true");
    fireEvent.click(screen.getByRole("button", { name: "Next fest category" }));
    expect(stage).toHaveAttribute("data-open", "true");
    expect(cards[1]!).toHaveAttribute("data-active", "true");
    expect(cards[1]!.style.getPropertyValue("--orbit-lift")).toBe("34px");
    fireEvent.click(screen.getByRole("button", { name: "Previous fest category" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous fest category" }));
    expect(cards[3]!).toHaveAttribute("data-active", "true");
  });
  it("fans on keyboard focus and supports arrows, Escape and direct native links", () => {
    desktop();
    render(<OrbitCardStack />);
    const stage = screen.getByLabelText("Explore fest categories");
    const cards = within(stage).getAllByRole("link");
    fireEvent.focus(cards[2]!);
    expect(stage).toHaveAttribute("data-open", "true");
    expect(cards[2]!).toHaveAttribute("data-active", "true");
    fireEvent.keyDown(cards[2]!, { key: "ArrowRight" });
    expect(cards[3]!).toHaveFocus();
    expect(cards[3]!).toHaveAttribute("data-active", "true");
    fireEvent.keyDown(cards[3]!, { key: "Escape" });
    expect(stage).toHaveAttribute("data-open", "false");
    expect(cards[0]!).toHaveAttribute("data-active", "true");
    expect(cards[3]!).toHaveAttribute("href", "/schedule");
  });
  it("unfolds as scroll advances, holds fully open, and folds as scroll passes", () => {
    [0, .17, .34, .5, .68, .84, 1].forEach((position, index) => {
      expect(scrollDeckExpansion(position)).toBeCloseTo([0, .5, 1, 1, 1, .5, 0][index]!);
    });
    expect(scrollDeckExpansion(-1)).toBe(0);
    expect(scrollDeckExpansion(2)).toBe(0);
    expect(scrollDeckExpansion(.1)).toBeLessThan(scrollDeckExpansion(.2));
    expect(scrollDeckExpansion(.8)).toBeGreaterThan(scrollDeckExpansion(.9));
  });
  it("uses a scroll-driven track for touch without trapping horizontal scrolling", () => {
    render(<OrbitCardStack />);
    const stage = screen.getByLabelText("Explore fest categories");
    expect(stage.closest(".orbit-scroll-track")).toHaveAttribute("data-scroll-driven", "true");
    expect(stage).not.toHaveAttribute("data-lenis-prevent");
    expect(stage.querySelectorAll("a")).toHaveLength(4);
  });
  it("keeps a nonanimated grid when reduced motion is requested", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation(query => ({ ...original(query), matches: query.includes("reduced-motion") }));
    render(<OrbitCardStack />);
    expect(screen.getByLabelText("Explore fest categories").closest(".orbit-scroll-track")).not.toHaveAttribute("data-scroll-driven");
  });
});
