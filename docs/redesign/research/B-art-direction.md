# B. Art direction: editorial, brutalist and poster-like sport sites

Research for the pkba.vertiflow.fr redesign, captured 2026-11-30. Screenshots are viewport only, 390x844 (mobile UA) and 1440x900, in `img/`. Cookie banners were hidden with injected CSS (nothing was clicked or accepted), so a few modals still show. Footer captures are named `B-<slug>-footer-<w>.png`.

Brand reminder: Big Shoulders Stencil display, Montserrat body, blue `#006AFF`, ink `#0A0A0A`, cream `#F4F2E7`, B&W photos, poster layouts. Audience: parents on mobile. Borrow ideas only, never their branding or imagery.

Caveats:

- Many brand homepages were running Black Friday / Cyber Monday promos on capture day, so heroes show sale copy. Judge the layout, not the message.
- The galleries were hard to use from a script: Lapa Ninja returns 403, Siteinspire and Godly render client side, Mobbin needs a login (not used). References come from the Awwwards sports category plus known sport, skate and running brands, all checked live.
- The motion notes come from scanning each homepage's DOM and same-origin stylesheets at 1440. "Scroll-driven CSS" means an `animation-timeline` / `view-timeline` rule was found, and "reduced-motion CSS" means a `prefers-reduced-motion` rule was found. Shopify themes ship some of these by default.
- Parkour Generations is covered in `A-sports-clubs.md`. Hyrox (Cloudflare wall), Nike SB (consent wall), Break Point (loader only) and Dime (country modal) were dropped. brooklyntrackclub.com is now a gambling site, so do not link it.

---

## 1. Overall art direction

### 1.1 Storror (UK parkour team and brand)

- URL: https://www.storror.com
- Screens: `img/B-storror-390.png`, `img/B-storror-1440.png`, `img/B-storror-footer-390.png`, `img/B-storror-footer-1440.png`
- The closest sibling, from the same sport. It puts a full-width ink block with one centred cause statement ("20% of every order to the NSPCC...") above the shop. **Where:** the home "Pourquoi PKBA" or "Association" block. Use a single ink band with one sentence in Montserrat medium and two outline buttons ("Adhérer", "Faire un don").
- Category tabs set as huge type that fades to grey when inactive ("ALL PRODUCTS / UNDER £50 / UNDER £35"). **Where:** the `/cours` age filter (Baby / Enfants / Ados / Adultes) in Big Shoulders at about 40px, with the active tab in ink and the others at 35% opacity. It works as a horizontal scroll on mobile.
- An acid-yellow announcement strip with arrows. **Where:** the PKBA top strip in `#006AFF` with cream text, for one message at a time (stage de Noël, Téléthon 5/12).

### 1.2 Sixes Social Cricket (UK, Awwwards sports)

- URL: https://sixescricket.com
- Screens: `img/B-sixes-390.png`, `img/B-sixes-1440.png`, `img/B-sixes-footer-390.png`, `img/B-sixes-footer-1440.png`
- The best "poster on the web" example. Four stacked lines of heavy slab caps ("NOTHING BEATS HITTING SIXES") overlap a photo strip, with one flat background colour (oxblood) and one accent (magenta). **Where:** the home hero. Big Shoulders Stencil at about 18vw on mobile, cream on ink, with the B&W photo band entering under the last line. It is the Instagram poster made responsive.
- Strictly two colours plus cream. **Where:** a site-wide rule: ink and cream for surfaces, `#006AFF` only for CTAs, links and one block per page. Never use blue for large text on photos.
- Avoid: the photo pattern is repeated three times and the extra magenta reads as party. Keep one photo per poster.

### 1.3 Bandit Running (NYC running brand)

