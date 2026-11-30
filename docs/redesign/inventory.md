# Refonte PKBA, inventaire

Source Figma: fichier `HWdPmNxRtBWWXLb6SnqI6S`, une seule page, 5 frames. Accès en lecture seule (le MCP Figma refuse sans droit d'édition), donc exports PNG 2x faits depuis l'UI Figma dans `docs/redesign/figma/` (+ `slices/` à 1000 px pour la revue).

## Frames Figma vers routes

| Frame | Node | Taille | Route | Sections du frame |
|---|---|---|---|---|
| Composants | 4:9 | 1424 x 2698 | (styleguide) | variantes de boutons (plein, contour, blanc, désactivé, avec pastille flèche), stat tile "105", ligne tarif, carte groupe photo, nav, footer, nuage flou |
| 01 Accueil | 8:63 | 1440 x 6990 | `/` | hero photo plein cadre + "PARKOUR" stencil géant + carte "dès 3 ans" + carte stage; le club (stats 105 / 3 coachs / 18 h, badge FFGym, 2 photos); 4 cartes groupes photo; reportage France 3; tarifs (3 cartes + bande compétition noire); bannière Stage de Noël; frise "Un jeune club qui grandit vite" (4 étapes); footer avec bandeau CTA |
| 02 Horaires et tarifs | 56:962 | 1440 x 4211 | `/horaires` | hero bleu + fil d'Ariane + photo détourée avec 4 bulles; "Quel créneau pour mon enfant ?" onglets 3-5 / 6-8 / 8-12 / +12 avec carte groupe et créneaux (statut Complet / Places disponibles); "La semaine complète" 6 lignes jour avec puces créneaux; "Ce que coûte une saison" 3 cartes + bande compétition 400/420/450; footer |
| 03 Stages | 51:893 | 1440 x 4499 | `/stage` | hero "Stage de Noël"; calendrier 6 jours (semaine 1 blanc, semaine 2 noir); "Une journée au stage" frise 10h / matin / midi / après-midi / 16h; 2 formules (Journée 25 €/jour, Découverte "Tarif à venir"); formulaire avec panneau bleu "Une question ?" + téléphone; footer |
| 04 Anniversaires | 52:920 | 1440 x 3826 | `/anniversaires` | hero "Ta fête version parkour" + photo inclinée; "Tout est prévu pour eux" photo détourée + 4 bulles; 3 étapes; formulaire + panneau bleu; footer |
| image 1, image 2 | | | | images seules sur le canvas, sans frame |

Routes sans frame: `/inscription`, `/planning`, `/actualites` + article, `/boutique` + 3 fiches produit, `/checkout` (+ success), `/contact`, `/donations`, `/ag`, `/privatisation`, `/cours-prive`, `/covoiturage`, `/reglement-interieur`, 3 pages légales, `/admin`.

Frames sans route: aucun.

**Aucun frame mobile.** Tout le Figma est en 1440 px desktop.

## Système visuel du Figma

- Fond: ciel bleu clair en dégradé (#B0D1FF, #CCE2FF, #DBEBFF, #B8D6FF) avec nuages flous, sur toutes les pages.
- Bleu PKBA #006AFF pour CTA, cartes mises en avant, heros; noir encre pour footer, bande compétition, boutons secondaires; crème (#F4F2E7 probable) pour cartes tarifs et lignes créneaux; blanc pour cartes.
- Typo: Big Shoulders Stencil en titres capitales très serrés, Montserrat pour le texte.
- Composants: boutons pilule avec pastille flèche ronde à droite, petits badges pilule ("Le club", "Saison 2026-2027"), cartes blanches rayon ~24 px avec ombre légère, heros en carte arrondie inset (marge 12 px), nav en pilule blanche flottante.
- Photos: couleur, pas de N&B ni duotone. Photos détourées (coach en saut) avec bulles reliées par des traits.
- Motion: rien d'annoté (pas de calques `hasMotion` visibles côté UI).

## Contenu Figma vs content/*.ts

| Point | Figma | Réel | Action |
|---|---|---|---|
| Créneaux semaine | identiques à `WEEKLY_SCHEDULE` | | brancher sur `content/schedule.ts` |
| Tarifs 265/300/350, compét 400/420/450 | identiques à `SEASON_TARIFS` | | brancher sur `content/tarifs.ts` |
| Statut "Complet" / "Places disponibles" par créneau | affiché | n'existe que dans un libellé texte de `PREINSCRIPTION_GROUP_OPTIONS` ("complet") | ajouter un champ `status` dans schedule.ts (question) |
| Formulaire stage | 12 champs simplifiés | ~30 champs: 2 responsables légaux, dates à cocher, signature, droit à l'image | garder tous les champs réels, appliquer seulement le style |
| Formulaire anniversaire | mêmes champs que le réel (Formspree) | | restyle direct |
| Frise "histoire" (16 sept 2025, 60 adhérents, salle 200 m² avril 2026, Bourges 4 podiums, Rouen 4e) | texte en dur | pas dans content/ | à vérifier, puis mettre dans `content/club.ts` |
| "105 adhérents", "3 coachs", "18 h / semaine" | | 105 et 18+ h existent en dur dans Features | centraliser dans content/ |
| Stage Noël 21-23 et 28-30 déc., 25 €, découverte "tarif à venir" | | `content/stages.ts` (F2 Noël prix null) | brancher sur stages.ts |
| Nav: Horaires, Le club, Stages, Anniversaires, Boutique, Contact | | nav réelle: + Planning, Préinscription, Actualités, Nous soutenir, dropdown Le club (6 liens), icônes réseaux, panier | voir questions |

## Inventaire du site actuel (audit E, résumé)

Global: `app/layout.tsx` (Inter via next/font sur body, globals.css, CartProvider, Header client, Footer serveur, JSON-LD LocalBusiness). Middleware et `next.config.js` portent les headers sécurité. `trailingSlash: true`, `images.unoptimized`.

| Route | Sections | Données | Formulaire / endpoint | SEO |
|---|---|---|---|---|
| `/` | Hero, VideoReportage, GalaSection, Mission, Location, Features, Stages/SeasonHighlight, CTA | content/* + beaucoup de faits en dur (105, 18+ h, 20 places, gala 27 juin 2026) | aucun | metadata layout, LocalBusiness |
| `/horaires` | hero, WeeklySchedule, TarifsTable, CTA | schedule.ts, tarifs.ts, "7 septembre 2026" en dur | aucun | metadata, absent du sitemap |
| `/inscription` | hero, lien horaires, formulaire, succès | schedule.ts, lib/preinscription | 9 champs, POST `/api/submit-preinscription` (Airtable + Resend) | WebPage/Form + Breadcrumb |
| `/stage` | hero, bannière, 2 formules, pourquoi, formulaire ~30 champs + signature, succès | stages.ts, lib/stage-pricing, "20 places" en dur | POST `/api/submit-inscription` (Airtable + Resend) | WebPage + Breadcrumb |
| `/planning` | hero, prochains événements, filtres par type, groupé par mois | events.ts | aucun | ItemList d'Event |
| `/actualites`, `/actualites/[slug]` | grille d'articles; article HTML (`prose` sans plugin typography) | articles.ts | aucun | Article |
| `/boutique` + tshirt/hoodie/shorts | grille, fiches avec galerie, tailles, perso, guide tailles | prix en dur à 3 endroits | panier localStorage | product; fiches sans metadata, hoodie/shorts absents du sitemap |
| `/checkout` (+ success) | panier, Stripe CardElement | lib/shop-pricing | PI serveur, Formspree commande, Resend confirmation | noindex |
| `/donations` | hero, avantages fiscaux, formulaire Stripe | en dur | PI serveur, EmailJS reçu | index mais bloqué par robots pour `*` |
| `/anniversaires`, `/privatisation`, `/contact` | hero, offres, étapes, formulaire | en dur (privatisation 20 €/pers, horaires contact) | Formspree | title/desc |
| `/cours-prive` | hero, cas, features, étapes, contact | CLUB, "David" en dur | tel/mailto | Service |
| `/covoiturage` | hero, annonces (GET API), formulaire | Airtable | POST `/api/submit-covoiturage` | title/desc |
| `/ag` | hero, pouvoir, formulaire (fermé depuis le 6/11) | lib/ag.ts | POST `/api/submit-ag` | noindex |
| `/reglement-interieur` | règles + PDF jsPDF | en dur | aucun | pas de metadata |
| légales x3 | texte long | en dur | aucun | title/desc |
| `/admin/inscriptions` | auth + dashboard Airtable | API | login cookie httpOnly | noindex |

Tokens actuels: `primary #006AFF`, `secondary #127bcb`, `accent #F4F2E7`, fonts `cheddar` (stencil, mais écrasé en Montserrat 700 dans globals.css) et `montserrat`. `flyers/_system/tailwind.config.js` utilise ce config en preset: renommer ou supprimer ces tokens casse les affiches.

Incohérences relevées en passant (hors refonte, à trancher): gala 27 juin 2026 sur l'accueil vs 12 juin 2027 dans events.ts; horaires samedi 10-16 (contact) vs 9-17 (JSON-LD); `/donations` bloqué par robots; `/horaires`, hoodie, shorts absents du sitemap; codes de vérification placeholder dans le layout; livraison 8-10 j vs 3-5 j et retours 30 j vs 14 j (CGV).
