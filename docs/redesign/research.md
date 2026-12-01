# Refonte PKBA, recherche

Synthèse des 4 recherches. Le détail, les captures et les sources sont dans `research/`:

- `research/A-sports-clubs.md`: 12 sites de clubs, salles et académies, 31 captures `img/A-*`
- `research/B-art-direction.md`: 14 références éditoriales et sport, 58 captures `img/B-*`
- `research/C-components.md`: libs de composants compatibles Next 14 + Tailwind 3
- `research/D-forms-ux.md`: principes formulaires (NN/g, Baymard, WCAG 2.2) et checklist par page avec file:line

## Top références et ce qu'on prend

| # | Référence | Ce qu'on prend | Où |
|---|---|---|---|
| 1 | Arkose kids, arkose.com/bordeaux/tarifs-cours-resa/kids | choix par tranche d'âge, puis ligne créneau avec prix et places restantes, créneaux complets grisés | `/horaires` onglets âge (déjà dans le Figma), `/inscription` |
| 2 | Motion Academy, themotionacademy.com.au | l'âge dans le libellé des CTA du hero ("Cours dès 3 ans", "Stages dès 6 ans") | `/` hero |
| 3 | SKATEYOGI day camps, skateyogi.com | fiche stage: badge âge, tableau dépôt / récupération, checklist "en bref", bloc infos pratiques (tenue, annulation) | `/stage` |
| 4 | World Chase Tag, worldchasetag.com | ligne "Prochain événement, date, dans 5 jours", cartes d'action avant footer (don, partenaire) | `/` bandeau, footer |
| 5 | Sixes, sixescricket.com | wordmark géant en bas du footer, titres empilés en dalles | footer, heros |
| 6 | Storror, storror.com | onglets de catégorie énormes, gris quand inactifs | onglets âge `/horaires` |
| 7 | UBB, ubbrugby.fr | bande pleine couleur club "Cette semaine" avec compte à rebours | `/` sous le hero |
| 8 | Little Kickers, littlekickers.co.uk | "ÂGE / FRÉQUENCE" en gros en tête de chaque groupe, FAQ parents ("dois-je rester ?") | `/horaires`, `/inscription` |
| 9 | Palace, palaceskateboards.com | nav pilule flottante (confirme le Figma), libellés de colonnes footer avec du ton | nav, footer |
| 10 | Ciele, cieleathletics.com | un seul ticker CSS lent qui se met en pause au survol | `/` dates à venir |
| 11 | Paramount Parkour (calendrier) | bande de jours sticky Lun à Sam pour le planning mobile | `/horaires` mobile |
| 12 | Parkour Dubai, parkour.ae | un seul verbe CTA répété partout, essai gratuit mis en avant | partout |

À éviter: formulaire en premier écran mobile (Parkour Generations), "Shop now" en hero (Paramount), réservation qui finit en "appelez-nous" (Tempest), CTA qui pointent sur `#` (Block'Out).

## Réponses aux questions

**Convertir un parent en moins d'une minute.** Router par âge dès le hero, un seul verbe principal partout ("Se préinscrire"), séance d'essai offerte en évidence, prix affichés (jamais "nous contacter"), places restantes honnêtes, preuves de sécurité (coachs diplômés, affiliation FFGym). Le Figma fait déjà la plupart: onglets par âge, tarifs visibles, bandeau "première séance offerte".

**Stencil et photo sans faire cheap ni agressif.** Le stencil une fois par écran, très gros, sur un aplat plutôt que sur un voile sombre. Un traitement photo unique sur tout le site. Bleu réservé aux actions. Dates, âges et prix dans une typo calme. Le Figma va dans ce sens avec le fond ciel clair et des cartes blanches, ce qui adoucit le stencil pour un public parents.

**Planning hebdo sur mobile (6 jours, ~15 créneaux).** Le Figma donne la vue desktop (une ligne par jour, puces créneaux). Sur mobile: onglets jours sticky Lun à Sam avec le jour courant présélectionné, créneaux en lignes compactes avec barre de couleur à gauche + libellé texte (pas la couleur seule), puces filtres par catégorie qui servent aussi de légende, et une option "toute la semaine".

**Motion vivante sans pénaliser.** Aucun site premium étudié ne charge GSAP ou Lenis. On fait: révélation du titre stencil une seule fois (clip-path), sections qui montent de 16 px à l'entrée, survol des cartes scale 1.03, un seul ticker CSS. Uniquement transform, opacity, clip-path. Tout coupé sous `prefers-reduced-motion`. Pas de vidéo en autoplay sur mobile. framer-motion 10 déjà présent suffit.

**Composants: emprunter ou faire.** Emprunter le comportement, faire le look. Radix Dialog (menu mobile, modale checkout) et Radix Tabs (onglets âge) en partant des fichiers shadcn legacy Tailwind 3. Marquee Magic UI (CSS seul). Tout le reste en custom: nav, boutons, cartes, badges, FAQ en `<details>`, select natif stylé, champs reliés à `lib/validation.ts`. Ne pas lancer la CLI shadcn récente (elle installe Tailwind 4).

## Priorités UX formulaires (D)

1. Tous les formulaires: aucun `<label>` relié à son champ, aucun `autocomplete`. Corrigeable sans toucher à la logique.
2. Une seule erreur affichée en bas, non annoncée et non reliée au champ.
3. `/stage`: ~30 champs sans repère de progression, téléphone et email saisis deux fois pour un mineur, signature non accessible au clavier.
4. `/boutique`: cartes produit en `div` cliquables (pas de clavier), 5 étoiles en dur sans avis, prix au format "19.99€".
5. `/checkout`: boutons quantité sans nom accessible, "Ville" avant "Code postal", pas de lien CGV avant paiement.
