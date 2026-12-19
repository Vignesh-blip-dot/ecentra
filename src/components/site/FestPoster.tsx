import type { FestEvent } from "@/data/fest";

/** Art is local, lazy-loaded WebP. Update an event's poster path in fest.ts when final art arrives. */
export function FestPoster({ event }: { event: FestEvent }) {
  return (
    <div className="fest-poster" role="img" aria-label={`Demo poster for ${event.name}`}>
      <img
        src={event.poster}
        alt=""
        loading="lazy"
        width={312}
        height={312}
        className="poster-artwork"
      />
      <div aria-hidden className="poster-vignette" />
      <div className="poster-header label-mono">
        <span>ECENTRA / 2K27</span>
        <span>Demo poster</span>
      </div>
      <div aria-hidden className="poster-title display">
        {event.name}
      </div>
    </div>
  );
}
