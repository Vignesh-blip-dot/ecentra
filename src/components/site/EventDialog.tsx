import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { FestEvent } from "@/data/fest";
import { Arrow, btnSolid } from "./motion";

export function registerPlaceholder(name: string) {
  toast(`Registration for ${name} isn't open yet`, {
    description: "This is a placeholder link. The official form will be added here.",
  });
}

export function EventDialog({ event, onClose }: { event: FestEvent | null; onClose: () => void }) {
  return (
    <Dialog open={event !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-lenis-prevent
        className="theme-obsidian max-h-[88svh] w-[calc(100%-1.5rem)] max-w-xl gap-0 overflow-y-auto rounded-none border-border p-0 sm:rounded-none"
      >
        {event && (
          <>
            <div className="relative overflow-hidden border-b border-border bg-card p-6 pt-12">
              <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
              <div
                aria-hidden
                className="absolute -top-16 -right-10 size-48 rounded-full bg-primary opacity-80 blur-2xl"
              />
              <p className="relative label-mono text-accent">
                {event.category === "Workshop" ? "Workshop" : "ECENTRA 2K27"}
              </p>
              <DialogTitle className="relative mt-3 display text-[clamp(2rem,9vw,3.4rem)] font-black">
                {event.name}
              </DialogTitle>
            </div>
            <div className="space-y-5 p-6">
              <DialogDescription className="text-base leading-relaxed text-foreground/85">
                {event.detail}
              </DialogDescription>
              <dl className="grid grid-cols-3 gap-px bg-border label-mono text-[0.6rem]">
                {[
                  ["When", "Date TBA"],
                  ["Where", "Venue TBA"],
                  [event.category === "Workshop" ? "Fee" : "Prize", "TBA"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-background p-3">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="mt-1 text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center gap-3">
                {event.registrationUrl ? (
                  <a
                    className={btnSolid}
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register <Arrow />
                  </a>
                ) : (
                  <button
                    type="button"
                    className={btnSolid}
                    onClick={() => registerPlaceholder(event.name)}
                  >
                    Registration details <Arrow />
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
