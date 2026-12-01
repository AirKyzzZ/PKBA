import { LegalPage, type LegalSection } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Politique de Confidentialité - PKBA',
  description: 'Politique de confidentialité et protection des données personnelles - PKBA.',
}

const sections: LegalSection[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: (
      <p>
        {process.env.NEXT_PUBLIC_SITE_NAME} s'engage à protéger la vie privée de ses utilisateurs. Cette politique de confidentialité décrit comment nous collectons, utilisons et protégeons vos informations personnelles conformément au Règlement Général sur la Protection des Données (RGPD).
      </p>
    ),
  },
  {
    id: 'responsable',
    title: 'Responsable du traitement',
    content: (
      <p>
        <strong>{process.env.NEXT_PUBLIC_SITE_NAME}</strong><br />
        Association loi 1901<br />
        Bassin d'Arcachon, France<br />
        Email : parkourBA33@gmail.com<br />
        Téléphone : 06 60 14 71 44
      </p>
    ),
  },
  {
    id: 'donnees-collectees',
    title: 'Données collectées',
    content: (
      <>
        <h3>Données d'identification</h3>
        <ul>
          <li>Nom et prénom</li>
          <li>Adresse email</li>
          <li>Numéro de téléphone</li>
          <li>Date de naissance</li>
        </ul>
        <h3>Données de commande</h3>
        <ul>
          <li>Adresse de livraison</li>
          <li>Informations de paiement (via Stripe)</li>
          <li>Historique des commandes</li>
        </ul>
        <h3>Données de don</h3>
        <ul>
          <li>Nom, prénom et coordonnées complètes</li>
          <li>Raison sociale (si applicable)</li>
          <li>Montant du don</li>
          <li>Signature électronique</li>
          <li>Informations de paiement (via Stripe)</li>
        </ul>
        <h3>Données techniques</h3>
        <ul>
          <li>Adresse IP</li>
          <li>Données de navigation</li>
          <li>Cookies</li>
        </ul>
      </>
    ),
  },
  {
    id: 'finalites',
    title: 'Finalités du traitement',
    content: (
      <>
        <h3>Gestion des inscriptions</h3>
        <p>Collecte et traitement des informations nécessaires à l'inscription au club et à la gestion des adhérents.</p>
        <h3>Gestion des commandes</h3>
        <p>Traitement des commandes de la boutique en ligne et gestion des paiements.</p>
        <h3>Gestion des dons</h3>
        <p>Traitement des dons, génération des reçus fiscaux et conformité aux obligations légales.</p>
        <h3>Communication</h3>
        <p>Envoi d'informations relatives aux activités du club, planning d'entraînement, et actualités.</p>
        <h3>Support client</h3>
        <p>Réponse aux demandes de contact et support technique.</p>
      </>
    ),
  },
  {
    id: 'base-legale',
    title: 'Base légale',
    content: (
      <>
        <h3>Exécution d'un contrat</h3>
        <p>Pour la gestion des inscriptions et des commandes.</p>
        <h3>Intérêt légitime</h3>
        <p>Pour la communication relative aux activités du club et l'amélioration de nos services.</p>
        <h3>Consentement</h3>
        <p>Pour l'envoi de communications marketing (avec possibilité de désinscription).</p>
      </>
    ),
  },
  {
    id: 'destinataires',
    title: 'Destinataires des données',
    content: (
      <>
        <h3>Interne</h3>
        <p>Les membres de l'équipe PKBA autorisés à accéder aux données pour les finalités définies.</p>
        <h3>Prestataires externes</h3>
        <ul>
          <li>Stripe (paiements)</li>
          <li>EmailJS (notifications)</li>
          <li>Formspree (formulaires)</li>
          <li>Netlify (hébergement)</li>
        </ul>
      </>
    ),
  },
  {
    id: 'conservation',
    title: 'Durée de conservation',
    content: (
      <>
        <h3>Données d'inscription</h3>
        <p>Conservées pendant la durée d'adhésion + 3 ans après la fin de l'adhésion.</p>
        <h3>Données de commande</h3>
        <p>Conservées pendant 10 ans pour des raisons comptables et fiscales.</p>
        <h3>Données de don</h3>
        <p>Conservées pendant 10 ans pour des raisons comptables, fiscales et légales (conformité aux articles 200, 200 bis et 238 bis du code des Impôts).</p>
        <h3>Données de contact</h3>
        <p>Conservées pendant 3 ans après le dernier contact.</p>
      </>
    ),
  },
  {
    id: 'droits',
    title: 'Vos droits',
    content: (
      <>
        <h3>Droit d'accès</h3>
        <p>Vous pouvez demander à connaître les données que nous détenons sur vous.</p>
        <h3>Droit de rectification</h3>
        <p>Vous pouvez demander la correction de données inexactes.</p>
        <h3>Droit à l'effacement</h3>
        <p>Vous pouvez demander la suppression de vos données dans certaines conditions.</p>
        <h3>Droit à la portabilité</h3>
        <p>Vous pouvez demander la récupération de vos données dans un format structuré.</p>
        <h3>Droit d'opposition</h3>
        <p>Vous pouvez vous opposer au traitement de vos données pour certaines finalités.</p>
      </>
    ),
  },
  {
    id: 'securite',
    title: 'Sécurité',
    content: (
      <p>
        Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la perte, l'accès non autorisé, la divulgation, l'altération et la destruction.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <p>
        Notre site utilise des cookies pour améliorer votre expérience de navigation. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela peut affecter certaines fonctionnalités du site.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        Pour exercer vos droits ou pour toute question concernant cette politique de confidentialité, contactez-nous à : parkourBA33@gmail.com
      </p>
    ),
  },
  {
    id: 'modifications',
    title: 'Modifications',
    content: (
      <p>
        Cette politique de confidentialité peut être mise à jour. Nous vous informerons de tout changement significatif par email ou via notre site web.
      </p>
    ),
  },
]

export default function PolitiqueConfidentialite() {
  return <LegalPage crumb="Confidentialité" title="Politique de Confidentialité" intro={metadata.description} sections={sections} />
}
