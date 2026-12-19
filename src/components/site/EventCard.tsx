import type { FestEvent } from "@/data/fest";
import { Arrow } from "./motion";
import { FestPoster } from "./FestPoster";

export function EventCard({
  event,
  onOpen,
  workshop = false,
}: {
  event: FestEvent;
  onOpen: (e: FestEvent) => void;
  workshop?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-border bg-background transition-colors duration-300 hover:border-primary">
      <FestPoster event={event} />
      <div className="relative flex flex-1 flex-col p-5">
        <h3 className="display text-[clamp(1.2rem,4.7vw,1.9rem)] leading-tight transition-colors duration-300 group-hover:text-primary">
          {event.name}
        </h3>
        <p className="mt-3 flex-1 leading-snug text-foreground/75">{event.blurb}</p>
        <button
          type="button"
          onClick={() => onOpen(event)}
          className="mt-6 flex w-full items-center justify-between border border-foreground/30 px-4 py-3.5 label-mono transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          <span>
            {workshop ? "Workshop details" : "Explore event"}
            <span className="sr-only">: {event.name}</span>
          </span>
          <Arrow />
        </button>
      </div>
    </article>
  );
}