- URL: https://banditrunning.com
- Screens: `img/B-bandit-390.png`, `img/B-bandit-1440.png`, `img/B-bandit-footer-390.png`, `img/B-bandit-footer-1440.png`
- A monochrome, grainy textured hero with a light condensed headline bottom left and a tiny outline CTA ("ENTER HERE →"). It is aggressive in energy but premium in execution, because the type sits low and small next to a lot of dark space. **Where:** the `/stages` hero over a B&W photo with a 6% grain overlay (CSS `background-image` noise PNG, not a filter).
- The "REP TRACKER" list of yellow chips (done / live / upcoming). **Where:** a schedule pattern for the stage de Noël days or the weekly planning: past slots muted, the current one filled blue, upcoming outlined.
- The arrow-in-the-label convention ("THE MEMBERSHIP →", "ENTER HERE →"). **Where:** all PKBA text links and secondary buttons, as uppercase Montserrat 600 at 13px plus a → glyph.

### 1.4 Satisfy Running (Paris running brand)

- URL: https://satisfyrunning.com
- Screens: `img/B-satisfy-390.png`, `img/B-satisfy-1440.png`, `img/B-satisfy-footer-390.png`, `img/B-satisfy-footer-1440.png`
- A heavy display headline paired with a monospace kicker ("WINTER DROP") and a monospace nav. The second typographic voice gives an editorial, lab-notebook feel. **Where:** add a mono accent (for example `JetBrains Mono` or `IBM Plex Mono`, or Montserrat in uppercase with tracking if no new font is wanted) for kickers, dates and metadata: "SAISON 2026/27", "MER. 14:00 · GUJAN".
- A pale cream newsletter band ("New drops") in the footer, with the input and black button on one line. **Where:** the PKBA "Recevoir les infos du club" band on `#F4F2E7`.

### 1.5 Palace Skateboards (London skate brand)

- URL: https://www.palaceskateboards.com
- Screens: `img/B-palace-390.png`, `img/B-palace-1440.png`, `img/B-palace-footer-390.png`, `img/B-palace-footer-1440.png`
- A warm off-white page background (almost exactly PKBA cream) with a cut-out subject. The cream reads as paper and premium, not as "unstyled white". **Where:** confirms `#F4F2E7` as the default page background, with ink sections as the exception.
- A stacked condensed caps list where only the current item is full colour and the neighbours fade ("LONDON SHOP / FIRST HOLIDAY BITS NOW LIVE / BEIJING SHOP"). **Where:** the home "Actus" teaser: three headlines stacked in Big Shoulders, the latest in ink and older ones fading to 30%.

### 1.6 Tracksmith (Boston running brand, premium benchmark)

- URL: https://www.tracksmith.com
- Screens: `img/B-tracksmith-390.png`, `img/B-tracksmith-1440.png`
- Included for its restraint: thin uppercase nav, generous letter-spacing and one photo. **Where:** nav labels and kickers at 12 to 13px uppercase with 0.08em tracking.
- Anti-pattern: a heavy dark overlay on the photo makes the headline and buttons almost unreadable. PKBA rule: never put more than a 35% ink scrim on a photo. Put type on a solid block next to the photo instead.

---

## 2. Navigation

### 2.1 Stüssy (streetwear)

- URL: https://www.stussy.com
- Screens: `img/B-stussy-390.png`, `img/B-stussy-1440.png`, `img/B-stussy-footer-390.png`, `img/B-stussy-footer-1440.png`
- The desktop nav is a plain vertical text list in the left gutter (tiny caps), with the photo framed in white space rather than full bleed. It looks like a magazine contents column. **Where:** a possible desktop pattern for `/club` or `/actualites` sub-navigation (Histoire / Bureau / Partenaires / Documents).
- On mobile the header carries only the logo plus three words: "SEARCH BAG MENU". **Where:** the PKBA mobile header: logo left, then "S'INSCRIRE" (blue text) and "MENU" as words, not icons. Parents understand words faster than a hamburger.

### 2.2 World Chase Tag (competitive tag league, closest sport cousin)

