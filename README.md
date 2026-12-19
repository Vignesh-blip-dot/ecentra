# Ecentra Future Fest

Create a visually extraordinary, premium, futuristic college fest website for ECENTRA 2K27.



The website must NOT look like a typical college event website or a basic template. It should feel like a combination of an experimental digital art exhibition, futuristic design studio, premium music festival and interactive 3D experience.



Brand identity



- Name: ECENTRA 2K27

- Tagline: BEYOND THE SCREEN.

- Theme: Futuristic + Experimental Editorial + Retro Playfulness.

- Main colors: Obsidian black (#101014), voltage orange (#FF603E), paper cream (#E9E4D9), acid lime (#B8D94B).

- Typography: Bold experimental display typography, clean modern sans-serif and monospace labels.



1. Homepage — cinematic experience



- Create a full-screen cinematic opening.

- Display ECENTRA 2K27 in massive, bold typography.

- Add an impressive animated 3D abstract sculpture in the hero section.

- Use metallic textures, glowing elements, floating particles, depth and dramatic lighting.

- Add subtle mouse-follow interactions and scroll-based animations.

- Include a clear SKIP INTRO option.

- Make the hero section look like an award-winning digital experience.



2. Three different worlds

Create three visually distinct sections:



TECH — Dark futuristic, metallic, high-tech atmosphere.



PLAY — Retro, colorful, experimental and playful atmosphere.



LEARN — Minimal, sophisticated and premium workshop atmosphere.



Each section should have its own visual identity, animations and typography.



3. Technical events



- Create visually striking event cards.

- Use futuristic layouts, large typography and interactive hover effects.

- Include event name, short description, poster placeholder and Explore Event button.

- Add category filters.



4. Non-technical events

Create three editorial collections:



ECENTRA PLAYGROUND — Retro playground-inspired visual identity, bold colors, playful typography and unusual graphic elements.



ECENTRA AFTERHOURS — Dark underground aesthetic, neon lighting, experimental compositions and immersive visuals.



ECENTRA FUN EDITION — Pop-art graphics, energetic colors, stickers, playful typography and collage-inspired layouts.



Make these collections feel like separate creative magazines rather than ordinary event listings.



5. Workshops



- Premium minimal design.

- Elegant cards with workshop image placeholders.

- Display topic, description and registration status.



6. Sponsors



- Sophisticated black-and-cream editorial layout.

- Premium sponsor logo placements.

- Metallic accents and elegant animations.

- Avoid overcrowding.



7. Digital magazine



- Create an experimental editorial section.

- Use oversized typography, image collages, asymmetrical grids and magazine-inspired layouts.

- Give it a distinctive visual identity.



8. Schedule and footer



- Create an interactive-looking event schedule.

- Design a premium footer with navigation, social links and contact placeholders.



9. Navigation

Include Home, Explore, Technical, Playground, Workshops, Schedule, Sponsors and About.

Use a minimal floating navigation bar.

On mobile, provide an elegant fullscreen menu.



10. Animation and interaction



- Smooth scrolling.

- Cinematic transitions.

- 3D hero animation.

- Parallax effects.

- Interactive cards.

- Animated typography.

- Subtle cursor interactions.

- Beautiful page transitions.



Do not sacrifice usability for animation. Make all navigation and buttons clear and functional.



11. Responsive design



- Design mobile-first.

- Make the website look excellent on phones, tablets and desktops.

- Use optimized animations and lightweight visual effects.

- Respect reduced-motion preferences.



12. Important development instructions



- Generate a complete multi-section website demo, not just a landing page.

- Use realistic placeholder content where official information is unavailable.

- Clearly label placeholder event details, dates, sponsors and registration links.

- Do not invent actual fest dates or official information.

- Make the visual quality the highest priority.

- Avoid generic AI-generated website layouts.

- Use a consistent design system throughout.



Final creative direction:

Imagine an award-winning futuristic festival website designed by a world-class digital experience studio. It should be visually bold, cinematic, experimental, immersive and memorable. The first screen should immediately impress visitors.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d5947fb3-9c2a-54d2-9310-ccc13dd6fbd9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## ECENTRA 2K27: content and artwork updates

- `src/data/fest.ts`: event names, descriptions, registration URL fields, workshop lineup, sponsor tiers, contact links and magazine settings.
- `public/posters/`: 16 AI-generated concept visuals, one compressed WebP per event. Replace any file or change the event's `poster` path to official artwork.
- `public/brand/ecentra-logo.webp`: original supplied ECENTRA logo, reused by the navigation, interactive hero, and concept magazine.
- `src/components/site/MagazineCover.tsx`: editable concept cover shown until `MAGAZINE.coverUrl` is supplied. Set `publicationUrl` to the real digital magazine when published.
- The homepage uses native scrolling and fixed card hit areas, with a lightweight CSS 3D logo interaction. No continuous WebGL scene is loaded.
- Official dates, schedules, coordinator details, phone, LinkedIn and registration URLs remain pending. Set `registrationUrl` for each event when its real form is ready.

Run locally with `npm install` then `npm run dev`. Run `npm run test`, `npx tsc --noEmit` and `npm run build` before publishing.
