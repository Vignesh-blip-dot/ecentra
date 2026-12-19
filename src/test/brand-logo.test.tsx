import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BrandLogo } from "@/components/site/BrandLogo";

afterEach(() => vi.restoreAllMocks());

describe("Interactive ECENTRA logo", () => {
  it("rotates the artwork within a stable pointer region and resets on exit", () => {
    render(<BrandLogo />);
    const stage = screen.getByRole("img", { name: "Official ECENTRA logo" });
    vi.spyOn(stage, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 200, height: 200 } as DOMRect);
    const face = stage.querySelector<HTMLElement>(".brand-face")!;
    const move = new MouseEvent("pointermove", { bubbles: true, clientX: 190, clientY: 25 });
    Object.defineProperty(move, "pointerType", { value: "mouse" });
    fireEvent(stage, move);
    expect(parseFloat(face.style.getPropertyValue("--logo-ry"))).toBeGreaterThan(20);
    expect(parseFloat(face.style.getPropertyValue("--logo-rx"))).toBeGreaterThan(15);
    fireEvent.pointerOut(stage);
    expect(face.style.getPropertyValue("--logo-ry")).toBe("");
    expect(stage.querySelectorAll(".brand-plane")).toHaveLength(7);
  });

  it("does not rotate when reduced motion is preferred", () => {
    const matchMedia = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation(q => ({ ...matchMedia(q), matches: true }));
    render(<BrandLogo />);
    const stage = screen.getByRole("img", { name: "Official ECENTRA logo" });
    const move = new MouseEvent("pointermove", { bubbles: true, clientX: 190, clientY: 25 });
    Object.defineProperty(move, "pointerType", { value: "mouse" });
    fireEvent(stage, move);
    expect(stage.querySelector<HTMLElement>(".brand-face")!.style.getPropertyValue("--logo-ry")).toBe("");
  });
});
