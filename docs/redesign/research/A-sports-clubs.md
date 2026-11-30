# A. Sports clubs, climbing gyms, skate and parkour academies

Research for the pkba.vertiflow.fr redesign, captured 2026-11-30. Screenshots are viewport only (390x844 at 2x, 1440x900 at 1x), in `img/`. Extra inner-page captures at 390 are listed where they matter.

Picked 12 sites: 3 French climbing networks or close to home (Arkose, Block'Out, both with a Bordeaux gym), 4 parkour academies, 2 skate schools, 3 youth franchises known for parent conversion (Little Kickers, Goldfish, Movement youth). Two are included mainly as anti-patterns.

---

## 1. Arkose (FR, climbing, 47 gyms)

- URL: https://arkose.com, kids page https://arkose.com/bordeaux/tarifs-cours-resa/kids
- Screens: `img/A-arkose-390.png`, `img/A-arkose-1440.png`, `img/A-arkose-kids-step1-390.png`, `img/A-arkose-kids-step2-390.png`

Closest brand cousin to PKBA: B&W photo hero, huge wide display type, one accent colour (purple), grain texture.

- **/inscription: the 2-step picker is the single best pattern in this study.** Step 1 "Choisissez un niveau": stacked tappable cards per age band (4-6 ans, 7-10 ans, 11-14, 15-18) with session count and what is included. Step 2 "Choisissez un horaire": radio list of slots ("Les mercredis de 15:45 à 16:45", start date, 540 €) with a "5 / 10 places restantes" pill; full slots are greyed but still visible. Copy this for PKBA: age group, then créneau, then the form.
- **/inscription and /tarifs: audience tabs** at the top of the pricing page (Adultes / 12-25 / Enfants / Groupes) instead of one long table. PKBA equivalent: Baby / Enfants / Ados / Adultes.
- **/ (hero): B&W full-bleed photo + oversized display headline + one promo strip** below the headline ("Profite de -20% ..."). Works with Big Shoulders Stencil on cream; use the strip for "Stage de Noël, inscriptions ouvertes".
- **Header on mobile:** logo + a pill "Bordeaux v" selector under it + MENU text button. A pill under the logo is a good place for PKBA's "Gujan-Mestras" or season label.

## 2. Block'Out (FR, climbing, has Bordeaux)

- URL: https://www.blockout.fr, kids https://www.blockout.fr/enfants/, Bordeaux prices https://www.blockout.fr/bordeaux/tarifs-cours/
- Screens: `img/A-blockout-390.png`, `img/A-blockout-1440.png`, `img/A-blockout-tarifs-stages-390.png`

- **/stage and /tarifs: a plain 2-column price table** titled "Combien ça coûte chez Block'Out ?": "1h de stage 15€, Semaine de stage 1h 60€, 3h de stage 39€, Semaine 3h 180€". Honest, scannable, zero marketing. PKBA's stage prices (F1 25 €/jour etc.) should look exactly this blunt.
- **/ (top bar): scrolling announcement ticker** with 3 short facts (trial classes, holiday camp dates "Du 21 au 23 et du 28 au 30 décembre", 5 € Monday). Good for PKBA's current stage + Téléthon + fête du 16/01, but make each item a link (Block'Out's are not, which is a missed conversion).
- **/enfants structure:** hero with anchor chips (L'école / Team / Stages / Anniversaires / Trouver ma salle). PKBA can reuse the anchor-chip row on a single "Enfants" or "/cours" page.
- Avoid: their stage "En savoir plus" buttons point to `#`, and booking falls back to phone. Every CTA must land somewhere.

## 3. Movement Climbing + Fitness (US)

- URL: https://movementgyms.com, youth hub https://movementgyms.com/youth/
- Screens: `img/A-movement-390.png`, `img/A-movement-1440.png`

- **/ (hero mobile): two stacked full-width buttons right under the headline**, primary "Join now" (yellow fill) and secondary "Start your trial" (teal). On 390 both are in the first viewport. PKBA: "S'inscrire" (blue fill) + "Essai gratuit" (outline).
- **Header utilities:** a thin top row with "Select location" and account links, main nav below. PKBA can use the thin row for phone/Instagram and keep the main bar for 4 items.
- **/cours: youth programs split into 4 intents** (Weekly classes, Camps, Team, Parties). Clear mental model for parents; PKBA has the same 4 (cours annuels, stages, compétition/juges, anniversaires/privatisation).

## 4. SKATEYOGI (US, Brooklyn skate school)

- URL: https://www.skateyogi.com, kids https://www.skateyogi.com/kids-classes/youth, day camps https://www.skateyogi.com/day-camp/day-camp-overview
- Screens: `img/A-skateyogi-390.png`, `img/A-skateyogi-1440.png`, `img/A-skateyogi-kids-390.png`, `img/A-skateyogi-daycamp-390.png`

Best overall reference for the kids side of PKBA.

- **/ (hero): audience split in 2 buttons**, "Fall Kids Classes" and "Adult Classes", over a moving photo. Plus a sticky announcement bar "On-going registration for Juniors and Kids! Learn more". PKBA: "Enfants 3-12 ans" / "Ados & adultes".
- **/cours: one colour per age band** with a small caps age label above the name ("AGES 3-6 Juniors", "AGES 5-14 Kids & Teens", "AGES 11-15 Teens"). The colour coding of cards can be reused 1:1 in PKBA's timetable legend so a parent learns "blue = Kids" once.
- **/stage: the camp card anatomy.** Age chip ("FOR AGES 5-7"), 2-line description, a key-value box (Drop off 8:30-8:45, Pick up 12:45-1pm, Late pickup Not available), then "gear included" note and one button. Then an "At a glance" checklist (ratio 5:1, photo recap sent to parents daily, gear included, CPR certified) and an "Important information" block (cancellation, footwear, rainy days). This is the exact structure PKBA's /stage needs.
- **/stage pricing:** stacked cards with a per-week price and an early-bird line. Use for F1/F2 formulas.

## 5. The Motion Academy (AU, youth parkour)

- URL: https://themotionacademy.com.au, classes https://themotionacademy.com.au/classes/, holidays https://themotionacademy.com.au/school-holidays/
- Screens: `img/A-motion-academy-390.png`, `img/A-motion-academy-1440.png`, `img/A-motion-academy-classes-390.png`

Same sport, same audience, very parent-centric.

- **/ (hero): the age-labelled buttons ARE the hero CTAs.** Four pill buttons: "Mini Movers (2.5-5 yrs)", "Parkour Classes (4-17 yrs)", "Birthday Parties (6-16)", "School Holidays (5-16 yrs)". A parent finds their kid's age in 2 seconds. Strongest single idea for PKBA's home.
- **/cours: "Which class is right for my child..." cards**, each with a pictogram silhouette, a one-line eligibility rule ("For returning students age 7+ that have passed level 1"), then "Age: 7-17 / Duration: 1 hour" in large type. PKBA can do the same with stencil silhouettes from the flyer system.
- **/stage: price and hours in the first screen** ("Parkour Taster 9:30am-12:30pm, ages 5-13, $64.90"), early-bird code, "spaces fill up fast", then an embedded picker (location, session, date, children). Also a one-line late-arrival rule (15 min = misses the safety briefing). Good copy for PKBA's stage FAQ.
- **Trust:** "no need to wait for a new school term" + waitlist promise. PKBA should say "inscriptions toute l'année, essai gratuit".

## 6. Little Kickers (UK, kids football franchise)

- URL: https://www.littlekickers.co.uk, programme page https://www.littlekickers.co.uk/en-gb/programmes/classes/mega-kickers/
- Screens: `img/A-little-kickers-390.png`, `img/A-little-kickers-1440.png`

- **/cours (programme page): stat block at the top**: "AGE 5 years to 8th birthday / FREQUENCY Weekly" in big type before any paragraph. PKBA per-group pages or cards: Âge, Jour, Durée, Prix as 4 big facts.
- **/cours: FAQ per age group** written in parent questions ("Do parents need to stay during the session?", "Can my child join if they are new to football?"). PKBA should answer "Est-ce que je dois rester ?", "Il n'a jamais fait de sport, c'est grave ?", "Quelle tenue ?".
- **/ (trust): numbers band** (since 2002, 25 countries, 2,000 coaches). PKBA has its own: 105 adhérents, coachs diplômés, juges FFGym, years active.
- Hero is a single finder ("Where little feet score BIG" + postcode). Not relevant for a one-location club, skip the finder, keep the warm photo of real kids.

## 7. Goldfish Swim School (US, kids swim franchise)

- URL: https://www.goldfishswimschool.com
- Screens: `img/A-goldfish-390.png`, `img/A-goldfish-1440.png`

- **/inscription: "not sure which level?" fork.** Section "It's time to take a swim!" offers 2 paths: take the free assessment if unsure, or register directly if you know the level. PKBA: "Vous ne savez pas quel groupe ? Venez à une séance d'essai" vs "Je connais le groupe, je m'inscris".
- **/stage + /boutique: seasonal campaign in the hero** ("Give them skills, not stuff", holiday packages = gift cards). PKBA could run "Offrez un stage de Noël" or a boutique gift in December.
- **Trust strip at the very top** ("Awarded best swim school 10 years running"), ratio 4:1 shown as a fact. PKBA top bar could carry one proof line.
- Avoid: busy illustration and 3 different CTA colours; PKBA should keep one blue CTA style.

## 8. Parkour Academy Dubai / PARKOUR DXB

- URL: https://www.parkour.ae, classes https://www.parkour.ae/about-our-classes
- Screens: `img/A-parkour-ae-390.png`, `img/A-parkour-ae-1440.png`

- **/ (CTA discipline): one action repeated everywhere**, "Book a free trial class", in the header, the hero, after the parent section ("Unlock your child's full potential") and at the bottom. PKBA: one primary verb everywhere ("Essai gratuit" or "S'inscrire"), never 4 different ones.
- **Floating WhatsApp button** bottom right on mobile. PKBA runs on WhatsApp with parents, a floating WhatsApp or "Écrire au club" bubble fits better than a contact form.
- **/tarifs: 2 plan cards** (2x/week "Most popular", 3x/week), pro-rated automatically by start date, payment in instalments. PKBA: "1 cours / 2 cours par semaine" cards, "paiement en 3 fois", "tarif au prorata si vous arrivez en cours d'année".
- Hero type is a condensed display face in orange on dark photo, very close to the stencil-on-photo look PKBA wants.

## 9. Tempest Freerunning Academy (US)

- URL: https://tempestacademy.com, rates https://tempestacademy.com/class-rates
- Screens: `img/A-tempest-390.png`, `img/A-tempest-1440.png`

- **Visual reference only:** italic condensed caps over a full-bleed shot of the gym, strong "real facility" energy. Good mood for PKBA's hero video or photo.
- **/tarifs: complete price list on one page**, drop-in $40, membership 1/2/3 classes per week, 12-week prepay, sibling discount 10%, registration fee. PKBA should show the sibling discount ("-10 % à partir du 2e enfant" if it exists) and the licence/adhésion line just as explicitly.
- Avoid: "Jump to schedule" leads to an empty widget and "call us to reserve", booking needs a phone call plus a waiver. Exactly the friction to remove.

## 10. GOSKATE (US, skate lessons network)

- URL: https://goskate.com
- Screens: `img/A-goskate-390.png`, `img/A-goskate-1440.png`

- **/ (promise headline):** "Your child can learn to skateboard in just 4 lessons" right under the hero. A concrete, parent-language outcome beats "passion" copy. PKBA: "En 1 séance, votre enfant repart avec ses premiers sauts de précision".
- **Top utility bar with star rating + review count** (a 5-star rating line above the nav). PKBA has Google reviews; show the rating near the CTA.
- Avoid: lead-capture bar + chat widget + finder all fighting in the first screen on mobile.

## 11. Paramount Parkour (UK)

- URL: https://paramountparkour.com, calendar https://paramountparkour.com/pages/calendar
- Screens: `img/A-paramount-parkour-390.png`, `img/A-paramount-parkour-1440.png`, `img/A-paramount-parkour-calendar-390.png`

- **/horaires: week strip day picker.** A row "l m m j v s d" with dates, current day circled, arrows for week, then the day's slots grouped by time. This is the native mobile timetable pattern (same as bsport/Mindbody widgets). See the synthesis section below for how to make it better than theirs (their slot cards are bloated, one slot per screen).
- **Nav worth copying:** "Calendar" and "Sign up" are top-level items, not buried under "Sessions".
- Avoid: the home hero is "Shop now" for merch. Boutique must never be the home CTA.

## 12. Parkour Generations (UK, pioneer org)

- URL: https://parkourgenerations.com
- Screens: `img/A-parkour-generations-390.png`, `img/A-parkour-generations-1440.png`

- **Anti-pattern for /:** on mobile the first screen is a lead form (name, phone, email, "where did you hear about us") for a free PDF. A parent who wanted the timetable bounces. Never gate basic info.
- Worth borrowing: the partner/accreditation logo row (UKActive, YMCA...) as a trust band. PKBA: FFGym, Ville de Gujan-Mestras, COBAS, sponsors.

---

## What do the best sports and youth club sites do to convert a parent in under a minute?

1. **They route by age in the first screen.** Motion Academy's hero buttons carry the age range in the label ("Parkour Classes (4-17 yrs)"); SKATEYOGI splits Kids / Adults; Little Kickers and Arkose name each group with its age band. The parent's first question is "is there something for my 6-year-old", answer it before anything else.
2. **One primary action, repeated, with the same wording.** Parkour DXB says "Book a free trial class" 4 times and nothing else; Movement has exactly 2 buttons (join, trial). Secondary actions are outline buttons, never a third colour.
3. **A risk-free first step.** Free trial (Parkour DXB, Movement), assessment if unsure (Goldfish), join anytime with pro-rata (Motion Academy, Parkour DXB). PKBA should headline "Séance d'essai gratuite" and "inscriptions toute l'année".
4. **Facts in big type, prose second.** Little Kickers' "AGE / FREQUENCY" block, Motion's "Age: 7-17 / Duration: 1 hour", SKATEYOGI's drop-off/pick-up table, Block'Out's price table. Day, time, age, price, place, visible without reading a paragraph.
5. **Price is visible, not "contact us".** Block'Out and Tempest publish everything; Arkose shows price next to each slot. Hidden prices are the most common reason a parent leaves for a competitor.
6. **Availability creates urgency honestly.** Arkose's "5 / 10 places restantes" and greyed full slots; Motion's "spaces fill up fast". PKBA can show "complet" / "plus que 3 places" per créneau, even updated by hand.
7. **Proof the kid is safe and the parent stays informed.** Ratios (5:1, 4:1), certified coaches, CPR, "photo recap sent to parents daily" (SKATEYOGI), parent FAQs ("do I need to stay?"). PKBA: coachs diplômés, encadrement, assurance FFGym, WhatsApp parents.
8. **No friction walls.** The losers in this set gate content behind a lead form (Parkour Generations), push merch in the hero (Paramount), or end in "call us to reserve" plus a waiver (Tempest). The path is: age group, slot, short form, done.

Applied to PKBA's home on a 390px screen, first viewport: stencil headline + B&W photo, 3 age buttons (3-5 ans / 6-12 ans / Ados & adultes), one blue "Séance d'essai gratuite" button, one promo strip for the current stage. Second viewport: this week's timetable preview and prices.

## What is the clearest pattern for a weekly timetable on mobile (6 days, ~15 slots, color-coded categories)?

**Recommendation: a day-tab strip (Lun Mar Mer Jeu Ven Sam) on top, and under it a compact vertical list of that day's slots, one row per slot, with a coloured left bar per category and a legend that doubles as a filter.**

Why: a 6-column grid on 390px gives ~55px columns, unreadable labels and horizontal scroll. Paramount's week strip proves the day picker; Arkose's slot rows ("Les mercredis de 15:45 à 16:45 / 540 € / 5/10 places") prove a row can hold time, group, price and availability in ~70px. SKATEYOGI's colour per age band shows the colour coding parents learn once and recognise everywhere.

Concretely for /horaires:

- **Day tabs:** 6 equal tabs, sticky under the header, default to today (or Wednesday on Sunday), each with a small dot count of slots. Swipe left/right also changes the day.
- **Slot row:** left 4px bar in the category colour, time in large bold (`17:00 - 18:00`), group name with age ("Enfants 6-8 ans"), place on a second line in small text ("Gymnase X, Gujan"), optional right-aligned status chip ("Complet", "3 places"). Tapping a row opens the group detail or deep-links to `/inscription?groupe=...`. Aim for 3 to 5 rows per day so the whole day fits one screen with no inner scroll.
- **Legend as filter chips:** above the tabs, chips per category (Baby, Enfants, Ados, Adultes, Compétition) in their colour. Tapping "Enfants" filters all days; the day dots update. A parent with one kid sees only their 2 relevant slots.
- **"Toute la semaine" toggle:** a secondary view that stacks all 6 days vertically (day heading + rows), for parents who want to compare, and for print/screenshot to WhatsApp.
- **Desktop (1440):** switch to a true 6-column grid with the same coloured blocks, time on the left axis. Same data, same colours.
- **Colour use with PKBA's palette:** the category colours must stay readable on cream `#F4F2E7`. Use PKBA blue for the main kids category, ink black for adults, and 2 or 3 additional muted tones; always pair colour with a text label so it works in B&W print and for colour-blind parents.
- **Do not:** use an embedded Google Calendar or a booking widget that shows one slot per screen (Paramount), hide the timetable behind "call us" (Tempest), or rely on a downloadable PDF/JPEG of the planning as the only version.
