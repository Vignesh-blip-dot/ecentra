import { Link, createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Cpu, Gamepad2, Wrench, CalendarDays, ArrowLeft, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/site/BrandLogo";
import { MagazineCover } from "@/components/site/MagazineCover";
import { EventDialog } from "@/components/site/EventDialog";
import { EventCard } from "@/components/site/EventCard";
import { Arrow, Marquee, PlaceholderTag, Star, btnGhost, btnSolid } from "@/components/site/motion";
import { WORKSHOPS, type FestEvent } from "@/data/fest";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ECENTRA 2K27 — Beyond the Screen" },
      {
        name: "description",
        content:
          "ECENTRA 2K27: the electronics and communication engineering festival at JNTU-GV, Vizianagaram.",
      },
      { property: "og:title", content: "ECENTRA 2K27 — Beyond the Screen" },
      {
        property: "og:description",
        content: "Technical events, non-technical events and workshops at JNTU-GV, Vizianagaram.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Hero() {
  return (
    <section className="theme-obsidian hero-section relative isolate flex min-h-[max(620px,100svh)] flex-col overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid text-cream opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_70%)]"
      />
      <div aria-hidden className="hero-ambient" />
      <div className="relative mt-24 flex items-start justify-between gap-4 px-5 label-mono sm:mt-28 sm:px-8">
        <span className="max-w-[13rem] text-muted-foreground sm:max-w-none">
          JNTU-GV College of Engineering, Vizianagaram
          <br />
          Department of ECE
        </span>
        <span className="text-right">
          <PlaceholderTag className="text-accent">Dates to be announced</PlaceholderTag>
        </span>
      </div>
      <div className="hero-logo-position">
        <BrandLogo />
      </div>
      <div className="hero-type relative mt-auto px-4 pb-6 sm:px-8 sm:pb-10">
        <h1 aria-label="ECENTRA 2K27" className="display">
          <span aria-hidden className="block text-[15.6vw] leading-[0.9] md:text-[12.6vw]">
            ECENTRA
          </span>
          <span
            aria-hidden
            className="mt-1 block text-[16.6vw] leading-[0.84] text-primary text-outline md:text-[13.4vw]"
          >
            2K27
          </span>
        </h1>
        <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="font-serif text-[1.7rem] leading-none italic sm:text-4xl">
            Beyond the screen<span className="text-primary">.</span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/explore" className={btnSolid}>
              Enter the fest <Arrow />
            </Link>
            <Link to="/schedule" className={btnGhost}>
              Schedule
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const DISCOVER = [
  {
    title: "Workshops",
    description: "Explore hands-on learning and practical skills in engineering.",
    to: "/workshops",
    icon: Wrench,
    theme: "theme-cream",
  },
  {
    title: "Technical Events",
    description: "Put electronics, engineering and problem-solving into practice.",
    to: "/technical",
    icon: Cpu,
    theme: "theme-obsidian",
  },
  {
    title: "Non-Technical Events",
    description: "Discover competitions beyond the classroom and connect with fellow students.",
    to: "/playground",
    icon: Gamepad2,
    theme: "theme-voltage",
  },
  {
    title: "Two-Day Schedule",
    description: "Plan your ECENTRA experience. Dates and timings will be announced.",
    to: "/schedule",
    icon: CalendarDays,
    theme: "theme-obsidian",
  },
] as const;

function Manifesto() {
  const rail = useRef<HTMLDivElement>(null);
  const scrollCards = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({
      left: direction * Math.min(element.clientWidth * 0.85, 385),
      behavior: reduced ? "instant" : "smooth",
    });
  };

  return (
    <section id="manifesto" className="theme-cream px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="label-mono text-muted-foreground md:col-span-3">About ECENTRA</p>
          <div className="md:col-span-9">
            <h2 className="font-serif text-[clamp(2.8rem,7vw,5.8rem)] leading-[1.02] tracking-[-0.02em]">
              Where electronics meets imagination.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              ECENTRA brings students together to explore technology, build ideas and celebrate
              creativity. Discover two days of technical competitions, non-technical events and
              hands-on workshops from the Department of Electronics and Communication Engineering.
            </p>
            <Link to="/about" className={btnGhost + " mt-6"}>
              About the fest <Arrow />
            </Link>
          </div>
        </div>
        <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-5">
          <h2 className="display text-xl sm:text-3xl">Explore ECENTRA</h2>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Scroll cards left"
              onClick={() => scrollCards(-1)}
              className="grid size-11 place-items-center rounded-full border border-current hover:bg-foreground hover:text-background"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Scroll cards right"
              onClick={() => scrollCards(1)}
              className="grid size-11 place-items-center rounded-full border border-current hover:bg-foreground hover:text-background"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div
          ref={rail}
          data-lenis-prevent
          className="manifesto-rail -mx-5 mt-4 flex gap-5 overflow-x-auto px-5 pt-4 pb-8 sm:mx-0 sm:px-0"
          aria-label="Explore fest categories"
          tabIndex={0}
        >
          {DISCOVER.map(({ title, description, to, icon: Icon, theme }) => (
            <div key={to} className="w-[82%] max-w-[345px] shrink-0 sm:w-[345px]">
              <Link
                to={to}
                className={
                  theme +
                  " group relative flex min-h-[265px] h-full flex-col justify-between overflow-hidden border border-border p-6 shadow-hard focus-visible:outline-2 focus-visible:outline-offset-[-4px]"
                }
              >
                <div className="absolute inset-0 bg-grid opacity-25" aria-hidden />
                <div className="relative flex items-start justify-between">
                  <Icon
                    aria-hidden
                    size={66}
                    strokeWidth={1.1}
                    className="drop-shadow-lg transition-transform duration-500 group-hover:scale-105"
                  />
                  <Arrow />
                </div>
                <div className="relative mt-10">
                  <h3 className="display text-xl sm:text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">{description}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const [active, setActive] = useState<FestEvent | null>(null);
  return (
    <section className="theme-obsidian px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display text-[clamp(2.6rem,10vw,7.5rem)]">Workshops</h2>
          </div>
          <Link to="/workshops" className={btnGhost}>
            All workshops <Arrow />
          </Link>
        </div>
        <p className="mt-5 text-muted-foreground">
          Learn by building. Workshop details and registration will be announced.
        </p>
        <div
          className="manifesto-rail -mx-5 mt-8 flex gap-5 overflow-x-auto px-5 pb-6 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:overflow-x-visible"
          data-lenis-prevent
          tabIndex={0}
          aria-label="Preview workshops"
        >
          {WORKSHOPS.map((w) => (
            <div
              key={w.id}
              className="w-[82%] max-w-[380px] shrink-0 sm:w-[350px] lg:w-full lg:max-w-none"
            >
              <EventCard event={w} workshop onOpen={setActive} />
            </div>
          ))}
        </div>
      </div>
      <EventDialog event={active} onClose={() => setActive(null)} />
    </section>
  );
}

function MagTeaser() {
  return (
    <section className="theme-cream relative overflow-hidden px-5 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-12">
        <div className="relative z-10 md:col-span-7">
          <p className="label-mono text-muted-foreground">ECENTRA digital magazine</p>
          <h2 className="display mt-5 text-[clamp(2.6rem,10vw,8.5rem)]">
            ECENTRA
            <br />
            <span className="font-serif font-normal tracking-[-0.03em] normal-case italic text-accent">
              Magazine
            </span>
          </h2>
          <Link to="/magazine" className={`${btnSolid} mt-8`}>
            Explore the magazine <Arrow />
          </Link>
        </div>
        <div className="relative mx-auto w-[78%] max-w-sm -rotate-2 md:col-span-5 md:w-full">
          <MagazineCover />
          <Star className="absolute -top-8 -right-8 size-20 text-accent" />
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Marquee className="theme-voltage border-y border-obsidian py-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <span key={i} className="flex items-center gap-5 pr-5 display text-xl sm:text-3xl">
            Technical Events <Star className="size-5" /> Non-Technical Events{" "}
            <Star className="size-5" /> Workshops <Star className="size-5" />
            <span className="font-serif font-normal normal-case italic">
              beyond the screen
            </span>{" "}
            <Star className="size-5" />
          </span>
        ))}
      </Marquee>
      <Manifesto />
      <Featured />
      <MagTeaser />
    </>
  );
}
