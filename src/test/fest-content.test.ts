import { describe, expect, it } from "vitest";
import {
  COLLECTIONS,
  CONTACT,
  MAGAZINE,
  NAV,
  SCHEDULE,
  SPONSOR_TIERS,
  TECH_EVENTS,
  WORKSHOPS,
} from "@/data/fest";

describe("ECENTRA 2K27 content readiness", () => {
  it("lists exactly two festival days without inventing a schedule", () => {
    expect(SCHEDULE.map((day) => day.day)).toEqual(["01", "02"]);
    expect(SCHEDULE.every((day) => day.slots.length === 0)).toBe(true);
  });
  it("offers clear category and magazine links", () => {
    expect(NAV.find((item) => item.to === "/playground")?.label).toBe("Non-Technical Events");
    expect(NAV.some((item) => item.to === "/magazine")).toBe(true);
    expect(NAV.find((item) => item.to === "/about")?.label).toBe("About");
    expect(NAV.find((item) => item.to === "/helpdesk")?.label).toBe("Helpdesk");
  });
  it("uses the supplied technical and workshop names", () => {
    expect(TECH_EVENTS.map((e) => e.name)).toEqual([
      "Pixel Pitch",
      "Quiz Quest",
      "Tech Fusion",
      "Logic Lockdown",
    ]);
    expect(WORKSHOPS.map((e) => e.name)).toEqual([
      "VLSI Design and FPGA Implementation",
      "PCB Design",
      "Generative AI",
    ]);
  });
  it("groups non-technical events into two correct collections", () => {
    expect(COLLECTIONS.map((c) => c.title)).toEqual(["Offline Events", "Online Events"]);
    expect(COLLECTIONS[0]?.events.map((e) => e.name)).toEqual([
      "Rubix Cube",
      "Snap Quest",
      "Letter Hunt",
      "Escape the Room",
      "Cinequiz",
      "Cricchamp",
    ]);
    expect(COLLECTIONS[1]?.events.map((e) => e.name)).toEqual([
      "Meme Creation",
      "Free Fire",
      "PUBG",
    ]);
  });
  it("has one replaceable artwork path per event and workshop", () => {
    const all = [...TECH_EVENTS, ...COLLECTIONS.flatMap((c) => c.events), ...WORKSHOPS];
    expect(all).toHaveLength(16);
    expect(new Set(all.map((e) => e.poster)).size).toBe(16);
    expect(all.every((e) => e.poster.startsWith("/posters/"))).toBe(true);
  });
  it("does not claim that workshops or the 2027 magazine have launched", () => {
    expect(WORKSHOPS.every((workshop) => workshop.status === "Opening soon")).toBe(true);
    expect(MAGAZINE.publicationUrl).toBeNull();
    expect(MAGAZINE.previousEditionUrl).toContain("ecentra2k26.in");
  });
  it("preserves the three requested sponsor tiers and confirmed contact details", () => {
    expect(SPONSOR_TIERS.map((tier) => tier.tier)).toEqual([
      "Title Partner & Platinum Associates",
      "Powered By & Gold Associates",
      "Silver Associate Partners",
    ]);
    expect(CONTACT.email).toBe("ecentra2k27@gmail.com");
    expect(CONTACT.instagram).toBe("https://www.instagram.com/ecentra2k26?lqvp=Ym9vanNmZnVmYmNn");
    expect(CONTACT.linkedin).toBeNull();
    expect(CONTACT.phone.replace(/\s/g, "")).toBe("+918523898707");
    expect(SPONSOR_TIERS[2]?.partners).toEqual([
      { name: "Nanna Biryani", logo: "/sponsors/nanna-biryani.webp" },
    ]);
    expect(SPONSOR_TIERS.every((tier) => tier.partners.length <= tier.slots)).toBe(true);
  });
});