- URL: https://www.worldchasetag.com
- Screens: `img/B-wct-390.png`, `img/B-wct-1440.png`, `img/B-wct-footer-390.png`, `img/B-wct-footer-1440.png`
- A two-tier header: a tiny utility row (Find a Quad, Athlete licence, Academy) above the main nav, with a red active underline. **Where:** the PKBA utility row (Instagram, Facebook, contact, "Espace adhérent") above the 4 main items (Cours, Stages, Club, Actus), with a 3px blue underline for the active page.
- Audience doors right under the hero, as four dark cards: Fans / Athletes / Parents & Kids / Gyms & Clubs. **Where:** a PKBA "Vous êtes..." row: Parent d'un enfant / Ado / Adulte / Entreprise ou mécène, each card linking to its own page.
- A "NEXT UP" line with date, place and countdown ("5-6 Dec · Rotterdam · in 5 days"). **Where:** under the home hero: "PROCHAIN · Téléthon · sam. 5 déc · Gujan · dans 5 jours".

### 2.3 Palace pill nav (see 1.5)

- Screens: `img/B-palace-390.png`, `img/B-palace-1440.png`
- A single floating black pill holding the logo and four words, centred over the hero. On mobile it shrinks to logo + "MENU". **Where:** a candidate for the PKBA sticky header after scroll: an ink pill containing the stencil "PKBA" mark plus "Cours · Stages · Club · S'inscrire", which keeps the hero clean.

### 2.4 Rapha (premium cycling)

