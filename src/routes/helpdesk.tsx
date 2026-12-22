import { Link, createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Arrow, Star, btnGhost } from "@/components/site/motion";
import { CONTACT } from "@/data/fest";
import { Mail, Instagram, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/helpdesk")({
  head: () => ({
    meta: [
      { title: "Helpdesk — ECENTRA 2K27" },
      { name: "description", content: "Contact the ECENTRA team and find information about registration, event eligibility and the venue." },
      { property: "og:title", content: "Helpdesk — ECENTRA 2K27" },
      { property: "og:description", content: "Frequently asked questions and contact information for ECENTRA 2K27." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Helpdesk,
});

const FAQ = [
  ["Who can take part?", "Eligibility and event-specific rules will be published with the official announcement."],
  ["When and where is it?", "ECENTRA is a two-day fest at JNTU-GV College of Engineering, Vizianagaram. Exact dates and venue details will be announced."],
  ["How do I register?", "Registration links will be published on the relevant event and workshop pages when the official forms are ready."],
  ["Is there a fee?", "Fee details, if applicable, will be announced for each event."],
] as const;

function Helpdesk() {
  return (
    <>
      <section className="theme-voltage relative overflow-hidden px-5 pt-32 pb-16 sm:px-8 sm:pt-44 sm:pb-24">
        <Star className="pointer-events-none absolute -right-12 bottom-0 size-40 animate-spin-slow text-obsidian opacity-20 sm:size-72" />
        <div className="relative mx-auto max-w-7xl [container-type:inline-size]">
          <p className="label-mono">Participant support</p>
          <h1 className="display mt-6 whitespace-nowrap text-[min(12.6cqw,9rem)] leading-[0.95] tracking-[-0.06em]">Helpdesk</h1>
          <p className="mt-5 max-w-xl text-lg">Questions about the fest? Find registration information and contact the ECENTRA team.</p>
        </div>
      </section>
      <section className="theme-cream px-5 py-16 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.35fr]">
          <div className="min-w-0">
            <h2 className="display text-3xl sm:text-4xl">Contact</h2>
            <div className="mt-7 divide-y divide-border border-y border-border">
              <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-4 py-5 transition-colors hover:text-primary">
                <Mail className="shrink-0" aria-hidden />
                <div className="min-w-0"><p className="text-sm text-muted-foreground">Email</p><p className="mt-1 break-all text-lg font-medium">{CONTACT.email}</p></div>
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 py-5 transition-colors hover:text-primary">
                <Instagram className="shrink-0" aria-hidden />
                <div><p className="text-sm text-muted-foreground">Instagram</p><p className="mt-1 text-lg font-medium">@ecentra2k27</p></div>
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="flex items-start gap-4 py-5 transition-colors hover:text-primary">
                <Phone className="shrink-0" aria-hidden />
                <div><p className="text-sm text-muted-foreground">Phone</p><p className="mt-1 text-lg font-medium">{CONTACT.phone}</p></div>
              </a>
              <div className="flex items-start gap-4 py-5"><MapPin className="shrink-0" aria-hidden /><div><p className="text-sm text-muted-foreground">Venue</p><p className="mt-1 text-lg">JNTU-GV College of Engineering, Vizianagaram</p></div></div>
            </div>
            <Link to="/schedule" className={btnGhost + " mt-8"}>View schedule <Arrow /></Link>
          </div>
          <div className="min-w-0">
            <h2 className="display mb-6 text-3xl leading-tight sm:text-4xl">Frequently asked questions</h2>
            <Accordion type="single" collapsible>
              {FAQ.map(([q, a]) => (
                <AccordionItem key={q} value={q} className="border-foreground/30">
                  <AccordionTrigger className="py-6 text-left font-serif text-2xl hover:no-underline sm:text-3xl">{q}</AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
