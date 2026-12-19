import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { OrbitCardStack } from "@/components/site/OrbitCardStack";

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
  it("centers the next card in the mobile swipe rail", () => {
    render(<OrbitCardStack />);
    const stage = screen.getByLabelText("Explore fest categories");
    const cards = within(stage).getAllByRole("link");
    Object.defineProperty(stage, "clientWidth", { value: 350 });
    Object.defineProperties(cards[1]!, { offsetLeft: { value: 321 }, offsetWidth: { value: 275 } });
    stage.scrollTo = vi.fn();
    fireEvent.click(screen.getByRole("button", { name: "Next fest category" }));
    expect(stage.scrollTo).toHaveBeenCalledWith({ left: 283.5, behavior: "smooth" });
    expect(cards[1]!).toHaveAttribute("data-active", "true");
  });
});
