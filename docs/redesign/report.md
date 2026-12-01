# Refonte du site PKBA, rapport final

Branche `feature/refonte-site`, à partir de `main`. Maquette Figma de référence (lecture seule, exports dans `docs/redesign/figma/`).

## Ce qui a été fait

- Design system : tokens Tailwind (bleu #006AFF, encre, crème, ciel), polices auto-hébergées Big Shoulders Stencil et Montserrat, fond « Brume bleue », composants partagés dans `components/ui/` (boutons à pastille, cartes, champs de formulaire accessibles, hero de page, révélations au scroll). Styleguide sur `/styleguide/` (noindex).
- Header flottant (menu « Le club », panier, menu mobile Radix) et footer (bandeau CTA, réseaux, adresse, FFGym).
- Toutes les pages refaites : accueil, horaires et tarifs, stage, préinscription, calendrier, actualités et articles, boutique, fiches produit, paiement, contact, dons, covoiturage, AG, anniversaires, privatisation, cours privé, règlement intérieur, mentions légales, confidentialité, CGV.
- Pages avec maquette suivies de près : accueil, horaires, stage, anniversaires. Les autres prolongent le même vocabulaire.
- Animations : séquence d'entrée en CSS (titre en masque, hero qui dézoome, cartes qui montent), révélations au scroll, frises qui se dessinent au scroll, compteurs, pastille d'onglet animée. `prefers-reduced-motion` respecté partout, hover réservé aux pointeurs fins.

## Ce qui n'a pas changé

Contenus et faits (tirés de `content/*.ts` et des textes existants), endpoints, payloads et validations des formulaires, appels Stripe, Formspree, Resend, EmailJS, métadonnées et JSON-LD existants, URLs, en-têtes de sécurité, système d'affiches `flyers/_system`.

## Corrections faites en passant

- Sitemap complet (horaires, hoodie, short ajoutés) avec slash final, `/donations` de nouveau indexable, codes de vérification factices retirés, horaires du samedi du JSON-LD alignés sur la page contact (10 h à 16 h).
- Titres et descriptions propres pour les fiches produit et le règlement.
- Image du hoodie blanc cassée dans le panier.
- Script Stripe (environ 1 Mo) chargé seulement sur `/checkout` et `/donations`, plus sur toutes les pages.
- Photos et maquettes servies en WebP (13 Mo de maquettes ramenés à 1,1 Mo).
- Préinscription : le groupe choisi sur `/horaires` est prérempli.

## Mesures (build de production, Lighthouse 12 mobile)

| Page | Perf | Accessibilité | Bonnes pratiques | SEO | LCP |
|---|---|---|---|---|---|
| / | 90 | 100 | 96 | 100 | 3,5 s |
| /horaires/ | 92 | 97 | 100 | 100 | 3,1 s |
| /stage/ | 94 | 100 | 100 | 100 | 3,0 s |
| /inscription/ | 95 | 100 | 100 | 100 | 2,9 s |
| /planning/ | 95 | 100 | 100 | 100 | 2,9 s |
| /boutique/ | 87 | 100 | 100 | 100 | 3,9 s |
| /boutique/tshirt/ | 86 | 99 | 100 | 100 | 4,3 s |
| /contact/ | 95 | 100 | 100 | 100 | 3,0 s |
| /anniversaires/ | 89 | 100 | 100 | 100 | 3,8 s |
| /actualites/ | 91 | 96 | 100 | 100 | 3,5 s |
| /donations/ | 90 | 96 | 79 | 100 | 3,6 s |

CLS à 0 partout. Avant les correctifs perf, l'accueil était à 43. Le 79 des dons vient des cookies tiers de Stripe.

Régression : 31 routes en 200 (sitemap + AG, paiement, styleguide), un seul h1 par page, JSON-LD présent, aucune erreur console, redirections 308 vers le slash final. `tsc`, lint et 213 tests verts, `next build` OK.

## SEO, GEO et partage (01/12)

- Canonicals corrigés : 9 pages déclaraient `/` comme canonical (héritage du layout), les autres pointaient vers l'URL sans slash final. Titres, descriptions, canonicals et Open Graph centralisés dans `content/seo.ts` et `lib/seo.ts`, descriptions coupées proprement à 160 caractères.
- Cartes Open Graph 1200 x 630 pour chaque page et chaque article, générées par `node scripts/og/generate.mjs` (polices et photos du site, sortie dans `public/images/og/`). À relancer après un nouvel article.
- `/llms.txt` généré depuis les contenus (infos pratiques, planning, tarifs, stages, événements, pages, actualités) pour les modèles d'IA, robots qui autorisent explicitement GPTBot, ClaudeBot, PerplexityBot, Google-Extended et les autres.
- JSON-LD du club en `SportsClub` avec le médaillon bleu en logo, favicon, icônes et manifest aux couleurs du site.
- Lighthouse mobile après ce passage : accessibilité 100 et SEO 100 sur les 10 pages mesurées, perf 88 à 98.

## Tests de bout en bout (01/12, serveur local, clés de `.env.local`)

| Parcours | Résultat |
|---|---|
| Préinscription | 200, ligne Airtable créée, mails famille et club délivrés (Resend) |
| Stage (signature, responsable légal) | 200, ligne Airtable créée, mails famille et club délivrés |
| Covoiturage | 200, annonce créée dans Airtable |
| Boutique, panier, paiement Stripe test 4242 | paiement confirmé, commande Formspree 200, mail de confirmation délivré |
| Don Stripe test 1 € | paiement confirmé, message de succès |
| Anniversaires, privatisation, contact | écran de succès OK, payload Formspree identique à l'ancien (envoi intercepté) |

Les lignes de test (`TESTCLAUDE`) ont été supprimées d'Airtable. `NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID` et les clés EmailJS ne sont pas dans `.env.local` (noms inchangés par rapport à `main`), d'où l'interception pour ces trois formulaires et le reçu de don non transmis en local. Le formulaire AG est fermé, seul l'état « réponses closes » a été vu.

## Décisions prises le 01/12

Anciens composants, JPEG remplacés et `hero-dune.webp` supprimés. Textes de la boutique alignés sur les CGV (expédition sous 3 à 5 jours ouvrés, rétractation 14 jours), faux prix barré et étoiles retirés. Horaires du samedi confirmés (10 h à 16 h). L'enfant en arrière-plan du hero reste.