- URL: https://www.rapha.cc
- Screens: `img/B-rapha-390.png`, `img/B-rapha-1440.png`, `img/B-rapha-footer-390.png`, `img/B-rapha-footer-1440.png`
- A mobile bottom tab bar (help, search, account, basket, menu) floats as a white rounded bar at the thumb. **Where:** consider a 3-item bottom bar for PKBA on mobile only (Cours / S'inscrire / Contact), since parents browse one-handed. It is optional and should be tested against a sticky "S'inscrire" button.
- Condensed caps for section heads ("BEST OF SALE") in a small size, with plenty of space around. This shows condensed type can be quiet. **Where:** PKBA section heads at 28 to 36px rather than at poster size everywhere.

---

## 3. Hero

### 3.1 Sixes (see 1.2): stacked poster headline

- Screens: `img/B-sixes-390.png`, `img/B-sixes-1440.png`
- The mobile version keeps four full-width lines and the CTA ("BOOK") stays in the header, so nothing competes with the headline. **Where:** the PKBA home hero on mobile: "BOUGE. / GRIMPE. / SAUTE." (or the current slogan) as full-width lines, with the blue "S'inscrire" pill pinned in the header.

### 3.2 Pas Normal Studios (Copenhagen cycling)

- URL: https://pasnormalstudios.com
- Screens: `img/B-pns-390.png`, `img/B-pns-1440.png`, `img/B-pns-footer-390.png`, `img/B-pns-footer-1440.png`
- A split hero of two tall portraits side by side on desktop, collapsing to one on mobile. Type is set tight and big bottom left, with a small outline CTA. **Where:** the `/cours` hero: one child photo plus one adult photo side by side, headline "De 4 à 99 ans".
- A flagship-store photo strip in the footer (Copenhagen, Palma, Taipei). **Where:** the PKBA "Où on s'entraîne" strip: 3 B&W photos of the spots (gymnase, plage, spot street) with the place name under each.

### 3.3 Baztan Race (French Basque bike race, Awwwards HM Oct 2026)

- URL: https://baztan-race.com
- Screens: `img/B-baztan-390.png`, `img/B-baztan-1440.png`
- A French-language hero mixing a regular weight line ("Sur les traces du") with a wide display word in neon ("BASAJAUN"). The mix of two weights in one headline is what makes it feel crafted. **Where:** a PKBA headline pattern: a Montserrat line plus a Big Shoulders Stencil keyword in blue, for example "Le parkour, / À GUJAN".
- Pill buttons with an arrow-in-circle ("Résultats 2026 ↗", "Photos ↗"). **Where:** secondary CTAs on the hero ("Voir les stages ↗").

### 3.4 LA28 (Olympic Games)

- URL: https://la28.org
- Screens: `img/B-la28-390.png`, `img/B-la28-1440.png`
- A heavy extended headline set directly on a bright, evenly lit group photo, with one black CTA block. A countdown sits on a solid band below the photo on mobile. **Where:** a "Fête du club 16 janvier" event hero, with the countdown set in Big Shoulders digits on an ink band below the photo.

### 3.5 Union Bordeaux Bègles (local rugby club)

- URL: https://www.ubbrugby.fr
- Screens: `img/B-ubb-390.png`, `img/B-ubb-1440.png`, `img/B-ubb-footer-390.png`, `img/B-ubb-footer-1440.png`
- Local reference (Gironde) that parents will know. A condensed italic headline on the photo is followed straight away by a solid club-colour band "PROCHAINS MATCHS" with a countdown and two pill buttons (Calendrier, Billetterie). **Where:** the PKBA home "Cette semaine" band in `#006AFF` right under the hero: next class or event, then "Planning" and "S'inscrire".
- Avoid: a floating chatbot plus a social-icon rail plus a carousel overload the mobile hero.

---

## 4. Footer

### 4.1 Sixes (see 1.2): giant wordmark footer

- Screens: `img/B-sixes-footer-390.png`, `img/B-sixes-footer-1440.png`
- Columns of links, then a full-width wordmark ("PARTY CRICKET") in the accent colour at the very bottom. **Where:** a PKBA footer ending with "PARKOUR BASSIN D'ARCACHON" in Big Shoulders Stencil at full width, cream on ink. This is the signature moment of the site.
- A rotated circular "SIGN UP" sticker on the newsletter card. **Where:** a single round stencil badge "ESSAI GRATUIT" on the inscription card, used once only.

### 4.2 World Chase Tag (see 2.2): action cards before the links

- Screens: `img/B-wct-footer-390.png`, `img/B-wct-footer-1440.png`
- Above the classic link columns sit three dark cards with a title, one sentence and a red arrow link (Sponsor, Invest, Newsroom). **Where:** the PKBA pre-footer: "Devenir partenaire" (mécénat, rescrit), "Faire un don", "Presse et documents".

### 4.3 Palace (see 1.5): all-caps link columns

- Screens: `img/B-palace-footer-390.png`, `img/B-palace-footer-1440.png`
- Four short columns of bold condensed caps with micro labels ("DO WATCH THAT", "BORING STUFF"), plus a mailing-list field and a big logo mark. The playful micro labels add voice at no cost. **Where:** PKBA column labels with personality, for example "SUIVRE LE CLUB", "LE CÔTÉ ADMIN" (statuts, mentions légales, RGPD).

### 4.4 Pas Normal Studios and Rapha: mobile accordions

- Screens: `img/B-pns-footer-390.png`, `img/B-rapha-footer-390.png`
- On mobile, link groups collapse into `+` accordions (Customer care, About), while social links and legal stay open. **Where:** PKBA mobile footer: accordions for "Le club" and "Infos pratiques". Keep the address, phone, Instagram and Facebook visible without a tap.

### 4.5 Satisfy (see 1.4): monospace footer

- Screens: `img/B-satisfy-footer-1440.png`
- The brand paragraph and all links are set in mono, which looks like a technical sheet. **Where:** use the mono accent for the PKBA footer's legal line (SIRET, RNA, address, "Association loi 1901").

---

## 5. Motion and micro-interactions

What the scan found (homepage, 1440):

| Site | Scroll-driven CSS | Reduced-motion CSS | Libraries / media |
|---|---|---|---|
| Storror | yes | yes | none detected |
| Satisfy | yes | yes | none detected |
| Bandit | yes | yes | 6 `<video>`, marquee |
| Sixes | yes | yes | Swiper, marquee, 4 `<video>` |
| Stüssy | yes | no | Swiper, marquee, 2 `<video>` |
| World Chase Tag | no | yes | Webflow interactions |
| Pas Normal | no | yes | Swiper |
| Rapha, UBB | no | yes | none detected |
| Palace | no | no | none detected (motion is a JS crossfade of the stacked list) |

None of the premium sites use GSAP or Lenis smooth scroll on the homepage. Their motion is CSS-first and small.

Patterns worth borrowing:

- **Ticker strip (Ciele, Stüssy, Bandit, Sixes).** Ciele runs a slow marquee of italic slogans under the hero ("move people to movement · everybody run"), see `img/B-ciele-1440.png`. **Where:** one PKBA ticker under the hero: "COURS ENFANTS · ADOS · ADULTES · STAGES VACANCES · GUJAN-MESTRAS". Build it in pure CSS `transform: translateX` with a duplicated track, pause it on hover and focus, and make it static under `prefers-reduced-motion: reduce`.
- **Stacked-list crossfade (Palace).** The hero headline list cycles focus every few seconds. **Where:** the home actus teaser, with the active line moving down every 4s. Use opacity only, stop on hover, and show it static in reduced motion.
- **Scroll reveal via CSS (Storror, Satisfy, Bandit).** Sections fade and rise 16 to 24px as they enter. **Where:** PKBA section titles and cards. Use `animation-timeline: view()` with `animation-range: entry 0% entry 40%`, wrapped in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Browsers without support just show the final state, with zero JS.
- **Poster headline wipe.** Not seen as such, but it is the natural extension of Sixes / Bandit: each line of the stencil headline is revealed by a `clip-path: inset()` wipe, staggered 60ms, played once on load and limited to the hero. It costs no layout or paint beyond the text box.
- **Photo hover (Rapha, Pas Normal cards).** Image scale 1.00 to 1.03 over 400ms with an ease-out curve, and the caption arrow slides 4px. **Where:** PKBA cours and actus cards. On touch devices skip the hover and use a `:active` press state (scale 0.98).
- **Duotone on hover or in view.** A B&W photo gains the blue duotone (multiply layer of `#006AFF` at 0 to 60% opacity) when hovered or when in view. **Where:** the "Vous êtes..." audience cards (see 2.2). Animate only the overlay's opacity.
- **Live state chips (Bandit rep tracker, WCT "NEXT UP").** A small pulsing dot for "en cours" / "inscriptions ouvertes". Use one dot, a 2s pulse on `opacity` and `transform: scale`, and no pulse in reduced motion.
- **Avoid:** autoplay background video on mobile (Bandit, Sixes and Stüssy load 2 to 6 videos), smooth-scroll hijacking, parallax on large photos, and Swiper hero carousels (Satisfy, Sixes, UBB), which hide content parents need and cost LCP.

---

## Secondary references (one idea each)

- District Vision, https://districtvision.com, `img/B-districtvision-390.png` / `-1440.png`: tiny sans nav plus a half-width photo on grey. Shows how much white space premium needs.
- Ciele Athletics, https://cieleathletics.com, `img/B-ciele-390.png` / `-1440.png`: the italic slogan ticker described above.
- Polar Skate Co., https://polarskateco.com, `img/B-polar-390.png` / `-1440.png`: a centred circular logo mark with nav as plain bold caps words on both sides.
- Highsnobiety, https://www.highsnobiety.com, `img/B-highsnobiety-390.png` / `-1440.png`: condensed caps headlines under a square image on mobile ("THE YEAR'S BEST MENSWEAR THAT YOU CAN ACTUALLY BUY") is a good model for PKBA actus cards. The inverted-chip active category ("HIGHSNOBIETY KNITWEAR") works as an actus filter.
- SOAR Running, https://www.soarrunning.com, `img/B-soar-390.png` / `-1440.png`: a dark full-bleed hero with a centred, tiny, quiet CTA and one acid-yellow basket button. Shows one accent used once.
- FieldRank, https://www.fieldrank.run, `img/B-fieldrank-390.png` / `-1440.png`: mono numbers in tables. Useful for a planning or results table (créneaux, tarifs).

---

## How can stencil/condensed display type and B&W photography feel premium and not cheap or aggressive?

1. **Scarcity of the display face.** Use Big Shoulders Stencil only for one headline per screen plus the footer wordmark. Everything else (section heads, nav, cards) uses a regular condensed weight or Montserrat. Rapha and Palace show condensed caps at small sizes reading as refined. Sixes shows the poster effect working because it happens once per screen.
2. **Large size, light touch around it.** Set it very big (14 to 20vw on mobile) with tight leading (0.85 to 0.9) and plenty of empty cream or ink around it. Cheap looks come from medium-sized stencil crammed next to other elements. Never use outline, drop shadows, skew or several colours on the stencil.
3. **Paper, not white.** The cream `#F4F2E7` page (Palace) plus ink blocks reads as print. Avoid pure `#FFFFFF` and pure `#000000` large areas; use `#0A0A0A` and cream.
4. **Type next to photos, rarely on them.** Put the headline on a solid block that overlaps the photo edge (Sixes, UBB band) instead of over a dark scrim (the Tracksmith anti-pattern). When it has to go on a photo, choose images with calm negative space and keep the scrim at 35% or less.
5. **Curate the B&W.** Use the same grade on every photo (lifted blacks, soft contrast, light 4 to 6% grain, as in Bandit), and show real kids smiling or concentrating, never fear or falls. Grade consistency is what separates "editorial" from "photocopy". Duotone in blue is a hover or accent state, not the default.
6. **One colour with a job.** Use `#006AFF` only for actions and one highlight block per page. Blue never sits on headlines laid over photos.
7. **A calm second voice.** A mono or tracked uppercase kicker for dates and metadata (Satisfy, WCT "NEXT UP") adds an editorial, organised feel that reassures parents: dates, ages and prices are always spelled out plainly next to the bold type.
8. **Friendly words.** Use warm verbs in French ("Viens essayer", "On s'entraîne où ?") rather than commands or "extreme" vocabulary. Poster type plus kind copy reads as confident, not aggressive.

## Which motion makes the site feel alive without hurting performance or prefers-reduced-motion users?

- **CSS-first and compositor-only.** Animate `transform`, `opacity` and `clip-path` only. Use no smooth-scroll library, no GSAP for basics, and no parallax. None of the premium references needed them.
- **A few signature moves, each played once:** the stencil headline line wipe on load (hero only), section titles rising 16px on entry via `animation-timeline: view()`, card image scale 1.03 on hover, and the duotone overlay on hover or in view.
- **One perpetual motion at most:** the ticker strip, slow (around 40s per loop), pausable on hover and focus, and frozen when the tab is hidden.
- **Progressive enhancement:** wrap scroll-driven rules in `@supports (animation-timeline: view())`. Unsupported browsers show the final static state, so content is never hidden waiting for JS. Never start content at `opacity: 0` outside the `@supports` and media-query guard.
- **Reduced motion:** put all motion under `@media (prefers-reduced-motion: no-preference)`, so the default is static. Under `reduce`, the ticker becomes a static line, crossfades become instant, and hover changes colour or underline instead of scale.
- **Media discipline:** no autoplay video on mobile. Serve one poster image (AVIF or WebP, `fetchpriority="high"` for the hero) and, if video is wanted, a click-to-play clip. Keep the hero LCP under 2.5s on 4G.
- **Tactile feedback for touch:** a `:active` scale of 0.98 on buttons and cards (100ms) and visible `:focus-visible` rings in blue. These are cheap and make the site feel responsive on phones, which is where parents are.
