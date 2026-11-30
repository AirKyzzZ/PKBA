# D. Forms and checkout UX research

Scope: `/inscription`, `/stage`, `/boutique` (+ product pages), `/checkout`. Audience: parents of kids 3 to 12, mostly on a phone.

Constraint for the redesign: restyle only. Fields, validation logic and endpoints stay. Anything that would need a field, flow, copy-with-legal-weight or validation change is listed separately in section 3 for the owner to decide.

Code audited at commit `1b4ce95` (branch `feature/refonte-site`). Line numbers refer to that commit.

## 1. Principles

### Form structure

1. **Visible label above every field, programmatically tied to it.** Labels above fields keep inputs full width on mobile and stay visible while the keyboard covers half the screen. Associate with `<label for>` + `id` (preferred) or by wrapping. Sources: [NN/g, Website Forms Usability: Top 10](https://www.nngroup.com/articles/web-form-design/), [Baymard, mobile checkout forms](https://baymard.com/research-articles/mobile-ecommerce-checkout-forms), [W3C WAI, Labeling controls](https://www.w3.org/WAI/tutorials/forms/labels/).
2. **No placeholder as label or as hint.** Placeholders vanish on typing, are read as prefilled values, and are often low contrast. Put format hints as persistent helper text under the label. Source: [NN/g, Placeholders in form fields are harmful](https://www.nngroup.com/articles/form-design-placeholders/).
3. **Single column, logical order, related fields grouped.** One field per row except short related pairs. Group with `fieldset`/`legend` and visual regions. Sources: [NN/g Top 10](https://www.nngroup.com/articles/web-form-design/), [Laws of UX, Law of Proximity](https://lawsofux.com/law-of-proximity/), [Laws of UX, Law of Common Region](https://lawsofux.com/law-of-common-region/), [Laws of UX, Chunking](https://lawsofux.com/chunking/).
4. **Mark required fields with an asterisk and also mark optional ones.** Asterisk must be high contrast and backed by `required`/`aria-required`. 94% of sites fail to mark both consistently. Sources: [NN/g, Required fields](https://www.nngroup.com/articles/required-fields/), [Baymard mobile checkout forms](https://baymard.com/research-articles/mobile-ecommerce-checkout-forms).
5. **Fewer visible fields beats fewer steps.** Average checkout has 11.3 fields, most need 8. Field count drives usability more than step count. Sources: [Baymard, checkout form fields](https://baymard.com/research-articles/checkout-flow-average-form-fields), [Laws of UX, Tesler's Law](https://lawsofux.com/teslers-law/).
6. **Right control for the choice.** Radio for one-of-many, checkbox for any-of-many. Sources: [NN/g, Checkboxes vs radio buttons](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/), [Laws of UX, Hick's Law](https://lawsofux.com/hicks-law/).
7. **Dates must be unambiguous and typeable.** Allow typing, label the format. Source: [NN/g, Date input](https://www.nngroup.com/articles/date-input/).
8. **Follow conventions users already know** (French address order, cart and checkout patterns). Source: [Laws of UX, Jakob's Law](https://lawsofux.com/jakobs-law/).

### Mobile input

9. **`autocomplete` tokens and the right keyboard on every personal field.** `autocomplete` is how iOS offers autofill, and it is the sufficient technique for WCAG 1.3.5 (AA). Phone: `type="tel" autocomplete="tel"`, email: `type="email" autocomplete="email"`, postal code: `inputmode="numeric" autocomplete="postal-code"`. Disable autocorrect on names and addresses. Sources: [Baymard, touch keyboard cheat sheet](https://baymard.com/labs/touch-keyboard-types), [Baymard, mobile touch keyboards](https://baymard.com/research-articles/mobile-touch-keyboards), [WCAG 2.2 SC 1.3.5 Identify Input Purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html).
10. **Targets at least 24x24 CSS px (WCAG AA floor), aim for about 44px / 1 cm on touch.** Undersized targets only pass if a 24px circle around them hits no other target. Sources: [WCAG 2.2 SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [NN/g, Touch target size](https://www.nngroup.com/articles/touch-target-size/), [Laws of UX, Fitts's Law](https://lawsofux.com/fittss-law/).

### Errors and feedback

11. **Inline validation on blur, messages next to the field, cleared as soon as fixed.** Don't validate while the user is still typing. A summary alone is not enough. Sources: [NN/g, Error-message guidelines for forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/), [Baymard, inline form validation](https://baymard.com/research-articles/inline-form-validation).
12. **Specific, adaptive error messages, not generic ones.** 92% of mobile sites show a generic message. Keep the user's input. Use color plus icon plus text. Sources: [Baymard, adaptive validation error messages](https://baymard.com/research-articles/adaptive-validation-error-messages), [Baymard mobile checkout forms](https://baymard.com/research-articles/mobile-ecommerce-checkout-forms), [NN/g Top 10](https://www.nngroup.com/articles/web-form-design/).
13. **Errors and success announced to assistive tech.** Use `role="alert"` / `aria-live`, link the error to its field with `aria-describedby` + `aria-invalid`, move focus to the first invalid field or to the confirmation heading. Sources: [WCAG 2.2 SC 3.3.1 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [WCAG 2.2 SC 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
14. **Avoid disabled submit buttons, or at least say why.** A grey button gives no clue which field blocks. Prefer an enabled button that runs validation and points to the issue. Source: [NN/g, Why disabled buttons hurt UX](https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/).
15. **Immediate feedback under 400ms** (spinner, button state). Sources: [Laws of UX, Doherty Threshold](https://lawsofux.com/doherty-threshold/).
16. **Make progress visible in long forms, and design the end.** Users push harder when they see the finish line, and remember the peak and the end of the experience (the confirmation screen). Sources: [Laws of UX, Goal-Gradient Effect](https://lawsofux.com/goal-gradient-effect/), [Laws of UX, Peak-End Rule](https://lawsofux.com/peak-end-rule/).
17. **Accept input liberally** (spaces, dots in phone numbers). Source: [Laws of UX, Postel's Law](https://lawsofux.com/postels-law/).

### Checkout specifics

18. **Show the full order cost before asking for card details.** 33% of mobile sites don't. Source: [Baymard mobile checkout forms](https://baymard.com/research-articles/mobile-ecommerce-checkout-forms).
19. **Don't ask twice for the same data in one process.** Prefill or offer "same as above". 28% of mobile sites ask twice. Sources: [WCAG 2.2 SC 3.3.7 Redundant Entry (A)](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html), [Baymard mobile checkout forms](https://baymard.com/research-articles/mobile-ecommerce-checkout-forms).
20. **Single full-name field, Address line 2 hidden behind a link.** 42% of testers typed their full name in "First name". Source: [Baymard, checkout form fields](https://baymard.com/research-articles/checkout-flow-average-form-fields).
21. **Explain why seemingly unnecessary data is asked** (phone, sex). 65% of sites don't. Source: [Baymard mobile checkout forms](https://baymard.com/research-articles/mobile-ecommerce-checkout-forms).

### WCAG 2.2 AA items requested

22. **Focus visible and not hidden.** Note: SC 2.4.13 Focus Appearance is **AAA**, not AA. The AA requirements are 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured (Minimum), which explicitly covers sticky headers, and 1.4.11 Non-text Contrast (3:1 for the indicator). Using 2.4.13's metric (2px perimeter, 3:1 change) as the design target is still a good, measurable rule. Sources: [SC 2.4.13 Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html), [SC 2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
23. **Target size 24px.** See principle 10.
24. **Accessible authentication (3.3.8).** Only covers login steps, not registration or checkout. None of the four pages has a login, so it is **not applicable**. Admin login (`components/AdminAuth.tsx`) is out of scope here. Source: [SC 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html).
25. **Redundant entry (3.3.7, level A).** See principle 19.
26. **Consistent help (3.2.6, level A).** If contact info or a help link repeats across pages, keep it in the same relative position. Source: [SC 3.2.6 Consistent Help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html).

## 2. Checklist applied per page

Legend: **PASS** meets it, **FAIL** breaks a WCAG AA/A criterion or a strong research finding, **IMPROVE** works but below best practice. All items here are fixable inside the restyle unless tagged `[owner]`, which points to section 3.

### Cross-cutting (all four forms)

| # | Status | Finding | Where |
|---|---|---|---|
| X1 | FAIL | No `<label>` is tied to its control: no `htmlFor`/`id`, no wrapping. Inputs fall back to the placeholder as accessible name ("ex: Léa"), date inputs and selects have **no name at all**. Tapping a label does not focus or toggle the field. WCAG 1.3.1, 4.1.2. Fix: add `id` + `htmlFor`, no logic change. | `components/PreinscriptionPage.tsx:195-335`, `components/StagePage.tsx:625-1293` (only adhesion checkboxes at 698-707 are wired), `components/CheckoutForm.tsx:372-477` |
| X2 | FAIL | No `autocomplete` attribute anywhere, so no reliable iOS/Android autofill for name, phone, email, address. WCAG 1.3.5. Fix: `given-name`, `family-name`, `bday`, `tel`, `email`, `street-address`, `postal-code`, `address-level2`. For guardian/emergency blocks, use `section-*` prefixes or `off`. | same files, every `<input>` |
| X3 | IMPROVE | Placeholders used as examples ("ex: ..."), dark grey `#424242` forced in CSS so they look like typed values. Some are wrong for the audience: child first name "ex: Martin", last name "ex: John", city "Lyon"/"69000". Move examples to helper text or drop them. | `app/globals.css:166-182`, `components/StagePage.tsx:634,648,946,960`, `components/CheckoutForm.tsx:381,396` |
| X4 | PASS | Text inputs have a 2px `#006AFF` ring on focus (about 4.6:1 on white), and buttons/links keep the browser default outline. WCAG 2.4.7 OK. | `focus:ring-2 focus:ring-primary` on all inputs |
| X5 | IMPROVE | `focus:border-transparent` removes the border at the moment the ring appears, so the visible change is ring minus border. Fine at AA, but cards (session/formula/day buttons) and swatches rely on the default outline only. Define one tokenised `:focus-visible` style (2px outline + offset, 3:1 against both states) to hit the 2.4.13 metric. | `components/StagePage.tsx:744,776,851,867`, `app/boutique/tshirt/page.tsx:166` |
| X6 | PASS | `scroll-padding-top: 80px` keeps focused fields clear of the fixed header (2.4.11). Recheck after the redesign if header height changes. | `app/globals.css:29`, `components/Header.tsx:117` |
| X7 | FAIL | Errors are one string rendered at the bottom of the form, not tied to any field, not announced (`role="alert"` missing), focus not moved. WCAG 4.1.3; NN/g and Baymard inline-validation guidance. Restyle can add `role="alert"`, focus the message, and style it; mapping a message to a specific field needs the validators to return a field key `[owner]`. | `components/PreinscriptionPage.tsx:338-343`, `components/StagePage.tsx:1298-1307`, `components/CheckoutForm.tsx:513-522` |
| X8 | IMPROVE | Native `required` bubbles fire first (no `noValidate`), then custom validation, so users see two different error styles. Visual consistency needs a decision on keeping native bubbles `[owner]`. | all three `<form>` elements |
| X9 | IMPROVE | Required asterisk is `text-red-500` (`#ef4444`, about 3.8:1 on white, under 4.5:1 for small text) and there is no "* obligatoire" legend. Use a darker red and a one-line legend. | all labels |
| X10 | PASS | Submit shows a spinner and "Envoi en cours..." immediately (Doherty). | `components/PreinscriptionPage.tsx:350-354`, `components/StagePage.tsx:1314-1318`, `components/CheckoutForm.tsx:529-533` |
| X11 | PASS | Phone validation strips spaces, dots and dashes before checking (Postel). | `lib/validation.ts` `isValidFrenchPhone` |
| X12 | IMPROVE | Help placement is inconsistent: `/inscription` has phone + contact under the form, `/stage` has a "Nous contacter" button in the intro only, `/checkout` shows help only after payment. Footer contact (`components/Footer.tsx:111-134`) is consistent so 3.2.6 passes, but put an in-form help line in the same slot on every form. | `components/PreinscriptionPage.tsx:364-379`, `components/StagePage.tsx:583-589`, `components/CheckoutForm.tsx:320-333` |
| X13 | N/A | 3.3.8 Accessible Authentication: no login on these pages. | |
| X14 | IMPROVE | Every submit/CTA uses `hover:scale-105` and entrance animations without a `prefers-reduced-motion` guard. Success screens use `animate-bounce`. | many, e.g. `components/CheckoutForm.tsx:197` |

### /inscription (pre-registration, 9 fields)

| # | Status | Finding | Where |
|---|---|---|---|
| I1 | PASS | Short form: 6 required + 2 optional + consent, close to Baymard's "about 8 fields" target. | `components/PreinscriptionPage.tsx:20-30` |
| I2 | IMPROVE | On mobile the first field sits below three blocks (hero, stage banner, "horaires et tarifs" CTA). The hero CTA anchors to `#preinscription`, but a direct visitor scrolls far. Compact the hero and fold the horaires link into a line inside the form intro. | `components/PreinscriptionPage.tsx:112-173` |
| I3 | FAIL | See X1: no label association. The consent checkbox is a 16px box whose label text is not clickable. | `:323-335` |
| I4 | IMPROVE | Consent target 16x16 (`w-4 h-4`). Passes 2.5.8 through the spacing exception, but far under 44px. Wire the label (X1) and pad the row so the whole line is the target. | `:330` |
| I5 | IMPROVE | `parentName` is optional but not marked "(optionnel)", while `message` is. Mark both consistently. | `:261-263`, `:306-307` |
| I6 | IMPROVE | Rule "à partir de 3 ans" is shown, good, but the actual rule is "3 ans au 1er septembre 2026" (`lib/preinscription.ts:15,41`). Show the exact rule in the helper text so the error never surprises. | `:237` |
| I7 | IMPROVE | `type="date"` for birth date: on Android the picker opens on today and parents scroll back years. Helper text with the expected format is restyle-safe; changing the control is `[owner]`. | `:229-236` |
| I8 | IMPROVE | Group select lists 9 options including "Loisir 6-8 ans (le mercredi, complet)" which stays selectable. Visual grouping (Loisir / Compétition) with `<optgroup>` is restyle; disabling full groups is `[owner]`. | `content/schedule.ts:86-96` |
| I9 | FAIL | Error at bottom, not announced (X7). Messages are field-specific though ("Numéro de téléphone invalide"), so the text part of 3.3.1 passes. | `:338-343` |
| I10 | IMPROVE | Success screen replaces the page and scrolls to top but focus is not moved to the heading, so screen readers hear nothing. Add `tabIndex={-1}` + focus on the `h1`. Peak-End: add next step details (when the club calls, what to prepare). | `:78-107` |
| I11 | PASS | Character counter on the message, `maxLength` matches validation. | `:314-320` |

### /stage (holiday camp booking, about 30 fields)

| # | Status | Finding | Where |
|---|---|---|---|
| S1 | FAIL | Longest form on the site, one page, no progress cue, generic errors at the very bottom (X7). With 30 fields on a phone, the error "Informations personnelles incomplètes" can be 3 screens away from the field. Highest-impact issue on the site. Restyle: numbered sections with `fieldset`/`legend`, a sticky mini-summary (session, formule, jours, prix), focus the error. Field-level errors need validator changes `[owner]`. | `components/StagePage.tsx:616-1333`, `lib/stage-inscription.ts:90,110` |
| S2 | IMPROVE | Order is: personal info, adhesion, session, formule, jours, address, contact, guardians, emergency, consents, signature. Parents decide on session/formule/jours first (the "what" before the "who"). Moving those cards to the top is layout only, payload unchanged. | `:616-912` |
| S3 | FAIL | Session, formule and day selectors are `<button>`s with no `aria-pressed` (or radio semantics), so the selected state is visual only. WCAG 4.1.2. Fix with `aria-pressed` or `role="radio"` + `aria-checked`, same handlers. | `:740-760`, `:773-813`, `:848-874` |
| S4 | IMPROVE | Selected Formule 1 turns red (`border-red-500 bg-red-50`), the same color as errors. Use the brand selected state for both formules. | `:776-780` |
| S5 | IMPROVE | "Toute la semaine" toggle is `text-xs px-3 py-1`, about 24px high, at the limit of 2.5.8. Day buttons (`py-3`) are fine. | `:848-858` |
| S6 | PASS | Live price estimate next to the days, with "paiement sur place" stated. Good transparency. Keep it visible near the submit on mobile. | `:882-910` |
| S7 | FAIL `[owner]` | Redundant entry: for a minor, "Coordonnées" phone/email and "Responsable 1" phone/email are almost always the same parent, and the emergency contact is often Responsable 2. WCAG 3.3.7 (A) asks to prefill or offer selection. A "même que ci-dessus" checkbox that copies values client-side keeps the payload identical but adds a control. | `:975-1002` vs `:1060-1085`, `:1171-1197` |
| S8 | IMPROVE | Guardian block appears only once a valid minor birth date is typed. Good progressive disclosure, but it pops in without notice. Announce it with a short line ("Responsables légaux ajoutés car l'enfant est mineur"). | `:1007` |
| S9 | IMPROVE `[owner]` | "Type d'adhésion" uses checkboxes for choices that are mostly exclusive (ancien / nouveau), so "ancien + nouveau" is possible. NN/g: radio. Switching changes accepted combinations. | `:696-708`, `:107-111` |
| S10 | IMPROVE `[owner]` | "Sexe" is required with no reason given. Baymard: explain why seemingly unneeded data is asked (federation/insurance?). Adding a helper line is restyle; making it optional is not. | `:670-684`, `lib/stage-inscription.ts:100` |
| S11 | IMPROVE | Signature canvas: no accessible name, no instructions, 150px tall, `touch-none` so a thumb landing on it while scrolling draws a stroke instead of scrolling. Free-hand drawing is exempt from 2.1.1 Keyboard, but keyboard and screen reader users cannot submit at all since the button stays disabled. Restyle: label it, say "signez avec le doigt", give it more margin from scroll paths, larger "Effacer" button. A typed-name alternative is `[owner]`. | `:1257-1280`, `:1311` |
| S12 | IMPROVE | Submit is disabled when too young or unsigned. Its label does explain why ("Signature requise", "Âge minimum 6 ans requis"), which is better than most, but a disabled grey button still hides other missing fields. | `:1309-1332` |
| S13 | IMPROVE `[owner]` | "Date d'inscription" is a required editable date, auto-filled on first stroke. It asks the parent something the system knows. Displaying it read-only is a field change. | `:1282-1294`, `:265` |
| S14 | FAIL | Image rights and terms checkboxes: labels not associated (X1), 16px targets. | `:1215-1247` |
| S15 | IMPROVE | Age hint says "Âge minimum: 6 ans" while the actual minimum depends on the formule (`FORMULES[n].minAge`). Show the formule-specific minimum. | `:667`, `:288` |
| S16 | IMPROVE | Success screen: same focus issue as I10. | `:386-415` (isSuccess branch) |

### /boutique (catalogue + product pages)

| # | Status | Finding | Where |
|---|---|---|---|
| B1 | FAIL | Product card is a clickable `motion.div` with `onClick` and a fake button (`div`). Not focusable, not reachable by keyboard, not announced as a link. WCAG 2.1.1, 4.1.2. Fix: make the card a `<Link href="/boutique/tshirt">` (the routes already exist). | `components/ProductCard.tsx:27-31`, `:116-127`, `components/BoutiquePage.tsx:164-176` |
| B2 | FAIL | Five hard-coded yellow stars on every product, with no reviews behind them. Misleading trust signal for a non-profit shop. Remove. | `components/ProductCard.tsx:52-58` |
| B3 | IMPROVE | Prices shown as `19.99€` (US decimal, no space). `formatEuros` exists and is used in checkout. Use it everywhere (`19,99 €`). | `components/ProductCard.tsx:68,72`, `app/boutique/tshirt/page.tsx:190,193,319,324,334`, `app/boutique/hoodie/page.tsx:178,272,281` |
| B4 | FAIL `[owner]` | Contradictory promises: "Livraison rapide 8-10 jours" vs "Livraison 3-5 jours", and "Retours 30 jours" while the CGV say 14 days. Legal copy, owner must pick the true values. | `components/BoutiquePage.tsx:79,84,257`, `app/checkout/page.tsx:175,178`, `app/cgv/page.tsx:125,151` |
| B5 | FAIL | Color swatches: name only via `title`, selected state not exposed (no `aria-pressed`), white swatch on white page has a `gray-300` border well under 3:1. WCAG 4.1.2, 1.4.11. | `app/boutique/tshirt/page.tsx:162-174` |
| B6 | IMPROVE | On mobile the color picker sits under the gallery (left column) while size, price and add-to-cart are in the right column; the size guide is a separate section far below. Put color, size, "guide des tailles" link and CTA together in one column. | `app/boutique/tshirt/page.tsx:158-176`, `:216-256`, `:378` |
| B7 | IMPROVE | Add to cart is disabled until a size is chosen, with no message (the `alert` at line 101 is unreachable). Keep it enabled and show an inline "Choisissez une taille" next to the sizes on tap. | `app/boutique/tshirt/page.tsx:99-103`, `:340-351` |
| B8 | IMPROVE | "Produit ajouté au panier !" shows 3 s, not announced, no link to the cart. Add `role="status"` and a "Voir le panier" link. | `:117-118`, `:354-363` |
| B9 | PASS | Quantity +/- buttons are 40x40 on product pages; size buttons are full-width grid cells with `py-3`. | `:297-311`, `:236-255` |
| B10 | IMPROVE | Quantity buttons are labelled "-" and "+" text only; add `aria-label="Diminuer la quantité"` etc. | `:297-311` |
| B11 | IMPROVE | Header cart icon on desktop has no `aria-label` (mobile one does). | `components/Header.tsx:219-229` |

### /checkout (cart + Stripe CardElement)

| # | Status | Finding | Where |
|---|---|---|---|
| C1 | PASS | Order total (subtotal + shipping) is shown before card entry and repeated on the button ("Payer 39,97 €"). Baymard principle 18. | `app/checkout/page.tsx:143-163`, `components/CheckoutForm.tsx:537` |
| C2 | FAIL | Cart quantity and remove buttons are icon-only with no accessible name. WCAG 4.1.2 / 1.1.1. | `app/checkout/page.tsx:109-123`, `:130-135` |
| C3 | IMPROVE | Quantity buttons are exactly 24x24 (`w-6 h-6`), the AA floor; trash icon is a 16px glyph with no padding (passes only via spacing). For thumbs, aim at 44px. Removing has no confirm or undo. | `app/checkout/page.tsx:111,120,130-135` |
| C4 | FAIL | Labels not associated, no `autocomplete` (X1, X2). On checkout this is the biggest mobile cost: no autofill of name, email, phone, address. | `components/CheckoutForm.tsx:371-479` |
| C5 | IMPROVE | "Ville" comes before "Code postal". French convention and Baymard put postal code first. Swapping two inputs is layout only. | `components/CheckoutForm.tsx:449-478` |
| C6 | IMPROVE `[owner]` | First name + last name split: Baymard recommends one full-name field. Field change. | `components/CheckoutForm.tsx:371-399` |
| C7 | IMPROVE | CardElement styling: placeholder forced to `#000000` (looks like typed digits), text `#424770` off-brand, one cramped line at 390px. Style via Stripe `style` options only, no flow change. | `components/CheckoutForm.tsx:488-504` |
| C8 | IMPROVE `[owner]` | CardElement is a single combined field. Stripe Payment Element (wallets like Apple Pay, split fields) would help mobile parents, but changes the integration. | same |
| C9 | FAIL `[owner]` | No link to CGV and no acceptance before "Payer". Legal and trust gap for a French shop. | `components/CheckoutForm.tsx:524-540` |
| C10 | IMPROVE | On mobile the cart list and two info boxes come first, the form after. After payment, the success block renders in the right column, below the cart, without scroll or focus, so the user may not see it. Scroll/focus to it. | `app/checkout/page.tsx:75-226`, `components/CheckoutForm.tsx:188-361` |
| C11 | IMPROVE `[owner]` | Success says "Email de confirmation envoyé !" even when the send failed (errors swallowed). Copy promises something the code doesn't guarantee. | `components/CheckoutForm.tsx:90-99`, `:277-279` |
| C12 | IMPROVE | Success screen is loud (all caps "✅ PAIEMENT CONFIRMÉ !", bounce, 4 colored boxes, emojis). Peak-End: one calm confirmation, order recap, next steps, help. | `components/CheckoutForm.tsx:196-358` |
| C13 | IMPROVE | Duplicate headings "Informations de livraison" (h2 and h3) and `key={index}` on cart rows. | `app/checkout/page.tsx:190`, `components/CheckoutForm.tsx:366`, `app/checkout/page.tsx:90` |
| C14 | FAIL | Payment error rendered without `role="alert"` (X7). Stripe decline messages are specific, good. | `components/CheckoutForm.tsx:513-522` |

## 3. Needs an owner decision (field, flow, validation or legal copy)

These are UX problems the restyle cannot fix on its own. Each line: what, why, risk.

1. **Field-level error messages** (S1, X7). Validators return one string. Returning `{ field, message }` would let the UI place errors next to fields and focus them. Touches `lib/preinscription.ts`, `lib/stage-inscription.ts` and their callers. Biggest win for `/stage`.
2. **Redundant entry on `/stage`** (S7). Add "même contact que ci-dessus" for Responsable 1 and emergency contact. Client-side copy only, same payload. WCAG 3.3.7 level A.
3. **Adhésion as radio** (S9). Prevents "ancien + nouveau". Changes accepted combinations.
4. **"Sexe" required** (S10). Confirm it is needed; if yes, add a one-line reason.
5. **Typed signature alternative** (S11). Lets keyboard and screen reader users submit; legal weight of a typed name must be checked.
6. **Read-only "Date d'inscription"** (S13). Remove a field the parent should not have to fill.
7. **Birth date control** (I7). Native `type="date"` vs three labelled fields (jour/mois/année) or a text field with format hint.
8. **Full groups selectable** (I8). Disable or move "complet" options to a waitlist value.
9. **Native vs custom validation** (X8). Add `noValidate` and rely on custom messages for one consistent style.
10. **Single full-name field at checkout** (C6). Baymard finding, but Formspree and Stripe payloads use both names.
11. **Stripe Payment Element** (C8). Wallets and better mobile card entry, integration change.
12. **CGV acceptance at checkout** (C9). Link plus checkbox or "En payant, vous acceptez les CGV".
13. **Delivery and return promises** (B4). Pick the true values (8-10 or 3-5 days; 14 or 30 days) and use them everywhere.
14. **Confirmation email wording** (C11). Either confirm sending before claiming it, or soften to "Vous allez recevoir un email".
15. **Fake star ratings** (B2). Removal is copy-only, listed here because it changes what the shop claims.
