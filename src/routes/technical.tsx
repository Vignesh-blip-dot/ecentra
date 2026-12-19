import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EventCard } from "@/components/site/EventCard";
import { EventDialog } from "@/components/site/EventDialog";
import { PlaceholderTag, SplitHeading } from "@/components/site/motion";
import { TECH_EVENTS, type FestEvent } from "@/data/fest";

export const Route = createFileRoute("/technical")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } => {
    const c = search["cat"];
    return typeof c === "string" && c ? { cat: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Technical Events — ECENTRA 2K27" },
      { name: "description", content: "Discover technical competitions at ECENTRA 2K27." },
      { property: "og:title", content: "Technical Events — ECENTRA 2K27" },
      { property: "og:description", content: "Technical competitions at ECENTRA 2K27." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Technical,
});

function Technical() {
  const [open, setOpen] = useState<FestEvent | null>(null);
  const list = TECH_EVENTS;
  return (
    <section className="theme-obsidian grain relative isolate overflow-hidden px-5 pt-32 pb-24 sm:px-8 sm:pt-44">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid text-cream [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute -top-40 right-0 -z-10 size-[60vmin] rounded-full bg-primary opacity-20 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between label-mono text-muted-foreground">
          <span>Department of ECE</span>
          <span className="text-accent">{String(list.length).padStart(2, "0")} events</span>
        </div>
        <SplitHeading
          as="h1"
          text="Technical"
          className="display mt-5 text-[clamp(2.9rem,15.5vw,15rem)] tracking-[-0.07em]"
          wordClassName="text-metal"
        />
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg leading-snug text-foreground/80 sm:text-xl">
            Four engineering competitions. Rules and registration details will be announced.
          </p>
          <PlaceholderTag className="self-start text-muted-foreground">Demo posters</PlaceholderTag>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <EventCard key={e.id} event={e} onOpen={setOpen} />
          ))}
        </div>
      </div>
      <EventDialog event={open} onClose={() => setOpen(null)} />
    </section>
  );
}
