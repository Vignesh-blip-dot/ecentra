import { createFileRoute } from "@tanstack/react-router";
import { Arrow, btnSolid } from "@/components/site/motion";
import { CONTACT, SPONSOR_TIERS, type Sponsor } from "@/data/fest";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — ECENTRA 2K27" },
      {
        name: "description",
        content:
          "Meet the partners supporting ECENTRA 2K27 and discover sponsorship opportunities.",
      },
      { property: "og:title", content: "Sponsors — ECENTRA 2K27" },
      {
        property: "og:description",
        content: "Meet the partners behind ECENTRA 2K27.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sponsors,
});

function LogoSlot({ partner, large = false }: { partner?: Sponsor | undefined; large?: boolean }) {
  return (
    <div className="group relative p-px">
      <div
        aria-hidden
        className="absolute inset-0 bg-border transition-opacity duration-300 group-hover:opacity-0"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-metal opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        className={`relative flex flex-col items-center justify-center gap-3 bg-background p-4 text-center ${large ? "min-h-36 sm:min-h-44" : "min-h-40 sm:min-h-48"}`}
      >
        {partner ? (
          <>
            <img
              src={partner.logo}
              alt={`${partner.name} logo`}
              width={1274}
              height={1234}
              className="h-auto w-full max-w-36 object-contain transition-transform duration-300 group-hover:scale-105 sm:max-w-44 motion-reduce:transform-none"
              // The supplied Nanna Biryani artwork has a gold ellipse on a black rectangle.
              // Clip the outer background while retaining the original logo, lettering and colours.
              style={
                partner.logo === "/sponsors/nanna-biryani.webp"
                  ? { clipPath: "ellipse(41.7% 41.8% at 49.38% 46.8%)" }
                  : undefined
              }
              decoding="async"
            />
            <p className="font-serif text-xl leading-tight">{partner.name}</p>
          </>
        ) : (
          <>
            <p
              className={`font-serif italic text-muted-foreground ${large ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}
            >
              Your logo
            </p>
            <p className="label-mono text-[0.6rem] text-muted-foreground">Open for partnership</p>
          </>
        )}
      </div>
    </div>
  );
}

function Sponsors() {
  return (
    <>
      <section className="theme-cream px-5 pt-32 pb-12 sm:px-8 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl [container-type:inline-size]">
          <div className="flex items-center justify-between border-b border-foreground pb-4 label-mono">
            <span>Partners</span>
            <span>Edition 2K27</span>
          </div>
          <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 [container-type:inline-size] lg:col-span-7">
              <h1 className="display text-[min(13.4cqw,6rem)] leading-none tracking-[-0.055em]">
                Sponsors
              </h1>
              <p className="mt-4 font-serif text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.04em] italic">
                In good <em className="text-accent">company.</em>
              </p>
            </div>
            <div className="border-l-2 border-accent pl-5 lg:col-span-5 lg:pb-1">
              <p className="font-serif text-xl leading-snug sm:text-2xl">
                Behind every great idea is a community that believes in it.
              </p>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
                Our sponsors help make ECENTRA a platform for engineering, creativity and hands-on
                learning. We thank the organisations that support the next generation of electronics
                and communication engineers.
              </p>
              <a
                href={`mailto:${CONTACT.email}?subject=ECENTRA%202K27%20Sponsorship`}
                className="group mt-5 inline-flex items-center gap-2 border-b border-foreground pb-1 label-mono hover:text-accent"
              >
                Become a partner <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="theme-obsidian grain relative px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16">
          {SPONSOR_TIERS.map((t, ti) => (
            <div
              key={t.tier}
              className="grid gap-5 border-t border-border pt-6 md:grid-cols-12 md:gap-6"
            >
              <div className="md:col-span-3">
                <p className="label-mono text-muted-foreground">Tier 0{ti + 1}</p>
                <h2 className="mt-2 font-serif text-3xl leading-none italic sm:text-4xl">
                  <span className="text-metal">{t.tier}</span>
                </h2>
              </div>
              <div
                className={`grid gap-3 sm:gap-4 md:col-span-9 ${
                  t.slots === 1
                    ? ""
                    : t.slots === 2
                      ? "sm:grid-cols-2"
                      : "grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {Array.from({ length: t.slots }).map((_, i) => (
                  <LogoSlot key={i} partner={t.partners[i]} large={t.slots === 1} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="theme-cream px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-2">
          <h2 className="display text-[clamp(2rem,6vw,5rem)] leading-tight">
            Partner with{" "}
            <span className="font-serif font-normal tracking-[-0.03em] normal-case italic text-accent">
              ECENTRA.
            </span>
          </h2>
          <div>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              Connect your brand with a student-led technical symposium and help create
              opportunities for collaboration, innovation and practical learning. Contact the fest
              team to discuss the available sponsorship tiers.
            </p>
            <a
              href={`mailto:${CONTACT.email}?subject=ECENTRA%202K27%20Sponsorship`}
              className={btnSolid + " mt-5"}
            >
              Contact the team <Arrow />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
