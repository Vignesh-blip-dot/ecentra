import { createFileRoute } from "@tanstack/react-router";
import { Arrow, Reveal, btnSolid, btnGhost } from "@/components/site/motion";
import { MAGAZINE } from "@/data/fest";
import { MagazineCover } from "@/components/site/MagazineCover";

export const Route = createFileRoute("/magazine")({
  head: () => ({
    meta: [
      { title: "Magazine — ECENTRA 2K27" },
      {
        name: "description",
        content: "The ECENTRA digital magazine. The 2027 edition will be published here.",
      },
      { property: "og:title", content: "Magazine — ECENTRA 2K27" },
    ],
  }),
  component: Magazine,
});

function Magazine() {
  return (
    <section className="theme-cream overflow-hidden px-5 pt-32 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between border-y border-foreground py-3 label-mono">
          <span>Digital edition</span>
          <span>2027</span>
        </div>
        <h1 className="display mt-6 text-[clamp(2.8rem,14vw,13rem)] tracking-[-0.07em]">
          Magazine
        </h1>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="relative mx-auto w-[92%] max-w-[430px] -rotate-2 overflow-hidden border border-foreground shadow-hard">
              <MagazineCover />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <p className="label-mono text-muted-foreground">Official fest publication</p>
            <h2 className="mt-4 font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-none">
              {MAGAZINE.title}
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              The 2027 magazine will be available here once the official cover and digital
              publication are released.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {MAGAZINE.publicationUrl ? (
                <a
                  href={MAGAZINE.publicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnSolid}
                >
                  Open magazine <Arrow />
                </a>
              ) : (
                <span className="rounded-full border border-border px-6 py-3.5 label-mono text-muted-foreground">
                  2027 edition coming soon
                </span>
              )}
              <a
                href={MAGAZINE.previousEditionUrl}
                className={btnGhost}
                target="_blank"
                rel="noopener noreferrer"
              >
                View 2026 edition <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
