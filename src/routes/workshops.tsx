import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EventCard } from "@/components/site/EventCard";
import { EventDialog } from "@/components/site/EventDialog";
import { WORKSHOPS, type FestEvent } from "@/data/fest";

export const Route = createFileRoute("/workshops")({
  head: () => ({
    meta: [
      { title: "Workshops — ECENTRA 2K27" },
      {
        name: "description",
        content: "VLSI Design and FPGA Implementation, PCB Design and Generative AI.",
      },
      { property: "og:title", content: "Workshops — ECENTRA 2K27" },
    ],
  }),
  component: Workshops,
});

function Workshops() {
  const [open, setOpen] = useState<FestEvent | null>(null);
  return (
    <section className="theme-cream px-5 pt-32 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between border-b border-border pb-4 label-mono text-muted-foreground">
          <span>Department of ECE</span>
          <span>{WORKSHOPS.length} workshops</span>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <h1 className="font-serif text-[clamp(4rem,17vw,13rem)] leading-[0.85] tracking-[-0.04em] italic md:col-span-8">
            Workshops
          </h1>
          <div className="md:col-span-4 md:pb-4">
            <p className="font-serif text-2xl leading-tight">
              Learn by building. Instructors, schedules and registration details will be announced.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORKSHOPS.map((workshop) => (
            <EventCard key={workshop.id} event={workshop} workshop onOpen={setOpen} />
          ))}
        </div>
      </div>
      <EventDialog event={open} onClose={() => setOpen(null)} />
    </section>
  );
}
