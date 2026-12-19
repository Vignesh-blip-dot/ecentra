import { Link, createFileRoute } from "@tanstack/react-router";
import { Worlds } from "@/components/site/Worlds";
import { Reveal, SplitHeading } from "@/components/site/motion";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore — ECENTRA 2K27" },
      {
        name: "description",
        content: "Explore technical events, non-technical events, workshops, schedule, and more.",
      },
      { property: "og:title", content: "Explore — ECENTRA 2K27" },
      {
        property: "og:description",
        content: "Discover the events, workshops and schedule of ECENTRA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explore,
});

const INDEX = [
  {
    to: "/technical",
    label: "Technical events",
    note: "Engineering competitions and challenges",
    hover: "hover:bg-obsidian hover:text-cream",
  },
  {
    to: "/playground",
    label: "Non-Technical Events",
    note: "Games and creative competitions",
    hover: "hover:bg-voltage hover:text-obsidian",
  },
  {
    to: "/workshops",
    label: "Workshops",
    note: "Hands-on learning",
    hover: "hover:bg-lime hover:text-obsidian",
  },
  {
    to: "/magazine",
    label: "Magazine",
    note: "ECENTRA digital publication",
    hover: "hover:bg-obsidian hover:text-lime",
  },
  {
    to: "/schedule",
    label: "Schedule",
    note: "Two-day schedule",
    hover: "hover:bg-voltage hover:text-obsidian",
  },
  {
    to: "/sponsors",
    label: "Sponsors",
    note: "The people who make it possible",
    hover: "hover:bg-obsidian hover:text-cream",
  },
  {
    to: "/about",
    label: "About",
    note: "Who, why and how to reach us",
    hover: "hover:bg-lime hover:text-obsidian",
  },
] as const;

function Explore() {
  return (
    <>
      <section className="theme-cream px-5 pt-32 pb-16 sm:px-8 sm:pt-44 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="label-mono text-muted-foreground">Index — everything, in one place</p>
          <SplitHeading
            as="h1"
            text="Explore"
            className="display mt-5 text-[clamp(4rem,21vw,19rem)] tracking-[-0.06em]"
          />
          <ul className="mt-12 border-t border-foreground">
            {INDEX.map((item, i) => (
              <Reveal key={item.to} delay={i * 0.04} y={16}>
                <li className="border-b border-foreground">
                  <Link
                    to={item.to}
                    className={`group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-3 px-2 py-5 transition-colors duration-300 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_auto] sm:px-4 sm:py-7 ${item.hover}`}
                  >
                    <span className="label-mono">0{i + 1}</span>
                    <span className="display text-[clamp(1.6rem,6.4vw,4.6rem)] transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                      {item.label}
                    </span>
                    <span className="hidden font-serif text-2xl italic sm:block">{item.note}</span>
                    <span
                      aria-hidden
                      className="text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:text-4xl"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Worlds />
    </>
  );
}
