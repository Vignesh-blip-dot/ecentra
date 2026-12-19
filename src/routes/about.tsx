import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Arrow,
  PlaceholderTag,
  Reveal,
  SplitHeading,
  Star,
  btnSolid,
} from "@/components/site/motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ECENTRA 2K27" },
      {
        name: "description",
        content: "What ECENTRA 2K27 is, who runs it and how to get in touch.",
      },
      { property: "og:title", content: "About — ECENTRA 2K27" },
      {
        property: "og:description",
        content: "What ECENTRA 2K27 is, who runs it and how to get in touch.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const TEAM = [
  "Faculty Coordinators",
  "Student Coordinators",
  "Fest Coordinators",
  "Technical Events",
  "Non-Technical Events",
  "Workshops",
  "Hospitality",
  "Media & Design",
];
const FAQ = [
  [
    "Who can take part?",
    "Placeholder answer — eligibility rules will be published with the official announcement.",
  ],
  [
    "When and where is it?",
    "Dates and venue details have not been announced yet. This page will be updated.",
  ],
  [
    "How do I register?",
    "Registration links on this demo are placeholders. The official forms will replace them.",
  ],
  ["Is there a fee?", "Placeholder answer — fee details, if any, will be listed per event."],
];

function About() {
  return (
    <>
      <section className="theme-lime relative overflow-hidden px-5 pt-32 pb-20 sm:px-8 sm:pt-44 sm:pb-28">
        <Star className="absolute -right-10 bottom-6 size-40 animate-spin-slow text-obsidian opacity-90 sm:size-72" />
        <div className="relative mx-auto max-w-7xl">
          <p className="label-mono">About the fest</p>
          <SplitHeading
            as="h1"
            text="About ECENTRA"
            className="display mt-5 max-w-5xl text-[clamp(2.7rem,11.5vw,10rem)] tracking-[-0.06em]"
          />
        </div>
      </section>

      <section className="theme-cream px-5 py-20 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
          <p className="label-mono text-muted-foreground md:col-span-3">( 01 — What it is )</p>
          <div className="space-y-6 md:col-span-8">
            <Reveal>
              <p className="font-serif text-[clamp(1.9rem,5vw,3.6rem)] leading-[1.05]">
                ECENTRA is the electronics and communication engineering festival at JNTU-GV College
                of Engineering, Vizianagaram.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                The two-day edition brings together technical events, non-technical competitions and
                hands-on workshops. More details about the fest and its organizing team will be
                published once confirmed.
              </p>
            </Reveal>
            <Link to="/explore" className={btnSolid}>
              Explore the fest <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="theme-obsidian grain relative px-5 py-20 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SplitHeading text="Our Team" className="display text-[clamp(2.6rem,10vw,7rem)]" />
            <PlaceholderTag className="text-muted-foreground">Team placeholders</PlaceholderTag>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-3">
            {TEAM.map((role, i) => (
              <li
                key={role}
                className="group relative overflow-hidden bg-background p-5 transition-colors hover:bg-card sm:p-7"
              >
                <span className="label-mono text-muted-foreground">0{i + 1}</span>
                <div
                  aria-hidden
                  className="mt-4 grid aspect-square w-16 place-items-center rounded-full bg-metal font-display text-xl font-black text-obsidian sm:w-20"
                >
                  ?
                </div>
                <p className="mt-5 font-serif text-2xl leading-none italic sm:text-3xl">Name TBA</p>
                <p className="mt-2 label-mono text-accent">{role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-cream px-5 py-20 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SplitHeading text="Questions" className="display text-[clamp(2.4rem,8vw,5.5rem)]" />
            <div className="mt-8 space-y-4">
              <p className="label-mono text-muted-foreground">Contact</p>
              <p className="font-serif text-3xl leading-tight">Help desk details to be announced</p>
              <PlaceholderTag className="text-muted-foreground">
                Contact placeholders
              </PlaceholderTag>
            </div>
          </div>
          <Accordion type="single" collapsible className="md:col-span-7">
            {FAQ.map(([q, a]) => (
              <AccordionItem key={q} value={q ?? ""} className="border-foreground/30">
                <AccordionTrigger className="py-6 text-left font-serif text-2xl hover:no-underline sm:text-3xl">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
