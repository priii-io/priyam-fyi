# changelog

running record of everything built, changed, added, or removed in `priyam.fyi`.

## 2026-12-22: navigation UX polish, non-Apple Inter font, native iOS transitions & full-size glass chrome
- **edge-case fixes & navigation UX polish (`4f31488`, `src/App.jsx`):**
  - cleared active mobile `searchQuery` when navigating from an open search bar so Home never returns stuck invisibly filtered.
  - tracked `mobilePushFromHome` so Note -> Note internal link navigation on mobile no longer flashes Home underneath.
  - auto-collapsed an empty mobile search bar (`mobileSearchOpen && !searchQuery.trim()`) on Home scroll.
  - added subtle trailing `›` chevrons (`#48484A`) on mobile Home grouped folder card rows for clear tap affordance.
  - added a quiet inline bottom footer inside mobile Note Reader (`← all notes` · `copy link` / `✓ copied`) for one-handed navigation.
  - made the desktop header folder breadcrumb clickable (opens sidebar + expands the active folder).
  - added a one-tap `Clear search` button in both desktop and mobile `No matching notes.` empty states.
- **self-hosted Inter font on non-Apple devices (`7e0a2ac`, `index.html`, `src/index.css`, `src/main.jsx`):** installed `@fontsource-variable/inter` (upright + italic), added pre-paint Apple platform detection (`html.platform-apple`), and forced `"Inter Variable", "Inter", sans-serif` sitewide on non-Apple devices while keeping native SF Pro on Apple devices.
- **native iOS push/pop slide transitions (`03a631e`, `src/App.jsx`, `src/index.css`):** replaced the rushed 18px/220ms transition with a 380ms `UINavigationController`-style push/pop (`100% <-> 0%` with left shadow and Home `-26%` parallax + dim, `cubic-bezier(0.32, 0.72, 0, 1)`), skipping the CSS slide on Safari native `popstate` swipe-back.
- **full-size floating glass chrome & swipe-back snapshot fix (`a29f96e`, `src/App.jsx`, `src/index.css`):** removed scroll-triggered `homeSearchCompact` and `noteChromeCompact` shrinking so all floating glass buttons stay full size, added a 2-rAF pre-`pushState` search bar collapse so Safari swipe-back never flashes an open search bar, and isolated Note `<header>` from parent transforms.

## 2026-12-21: OLED mobile Home overhaul, locked Liquid Glass & "why your ugc videos die" launch
- **Safari compositing & elastic glass physics (`d75df39`, `0cfae13`):** preserved mobile Home scroll position on Safari swipe-back, added elastic `42px <-> 98px` Share -> `✓ Copied` morph, tactile gel press physics, drop shadows on icons over bright charts, fixed WebKit compositing/animation fill-mode issues, and added `edge-fade-top-mobile` scrim to Mobile Home.
- **added `the 10-second cheat sheet` (`181990a`, `src/data/writingNotes.js`):** added 4 stage-by-stage diagnostic bullets to `why your ugc videos die` based on feedback from Sukreet (Founding Growth at August AI).
- **locked Liquid Glass & unified OLED mobile Home (`112c372`, `7099561`, `1a7596d`, `a196763`, `2200cff`, `8b2e51d`, `05c641e`, `8142ad4`):** unified mobile Home on OLED `#000000` with bio + socials above Apple Notes folder cards, added elastic bottom-right Search circle -> pill morph, expanded `Work` by default on desktop, tuned and locked Liquid Glass styling (`blur: 5px / tint: 0.25 / sat: 200% / rim: 0.10`), added clipboard fallback, and removed dev-only glass tuner controls.
- **standalone site architecture & prose rewrite (`2bcbfa2`, `195f13f`, `2ce4959`, `393062a`, `3124e95`, `15a169d`):** made `priyam.fyi` fully standalone (removed cassette deck links, moved `reach vs growth` native), renamed homepage to `hi, i'm priyam`, dropped redundant `find me` note, expanded `Work` and `side quests` notes into natural prose, and placed article cover images cleanly below the title and meta line.
- **published `why your ugc videos die` (`d0c3d09`, `3a4cc81`, `2720955`, `9718092`, `a3f296c`):** added the 4 Stages of Awareness short-form UGC article with editorial visuals, X-matched formatting, centered reader, resizable desktop sidebar, 1B+ India organic views intro sync, and unfinished horse visual in the broken funnel section.

## 2026-12-16: desktop layout polish, filmmaking lore & absolute OG URLs
- **lore & metadata (`8a3f47a`):** added 2016-2020 video direction and international screening lore (India, Boston, New York, Sydney), paywall prototyping note, and absolute `og:image` URL in `index.html`.
- **layout & mobile input (`5759435`):** polished native desktop Apple Notes layout and fixed mobile Safari search input zoom.

## 2026-12-14: responsive UX, keyboard nav, analytics & voice pass
- **UX & metadata (`d9f5980`, `3ca7e6e`):** shipped responsive UX fixes, keyboard navigation, `og-image.png`, analytics, and tightened early creative framing to short films, audio dramas, and stage plays.

## 2026-12-10: initial Apple Notes site launch
- **initial build (`b373ef7`, `f3a1ccb`, `2452eb6`):** scaffolded Vite + React + Tailwind CSS Apple Notes site for `priyam.fyi`, removed redundant two-versions block from `start here`, and tightened intro copy.
