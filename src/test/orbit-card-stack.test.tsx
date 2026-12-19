import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { OrbitCardStack } from "@/components/site/OrbitCardStack";
import { galleryIndex, galleryPose } from "@/components/site/CircularGallery";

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
    const links = within(screen.getByLabelText("Explore fest categories on desktop")).getAllByRole("link");
    expect(links.map(link => [link.querySelector("h3")?.textContent, link.getAttribute("href")])).toEqual([
      ["Workshops", "/workshops"], ["Technical Events", "/technical"], ["Non-Technical Events", "/playground"], ["Two-Day Schedule", "/schedule"],
    ]);
    expect(mocks.router.preloadRoute.mock.calls.map(([args]) => args.to)).toEqual(["/workshops", "/technical", "/playground", "/schedule"]);
  });
  it("starts as a resting pile and fans the cards with navigation controls", () => {
    desktop();
    render(<OrbitCardStack />);
    const stage = screen.getByLabelText("Explore fest categories on desktop");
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
    const stage = screen.getByLabelText("Explore fest categories on desktop");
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
  it("uses four accessible mobile links in the same order, with seamless loop copies", () => {
    render(<OrbitCardStack />);
    const gallery = screen.getByLabelText("Explore fest categories", { exact: true });
    const links = within(gallery).getAllByRole("link");
    expect(links.map(link => link.getAttribute("href"))).toEqual(["/workshops", "/technical", "/playground", "/schedule"]);
    const slots = gallery.querySelectorAll("[data-gallery-slot]");
    expect(slots).toHaveLength(12);
    expect(gallery.querySelectorAll("[aria-hidden=true][data-gallery-slot]")).toHaveLength(8);
    expect(gallery.querySelectorAll("a[tabindex='-1']")).toHaveLength(8);
    expect(within(gallery).getByRole("button", { name: "Show Workshops" })).toHaveAttribute("aria-current", "true");
  });
  it("wraps indexes in both directions and applies a symmetric arc with bend=3", () => {
    expect(galleryIndex(-1, 4)).toBe(3);
    expect(galleryIndex(4, 4)).toBe(0);
    expect(galleryIndex(9, 4)).toBe(1);
    expect(galleryPose(0, 3)).toEqual({ y: 0, angle: 0, turn: -0, scale: 1 });
    expect(galleryPose(1, 3).y).toBeGreaterThan(0);
    expect(galleryPose(1, 3).y).toBe(galleryPose(-1, 3).y);
    expect(galleryPose(1, 3).angle).toBe(-galleryPose(-1, 3).angle);
    expect(galleryPose(1, 3).scale).toBeLessThan(1);
  });
});
