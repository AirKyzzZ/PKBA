export type PageSeoEntry = { path: string; title: string; description: string; image: string }

export const PAGE_SEO = {
  home: {
    path: '/',
    title: "PKBA, club de parkour du Bassin d'Arcachon dès 3 ans",
    description: "Club de parkour associatif à Gujan-Mestras. Cours dès 3 ans avec des coachs diplômés, stages pendant les vacances. Préinscriptions 2026-2027 ouvertes.",
    image: 'home',
  },
  inscription: {
    path: '/inscription/',
    title: 'Préinscription saison 2026-2027, parkour à Gujan-Mestras',
    description: "Préinscrivez votre enfant au PKBA pour 2026-2027 : cours de parkour dès 3 ans à Gujan-Mestras. Rapide et sans engagement, le club vous rappelle.",
    image: 'inscription',
  },
  horaires: {
    path: '/horaires/',
    title: "Horaires et tarifs du parkour, Bassin d'Arcachon",
    description: "Horaires d'entraînement et tarifs du PKBA à Gujan-Mestras. Groupes loisirs dès 3 ans et compétition, licence FFGym et assurance comprises.",
    image: 'horaires',
  },
  boutique: {
    path: '/boutique/',
    title: 'Boutique officielle, T-shirts, sweats et shorts',
    description: 'La collection officielle du PKBA : T-shirts personnalisables, sweats à capuche et shorts athlétiques. Paiement sécurisé, livraison en France.',
    image: 'boutique',
  },
  actualites: {
    path: '/actualites/',
    title: "Actualités du club de parkour du Bassin d'Arcachon",
    description: 'Annonces, résultats de compétition, stages et vie du club PKBA à Gujan-Mestras.',
    image: 'actualites',
  },
  contact: {
    path: '/contact/',
    title: 'Contact, téléphone et adresse du club',
    description: 'Contactez le PKBA, club de parkour de Gujan-Mestras : téléphone, email, Instagram, Facebook, adresse de la salle et formulaire de contact.',
    image: 'contact',
  },
  anniversaires: {
    path: '/anniversaires/',
    title: 'Anniversaire parkour pour enfants à Gujan-Mestras',
    description: "Un anniversaire parkour encadré par nos coachs bénévoles diplômés, le samedi après-midi dans notre salle de Gujan-Mestras. À partir de 6 ans.",
    image: 'anniversaires',
  },
  privatisation: {
    path: '/privatisation/',
    title: 'Privatiser la salle de parkour, team building et EVG',
    description: "Privatisez la salle PKBA à Gujan-Mestras : séminaires, team building, EVG. 20 € par personne, 2 h, jusqu'à 20 personnes, coach et matériel inclus.",
    image: 'privatisation',
  },
  coursPrive: {
    path: '/cours-prive/',
    title: 'Cours privé de parkour, coaching individuel',
    description: 'Coaching individuel de parkour sur rendez-vous à Gujan-Mestras : débloquer une figure, préparer une compétition ou progresser plus vite, dès 6 ans.',
    image: 'cours-prive',
  },
  covoiturage: {
    path: '/covoiturage/',
    title: 'Covoiturage entre familles du club',
    description: 'Trouvez ou proposez un covoiturage pour les entraînements et événements du PKBA avec les autres familles du club.',
    image: 'covoiturage',
  },
  donations: {
    path: '/donations/',
    title: 'Faire un don au club, reçu fiscal',
    description: "Soutenez le PKBA, club de parkour associatif du Bassin d'Arcachon, avec un don sécurisé par Stripe. Reçu fiscal envoyé par email.",
    image: 'donations',
  },
  reglement: {
    path: '/reglement-interieur/',
    title: 'Règlement intérieur',
    description: "Les règles et bonnes pratiques à respecter au sein de l'association PKBA pour assurer la sécurité et le bon fonctionnement de tous.",
    image: 'home',
  },
  mentions: {
    path: '/mentions-legales/',
    title: 'Mentions légales',
    description: "Mentions légales du site du PKBA, Parkour Bassin d'Arcachon.",
    image: 'home',
  },
  confidentialite: {
    path: '/politique-confidentialite/',
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité et protection des données personnelles du PKBA.',
    image: 'home',
  },
  cgv: {
    path: '/cgv/',
    title: 'Conditions générales de vente',
    description: "Conditions générales de vente de la boutique du PKBA, Parkour Bassin d'Arcachon.",
    image: 'home',
  },
} satisfies Record<string, PageSeoEntry>
