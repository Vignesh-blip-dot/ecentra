import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EventCard } from "@/components/site/EventCard";
import { EventDialog } from "@/components/site/EventDialog";
import { Star } from "@/components/site/motion";
import { COLLECTIONS, type FestEvent } from "@/data/fest";

export const Route = createFileRoute("/playground")({
  head: () => ({
    meta: [
      { title: "Non-Technical Events — ECENTRA 2K27" },
      { name: "description", content: "Offline and online competitions at ECENTRA 2K27." },
      { property: "og:title", content: "Non-Technical Events — ECENTRA 2K27" },
    ],
  }),
  component: Playground,
});

function Playground() {
  const [open, setOpen] = useState<FestEvent | null>(null);
  return (
    <>
      {COLLECTIONS.map((collection, index) => (
        <section
          key={collection.id}
          id={collection.id}
          className={`${index === 0 ? "theme-voltage pt-32 sm:pt-44" : "theme-obsidian pt-24 sm:pt-32"} relative isolate overflow-hidden px-5 pb-24 sm:px-8 sm:pb-32`}
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between border-b border-current pb-3 label-mono">
              {index === 0 ? <h1>Non-Technical Events</h1> : <span>ECENTRA 2K27</span>}
              <span>{collection.events.length} events</span>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="display text-[clamp(2.4rem,10vw,8.5rem)] leading-[0.9] md:col-span-8">
                {collection.title}
              </h2>
              <div className="md:col-span-4">
                <p className="font-serif text-3xl italic leading-none">{collection.strap}</p>
                <p className="mt-3 leading-snug opacity-85">{collection.intro}</p>
              </div>
            </div>
            {index === 0 && (
              <Star className="pointer-events-none absolute top-24 right-4 -z-10 size-28 text-cream opacity-45 sm:size-48" />
            )}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {collection.events.map((event) => (
                <div key={event.id} className={index === 0 ? "theme-cream" : ""}>
                  <EventCard event={event} onOpen={setOpen} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <EventDialog event={open} onClose={() => setOpen(null)} />
    </>
  );
}
