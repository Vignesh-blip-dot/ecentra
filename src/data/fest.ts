// Event descriptions and unconfirmed information are placeholders for ECENTRA 2K27.
// Replace with official details when they are confirmed. No real dates are used anywhere.

export type World = "TECH" | "PLAY" | "LEARN";

export type FestEvent = {
  id: string;
  name: string;
  blurb: string;
  detail: string;
  category: string;
  format: string;
  poster: string;
  registrationUrl?: string;
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/technical", label: "Technical Events" },
  { to: "/playground", label: "Non-Technical Events" },
  { to: "/workshops", label: "Workshops" },
  { to: "/schedule", label: "Schedule" },
  { to: "/magazine", label: "Magazine" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/about", label: "About" },
  { to: "/helpdesk", label: "Helpdesk" },
] as const;

export const TECH_CATEGORIES = ["Design", "Knowledge", "Projects", "Circuits"] as const;

export const TECH_EVENTS: FestEvent[] = [
  {
    id: "pixel-pitch",
    name: "Pixel Pitch",
    blurb: "Share an engineering idea through a visual technical poster.",
    detail:
      "Share an engineering idea through a visual technical poster. Official rules, eligibility and registration details will be announced.",
    category: "Design",
    format: "Poster presentation",
    poster: "/posters/pixel-pitch.webp",
  },
  {
    id: "quiz-quest",
    name: "Quiz Quest",
    blurb: "Put your technical knowledge and quick thinking to the test.",
    detail:
      "Put your technical knowledge and quick thinking to the test. Official rules, eligibility and registration details will be announced.",
    category: "Knowledge",
    format: "Technical quiz",
    poster: "/posters/quiz-quest.webp",
  },
  {
    id: "tech-fusion",
    name: "Tech Fusion",
    blurb: "Showcase your engineering project and explain how it works.",
    detail:
      "Showcase your engineering project and explain how it works. Official rules, eligibility and registration details will be announced.",
    category: "Projects",
    format: "Project expo",
    poster: "/posters/tech-fusion.webp",
  },
  {
    id: "logic-lockdown",
    name: "Logic Lockdown",
    blurb: "Explore challenges involving digital logic gates and electronic circuits.",
    detail:
      "Explore challenges involving digital logic gates and electronic circuits. Official rules, eligibility and registration details will be announced.",
    category: "Circuits",
    format: "Logic challenge",
    poster: "/posters/logic-lockdown.webp",
  },
];

export type Collection = {
  id: "offline" | "online";
  title: string;
  strap: string;
  intro: string;
  events: FestEvent[];
};

export const COLLECTIONS: Collection[] = [
  {
    id: "offline",
    title: "Offline Events",
    strap: "Meet. Play. Compete.",
    intro: "Discover competitions beyond the classroom, from puzzles and photography to cricket.",
    events: [
      {
        id: "rubix-cube",
        name: "Rubix Cube",
        blurb: "Solve the cube and put your pattern recognition to the test.",
        detail:
          "Solve the cube and put your pattern recognition to the test. Official rules, eligibility and registration details will be announced.",
        category: "Offline",
        format: "Offline",
        poster: "/posters/rubix-cube.webp",
      },
      {
        id: "snap-quest",
        name: "Snap Quest",
        blurb: "Capture a creative perspective through photography.",
        detail:
          "Capture a creative perspective through photography. Official rules, eligibility and registration details will be announced.",
        category: "Offline",
        format: "Offline",
        poster: "/posters/snap-quest.webp",
      },
      {
        id: "letter-hunt",
        name: "Letter Hunt",
        blurb: "Find clues, discover letters and solve a playful puzzle.",
        detail:
          "Find clues, discover letters and solve a playful puzzle. Official rules, eligibility and registration details will be announced.",
        category: "Offline",
        format: "Offline",
        poster: "/posters/letter-hunt.webp",
      },
      {
        id: "escape-the-room",
        name: "Escape the Room",
        blurb: "Work through clues and puzzles to find your way out.",
        detail:
          "Work through clues and puzzles to find your way out. Official rules, eligibility and registration details will be announced.",
        category: "Offline",
        format: "Offline",
        poster: "/posters/escape-the-room.webp",
      },
      {
        id: "cinequiz",
        name: "Cinequiz",
        blurb: "Test your knowledge of movies and cinema.",
        detail:
          "Test your knowledge of movies and cinema. Official rules, eligibility and registration details will be announced.",
        category: "Offline",
        format: "Offline",
        poster: "/posters/cinequiz.webp",
      },
      {
        id: "cricchamp",
        name: "Cricchamp",
        blurb: "Bring your passion for cricket to the competition.",
        detail:
          "Bring your passion for cricket to the competition. Official rules, eligibility and registration details will be announced.",
        category: "Offline",
        format: "Offline",
        poster: "/posters/cricchamp.webp",
      },
    ],
  },
  {
    id: "online",
    title: "Online Events",
    strap: "Game on.",
    intro: "Take your creativity and competitive spirit online.",
    events: [
      {
        id: "meme-creation",
        name: "Meme Creation",
        blurb: "Create a clever, original meme and share your sense of humour.",
        detail:
          "Create a clever, original meme and share your sense of humour. Official rules, eligibility and registration details will be announced.",
        category: "Online",
        format: "Online",
        poster: "/posters/meme-creation.webp",
      },
      {
        id: "free-fire",
        name: "Free Fire",
        blurb: "Compete in the online mobile gaming event.",
        detail:
          "Compete in the online mobile gaming event. Official rules, eligibility and registration details will be announced.",
        category: "Online",
        format: "Online",
        poster: "/posters/free-fire.webp",
      },
      {
        id: "pubg",
        name: "PUBG",
        blurb: "Take part in the online competitive gaming event.",
        detail:
          "Take part in the online competitive gaming event. Official rules, eligibility and registration details will be announced.",
        category: "Online",
        format: "Online",
        poster: "/posters/pubg.webp",
      },
    ],
  },
];

export type Workshop = FestEvent & { status: "Open" | "Waitlist" | "Opening soon" };

export const WORKSHOPS: Workshop[] = [
  {
    id: "vlsi-fpga",
    name: "VLSI Design and FPGA Implementation",
    blurb: "Explore digital design, VLSI fundamentals and FPGA implementation.",
    detail:
      "Explore digital design, VLSI fundamentals and FPGA implementation. Official rules, eligibility and registration details will be announced.",
    category: "Workshop",
    format: "Hands-on workshop",
    poster: "/posters/vlsi-fpga.webp",
    status: "Opening soon",
  },
  {
    id: "pcb-design",
    name: "PCB Design",
    blurb: "Explore how electronic circuits move from schematic to printed circuit board.",
    detail:
      "Explore how electronic circuits move from schematic to printed circuit board. Official rules, eligibility and registration details will be announced.",
    category: "Workshop",
    format: "Hands-on workshop",
    poster: "/posters/pcb-design.webp",
    status: "Opening soon",
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    blurb: "Explore generative AI concepts and practical creative applications.",
    detail:
      "Explore generative AI concepts and practical creative applications. Official rules, eligibility and registration details will be announced.",
    category: "Workshop",
    format: "Hands-on workshop",
    poster: "/posters/generative-ai.webp",
    status: "Opening soon",
  },
];

export type Sponsor = { name: string; logo: string };

export const SPONSOR_TIERS: { tier: string; slots: number; partners: Sponsor[] }[] = [
  { tier: "Title Partner & Platinum Associates", slots: 1, partners: [] },
  { tier: "Powered By & Gold Associates", slots: 2, partners: [] },
  {
    tier: "Silver Associate Partners",
    slots: 4,
    partners: [{ name: "Nanna Biryani", logo: "/sponsors/nanna-biryani.webp" }],
  },
];

export const CONTACT = {
  email: "ecentra2k27@gmail.com",
  instagram: "https://www.instagram.com/ecentra2k26?lqvp=Ym9vanNmZnVmYmNn",
  linkedin: null as string | null,
  phone: "+91 85238 98707",
};

export type Slot = { time: string; title: string; world: World; place: string };

export const SCHEDULE: { day: string; label: string; slots: Slot[] }[] = [
  { day: "01", label: "Day 1", slots: [] },
  { day: "02", label: "Day 2", slots: [] },
];

export const MAGAZINE = {
  title: "ECENTRA 2K27 Magazine",
  // Set these once the official publication is available.
  coverUrl: null as string | null,
  publicationUrl: null as string | null,
  previousEditionUrl: "https://ecentra2k26.in/magazine/magazine.html",
};
