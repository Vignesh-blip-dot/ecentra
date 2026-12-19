import { Link, createFileRoute } from "@tanstack/react-router";
import { Worlds } from "@/components/site/Worlds";
import { Reveal } from "@/components/site/motion";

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
    note: "The fest and its organizing team",
    hover: "hover:bg-lime hover:text-obsidian",
  },
  {
    to: "/helpdesk",
    label: "Helpdesk",
    note: "Contact, registration and frequently asked questions",
    hover: "hover:bg-voltage hover:text-obsidian",
  },
] as const;

function Explore() {
  return (
    <>
      <section className="explore-index theme-cream w-full min-w-0 min-h-svh overflow-x-clip px-5 pt-28 pb-16 sm:px-8 sm:pt-44 sm:pb-24">
        <div className="explore-index-inner mx-auto w-full min-w-0 max-w-7xl">
          <p className="label-mono text-muted-foreground">Index — everything, in one place</p>
          <h1 className="display explore-index-heading mt-5 tracking-[-0.06em]">
            Explore
          </h1>
          <ul className="mt-8 w-full min-w-0 border-t border-foreground sm:mt-12">
            {INDEX.map((item, i) => (
              <Reveal key={item.to} delay={i * 0.04} y={16}>
                <li className="border-b border-foreground">
                  <Link
                    to={item.to}
                    className={`group grid w-full min-w-0 grid-cols-[1.5rem_minmax(0,1fr)_1.5rem] items-baseline gap-2 px-1 py-5 transition-colors duration-300 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-3 sm:px-4 sm:py-7 lg:grid-cols-[3.5rem_minmax(0,1.35fr)_minmax(0,1fr)_auto] ${item.hover}`}
                  >
                    <span className="label-mono">0{i + 1}</span>
                    <span className="display min-w-0 text-[clamp(1.18rem,5.7vw,3.6rem)] leading-[0.96] [overflow-wrap:anywhere] transition-transform duration-500 ease-out-expo lg:text-[clamp(1.8rem,3.6vw,4.6rem)] lg:group-hover:translate-x-2">
                      {item.label}
                    </span>
                    <span className="hidden min-w-0 font-serif text-2xl italic lg:block">{item.note}</span>
                    <span
                      aria-hidden
                      className="justify-self-end text-2xl transition-transform duration-300 sm:text-4xl lg:group-hover:-translate-y-1"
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
