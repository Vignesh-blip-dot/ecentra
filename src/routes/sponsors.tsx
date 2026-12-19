import { createFileRoute } from "@tanstack/react-router";
import { Arrow, PlaceholderTag, Reveal, SplitHeading, btnSolid } from "@/components/site/motion";
import { SPONSOR_TIERS } from "@/data/fest";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — ECENTRA 2K27" },
      {
        name: "description",
        content:
          "The partners behind ECENTRA 2K27. Partner slots are open — get in touch to be part of it.",
      },
      { property: "og:title", content: "Sponsors — ECENTRA 2K27" },
      {
        property: "og:description",
        content: "The partners behind ECENTRA 2K27. Partner slots are open.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sponsors,
});

function LogoSlot({ n, large = false }: { n: number; large?: boolean }) {
  return (
    <div className="group relative p-px">
      <div
        aria-hidden
        className="absolute inset-0 bg-border transition-opacity duration-500 group-hover:opacity-0"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-metal opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        className={`relative grid place-items-center bg-background ${large ? "aspect-[16/9] sm:aspect-[21/8]" : "aspect-[3/2]"}`}
      >
        <div className="text-center">
          <p
            className={`font-serif italic ${large ? "text-5xl sm:text-7xl" : "text-2xl sm:text-3xl"}`}
          >
            Your logo
          </p>
          <p className="mt-2 label-mono text-[0.56rem] text-muted-foreground">
            Partner slot {String(n).padStart(2, "0")} — placeholder
          </p>
        </div>
      </div>
    </div>
  );
}

function Sponsors() {
  let n = 0;
  return (
    <>
      <section className="theme-cream px-5 pt-32 pb-20 sm:px-8 sm:pt-44 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between border-b border-foreground pb-4 label-mono">
            <span>Partners</span>
            <span>Edition 2K27</span>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <h1 className="md:col-span-8">
              <SplitHeading
                as="p"
                text="In good"
                className="display text-[clamp(3.2rem,15vw,13rem)] tracking-[-0.06em]"
              />
              <SplitHeading
                as="p"
                text="company"
                className="-mt-[0.1em] font-serif text-[clamp(3.8rem,18vw,15rem)] leading-[0.8] tracking-[-0.04em] italic"
              />
            </h1>
            <Reveal className="md:col-span-4 md:pb-4">
              <p className="font-serif text-2xl leading-tight">
                ECENTRA exists because a few organisations believe students should build strange,
                ambitious things.
              </p>
              <PlaceholderTag className="mt-4 text-muted-foreground">
                No sponsors announced yet
              </PlaceholderTag>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="theme-obsidian grain relative px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-20">
          {SPONSOR_TIERS.map((t, ti) => (
            <Reveal key={t.tier}>
              <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-3">
                  <p className="label-mono text-muted-foreground">Tier 0{ti + 1}</p>
                  <h2 className="mt-2 font-serif text-4xl leading-none italic">
                    <span className="text-metal">{t.tier}</span>
                  </h2>
                </div>
                <div
                  className={`grid gap-4 md:col-span-9 ${
                    t.slots === 1
                      ? ""
                      : t.slots === 2
                        ? "sm:grid-cols-2"
                        : "grid-cols-2 lg:grid-cols-4"
                  }`}
                >
                  {Array.from({ length: t.slots }).map((_, i) => {
                    n += 1;
                    return <LogoSlot key={i} n={n} large={t.slots === 1} />;
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="theme-cream px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="display text-[clamp(2.4rem,9vw,7rem)]">
            Put your name
            <br />
            <span className="font-serif font-normal tracking-[-0.03em] normal-case italic text-accent">
              on the door.
            </span>
          </h2>
          <div>
            <span className={btnSolid + " opacity-70"}>Partnership contact coming soon</span>
            <p className="mt-3 label-mono text-[0.58rem] text-muted-foreground">
              Official contact details pending
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
