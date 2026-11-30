# C. Component sources for the redesign

Researched 2026-11-30. Stack checked in the repo: `next@14.0.4` (app router), `react@18.3.1`, `tailwindcss@3.4.17`, `framer-motion@10.18.0` (installed versions from `node_modules`). Path alias `@/*` points at the repo root, `lib/` already exists, so a `lib/utils.ts` with `cn()` would sit next to `lib/validation.ts`.

Bundle sizes are bundlephobia gzip figures for the whole package including its transitive deps. Radix packages share internals (`primitive`, `presence`, `portal`, `dismissable-layer`, `focus-scope`...), so adding dialog + accordion + tabs costs less than the sum, roughly 20 kB gz for the three.

## The Tailwind 4 / React 19 trap

Most kits moved on in 2025. What that means concretely for this repo:

- **shadcn/ui**: the current CLI scaffolds Tailwind 4 + React 19 and writes `@import "tw-animate-css"` into CSS. Existing v3 apps "still work", but you must copy from the legacy docs (`ui.shadcn.com/docs/legacy`) or pin an old CLI. Do not run `npx shadcn@latest init` here, it will try to rewrite `globals.css` and `tailwind.config.js`.
- **tailwind-merge**: v3.x targets Tailwind 4. On Tailwind 3 use `tailwind-merge@^2.6` (6.9 kB gz).
- **tailwindcss-animate**: deprecated by shadcn in March 2025 in favour of `tw-animate-css` (Tailwind 4 only). It still works on Tailwind 3, but we do not need it, framer-motion or a few keyframes in `tailwind.config.js` cover the same ground.
- **Magic UI**: Tailwind 4 is the default, v3 versions live on `v3.magicui.design`.
- **Origin UI**: moved to Tailwind 4 on 2025-02-25 (v3 components under `/legacy/` URLs), then rebranded as coss ui, rebuilt on Base UI, not Radix. Not a fit.
- **Motion Primitives, Magic UI animated pieces, Aceternity**: import from `motion/react` (`motion@11.12+`, current is 14.x). We have `framer-motion@10`. Most hooks (`useScroll`, `useTransform`, `useInView`, `useMotionValue`, `animate`) exist in v10 with the same names, so a copy usually only needs `from 'motion/react'` changed to `from 'framer-motion'`. Watch for `motion.create()` (v11+, use `motion(Component)` in v10) and newer transition options. Upgrading to `motion` is a separate decision, not needed for this redesign.

## Table

| Component need | Recommended source | License | Deps added | Tailwind 3 OK? | Notes |
|---|---|---|---|---|---|
| Nav with mobile menu | Custom, mobile panel on the shared Dialog below | n/a | none (reuses Radix Dialog) | Yes | A full screen poster style menu is pure brand work. Using Dialog gives focus trap, Escape, scroll lock for free. Desktop nav is plain links, no NavigationMenu needed. |
| Buttons | Custom, shadcn `button.tsx` pattern (variants via `cva`) | MIT (shadcn), cva is Apache-2.0 | `class-variance-authority` 0.6 kB, `clsx` 0.5 kB, `tailwind-merge@^2.6` 6.9 kB | Yes | Optional: a plain `variant` map with template strings avoids all three. `@radix-ui/react-slot` (asChild) is not needed, Next `Link` can take the same classes. |
| Cards | Custom | n/a | none | Yes | Stencil heading, B&W photo, blue block. Nothing a kit adds here. |
| Badges | Custom (shadcn `badge.tsx` is 20 lines) | MIT | none beyond cva if used | Yes | Age group, "complet", "nouveau" tags. |
| Tabs / segmented control (timetable by age group) | `@radix-ui/react-tabs`, styled by us, shadcn v3 `tabs.tsx` as reference | MIT | ~8.7 kB gz standalone | Yes (React 16.8 to 19) | Roving focus, arrow keys, `aria-selected`, correct tabpanel wiring. Animated active pill with framer `layoutId`. A custom version is doable but tab keyboard semantics are easy to get wrong. |
| Accordion (FAQ) | Native `<details>/<summary>` custom, or `@radix-ui/react-accordion` | n/a / MIT | none, or ~8.4 kB gz | Yes | `<details>` is accessible, works without JS, and indexes well for FAQ content. Pick Radix only if we want single-open behaviour plus a height animation. Leaning native. |
| Dialog / sheet | `@radix-ui/react-dialog`, shadcn v3 `dialog.tsx` and `sheet.tsx` as reference | MIT | ~12.9 kB gz | Yes | The one primitive worth taking: focus trap, `aria-modal`, inert outside, scroll lock, portal. Sheet is the same Dialog with a side animation. Skip `vaul` (drawer): repo says "This repo is unmaintained", 18 kB gz. No dialog in the current codebase has `role="dialog"` / `aria-modal`, so this also fixes existing modals (`CheckoutModal`). |
| Form fields with inline validation | Custom, on top of existing `lib/validation.ts` | n/a | none | Yes | Native inputs, `aria-invalid`, `aria-describedby` pointing at the error, validate on blur then on change. `react-hook-form` + `zod` would be ~25 kB gz for forms that are already validated in tested code. Not worth it. |
| Select | Native `<select>` styled with Tailwind (custom chevron, `appearance-none`) | n/a | none | Yes | Best mobile UX (OS picker), zero JS. `@radix-ui/react-select` is 29.7 kB gz (Floating UI) for options like "U8 / U12 / ados / adultes". Only reach for it if a design truly needs rich option rendering. |
| Toast | `sonner` | MIT | ~9.2 kB gz | Yes (peer React ^18 or ^19, no Tailwind dependency) | Accessible live region, swipe to dismiss, unstyled mode so we can apply ink/cream/blue. Alternative: 40 lines custom with `role="status"` and AnimatePresence if we only toast "formulaire envoyé". |
| Marquee / ticker | Magic UI `marquee.tsx` (v3 version), pure CSS | MIT | none (two keyframes in `tailwind.config.js`) | Yes, take from `v3.magicui.design` | No motion import, just a duplicated row and `translateX`. Add `motion-reduce:[animation-play-state:paused]` and `aria-hidden` on the duplicate copies. Better than Motion Primitives `InfiniteSlider`, which needs `react-use-measure` and `motion/react`. |
| Image reveal (B&W photos, clip or mask on enter) | Custom with framer-motion `useInView` / `whileInView` + `clip-path` | n/a | none | Yes | Motion Primitives `InView` is a good reference (MIT, ~40 lines), copy and change the import. Gray to color on hover is a Tailwind `grayscale` utility. |
| Scroll-linked motion (parallax, progress, sticky stencil titles) | Custom with framer-motion `useScroll` + `useTransform` | n/a | none | Yes | Already in v10. Guard everything with `useReducedMotion`. No Lenis or GSAP needed. |
| Text effects (stencil headline stagger) | Custom, Motion Primitives `TextEffect` as reference | MIT | none after import rewrite | Yes | Keep headlines in the DOM as real text for SEO, split into spans only for the animation. |

