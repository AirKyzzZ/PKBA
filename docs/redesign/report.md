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

## Non vérifié

Aucun formulaire ni paiement n'a été soumis (écrans de succès non testés en vrai). Le champ carte Stripe et la carte Google Maps s'affichent vides en navigateur headless.

## Décisions en attente

1. Supprimer les anciens composants devenus inutiles (`Header`, `Footer`, `Hero`, `StagePage`, `ContactPage`, etc.), les JPEG des photos du club remplacés par les WebP, et `hero-dune.webp` (droits inconnus, plus utilisé).
2. Boutique, textes incohérents laissés tels quels : délais de livraison (3-5 vs 8-10 jours), retours 30 jours même sur T-shirt personnalisé, page de succès qui parle toujours du T-shirt, composition du hoodie, prix barré 24,99 € et -20 % codés en dur, 5 étoiles affichées sans avis réels.
3. Horaires réels du samedi à confirmer (la page contact dit 10 h à 16 h).
4. Vérifier que `NEXT_PUBLIC_SITE_NAME` est défini sur l'hébergeur (sinon le nom du club manque dans les pages légales).
5. Hero de l'accueil : un enfant reconnaissable en arrière-plan sur desktop, recadrer si pas d'autorisation.
