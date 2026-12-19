import { Link, createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { PlaceholderTag, SplitHeading } from "@/components/site/motion";
import { SCHEDULE, type World } from "@/data/fest";

export const Route = createFileRoute("/schedule")({
  validateSearch: (search: Record<string, unknown>): { day?: string } => {
    const d = search["day"];
    return typeof d === "string" && ["01", "02"].includes(d) ? { day: d } : {};
  },
  head: () => ({
    meta: [
      { title: "Schedule — ECENTRA 2K27" },
      {
        name: "description",
        content: "Two-day schedule for ECENTRA 2K27. Official dates and timings to be announced.",
      },
      { property: "og:title", content: "Schedule — ECENTRA 2K27" },
      { property: "og:description", content: "Two-day schedule. Official dates to be announced." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Schedule,
});

const WORLD: Record<World, string> = {
  TECH: "bg-voltage text-obsidian",
  PLAY: "bg-lime text-obsidian",
  LEARN: "bg-cream text-obsidian",
};

function Schedule() {
  const { day } = Route.useSearch();
  const current = SCHEDULE.find((d) => d.day === day) ?? SCHEDULE[0];
  if (!current) return null;

  return (
    <section className="theme-obsidian grain relative isolate overflow-hidden px-5 pt-32 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
      <div
        aria-hidden
        className="absolute top-40 -left-40 -z-10 size-[60vmin] rounded-full bg-accent opacity-10 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl">
        <p className="label-mono text-muted-foreground">Running order</p>
        <SplitHeading
          as="h1"
          text="Schedule"
          className="display mt-5 text-[clamp(3.2rem,17vw,15rem)] tracking-[-0.06em]"
        />
        <PlaceholderTag className="mt-6 text-accent">
          Official dates and timings to be announced
        </PlaceholderTag>

        <div
          role="tablist"
          aria-label="Fest day"
          className="mt-10 grid grid-cols-2 gap-px border border-border bg-border"
        >
          {SCHEDULE.map((d) => {
            const on = d.day === current.day;
            return (
              <Link
                key={d.day}
                to="/schedule"
                search={{ day: d.day }}
                resetScroll={false}
                role="tab"
                aria-selected={on}
                className={`group relative p-4 transition-colors duration-300 sm:p-6 ${on ? "bg-primary text-primary-foreground" : "bg-background hover:bg-card"}`}
              >
                <span className="label-mono opacity-70">Day</span>
                <span className="display block text-[clamp(2.4rem,11vw,6rem)]">{d.day}</span>

                <span className="mt-2 block label-mono text-[0.56rem] opacity-70">Date TBA</span>
              </Link>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ol
            key={current.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 border-t border-border"
          >
            {current.slots.length === 0 && (
              <li className="border-b border-border py-12 text-center">
                <p className="display text-xl">Schedule coming soon</p>
                <p className="mt-3 text-muted-foreground">
                  Events, times and venues for Day {Number(current.day)} will be published here.
                </p>
              </li>
            )}
            {current.slots.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.5 }}
                className="group relative grid grid-cols-[4.2rem_minmax(0,1fr)] items-center gap-x-4 gap-y-2 overflow-hidden border-b border-border py-5 sm:grid-cols-[8rem_minmax(0,1fr)_auto_10rem] sm:py-6"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-card transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                />
                <span className="font-mono text-lg tabular-nums text-muted-foreground transition-colors group-hover:text-primary sm:text-2xl">
                  {s.time}
                </span>
                <span className="display min-w-0 text-[clamp(1.15rem,4.6vw,2.4rem)] transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                  {s.title}
                </span>
                <span
                  className={`col-start-2 w-max rounded-full px-3 py-1 label-mono text-[0.58rem] sm:col-start-3 ${WORLD[s.world]}`}
                >
                  {{ TECH: "Technical", PLAY: "Non-Technical", LEARN: "Workshop" }[s.world]}
                </span>
                <span className="col-start-2 label-mono text-muted-foreground sm:col-start-4 sm:text-right">
                  {s.place}
                </span>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </section>
  );
}