## Kits evaluated

| Kit | Verdict | Why |
|---|---|---|
| shadcn/ui | Borrow patterns, copy by hand | MIT, copy and paste. Use legacy (Tailwind 3) snippets only, never the latest CLI. Its default look (rounded, gray, subtle) is the opposite of the brand, so we keep the structure and restyle everything. |
| Radix primitives | Use 2 packages (Dialog, Tabs), maybe Accordion | MIT, React 16.8 to 19 peers, headless, best in class a11y. Per package installs, no kit lock-in. |
| Aceternity UI | Skip | Own "Aceternity License", not MIT (third party sites claim MIT, the official licence page does not). Components target `motion/react` and newer Tailwind, some pull heavy deps (three.js, simplex-noise, @tabler/icons-react). Glowy SaaS aesthetic does not fit a stencil poster brand. |
| Magic UI | Borrow Marquee only | MIT. Tailwind 4 by default, v3 versions on `v3.magicui.design`. Most other pieces are SaaS decoration (shimmer, globe, particles). |
| Origin UI / coss ui | Skip | Now Tailwind 4 plus Base UI. Legacy v3 Radix versions exist but are frozen. |
| Motion Primitives | Use as reference for `InView` and `TextEffect` | MIT, small and readable, but imports `motion/react` (motion 11.12+) and some need `react-use-measure`. Rewrite imports to `framer-motion`. |
| 21st.dev | Inspiration only | Community registry, license and quality vary per component, many are Tailwind 4 / `motion/react` remixes of the kits above. Check each file's license before copying anything. |
| Headless UI | Skip | MIT, React 18 OK, but 61.5 kB gz as one package and duplicates what Radix gives us. |
| Base UI | Skip for now | MIT, React 17 to 19, good a11y, but brings `date-fns` peers and would mean a second primitive family alongside Radix. |
| React Aria | Skip | Excellent a11y, Apache-2.0, but heavy and a very different API for a small club site. |

## Borrow vs custom

Borrow behaviour, build the look. The brand (stencil type, hard edges, ink on cream, blue blocks, B&W photos) is the whole point of the redesign, and every kit ships a SaaS look we would strip anyway. So:

- **Borrow** the hard accessibility problems: Radix Dialog (mobile menu, sheets, existing checkout modal) and Radix Tabs (timetable). Copy the shadcn legacy files as starting points, then restyle.
- **Borrow** tiny, dependency free snippets: Magic UI Marquee (CSS only), Motion Primitives `InView` / `TextEffect` rewritten to `framer-motion`.
- **Build custom**: nav, buttons, cards, badges, FAQ on `<details>`, native select, form fields wired to `lib/validation.ts`, image reveal and scroll motion with framer-motion v10.
- **Toast**: `sonner` if we want polish, otherwise a 40 line custom component.

New deps to ask the owner to approve, in order of value:

1. `@radix-ui/react-dialog` (~13 kB gz)
2. `@radix-ui/react-tabs` (~9 kB gz, shares internals with Dialog)
3. `sonner` (~9 kB gz), optional
4. `clsx` + `tailwind-merge@^2.6` (~7 kB gz) for a `cn()` helper, optional, nice once variants grow. Not `tailwind-merge@3`.

Explicitly not adding: shadcn CLI, `tailwindcss-animate` / `tw-animate-css`, `vaul`, `@radix-ui/react-select`, `react-hook-form`/`zod`, `motion` upgrade, Aceternity anything.

## Sources

- shadcn Tailwind v4 notes: https://ui.shadcn.com/docs/tailwind-v4
- Magic UI v3 site: https://v3.magicui.design/docs/tailwind-v4
- Origin UI repo (Tailwind 4 on 2025-02-25, `/legacy/`): https://github.com/syntax-syndicate/origin-ui
- coss ui on Base UI: https://coss.com/ui/docs/radix-migration
- Aceternity licence: https://ui.aceternity.com/licence
- Motion Primitives source (`motion/react`, `react-use-measure`): https://github.com/ibelick/motion-primitives
- vaul unmaintained notice: https://github.com/emilkowalski/vaul
- Versions, licenses, peers: `npm view` on 2026-11-30. Sizes: bundlephobia API.
