import { LegalPage, type LegalSection } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Mentions Légales - PKBA',
  description: 'Mentions légales du site PKBA - Parkour Bassin d\'Arcachon.',
}

const sections: LegalSection[] = [
  {
    id: 'editeur',
    title: 'Éditeur du site',
    content: (
      <p>
        <strong>{process.env.NEXT_PUBLIC_SITE_NAME}</strong><br />
        Association loi 1901<br />
        SIREN : 990115685<br />
        SIRET (siège social) : 99011568500010<br />
        Code APE : 93.12Z<br />
        Bassin d'Arcachon, France<br />
        Email : parkourBA33@gmail.com<br />
        Téléphone : 06 60 14 71 44
      </p>
    ),
  },
  {
    id: 'affiliation',
    title: 'Affiliation',
    content: (
      <p>
        Le club est affilié à la « Fédération française de gymnastique (FFG) », attestant de la qualité de son encadrement et du respect des standards fédéraux.
      </p>
    ),
  },
  {
    id: 'hebergement',
    title: 'Hébergement',
    content: (
      <p>
        Ce site est hébergé par Netlify<br />
        Netlify, Inc.<br />
        2325 3rd Street, Suite 215<br />
        San Francisco, CA 94107<br />
        États-Unis
      </p>
    ),
  },
  {
    id: 'propriete-intellectuelle',
    title: 'Propriété intellectuelle',
    content: (
      <p>
        L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
      </p>
    ),
  },
  {
    id: 'responsabilite',
    title: 'Responsabilité',
    content: (
      <p>
        Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes. Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email à l'adresse parkourBA33@gmail.com.
      </p>
    ),
  },
  {
    id: 'liens',
    title: 'Liens hypertextes',
    content: (
      <p>
        Les liens hypertextes mis en place dans le cadre du présent site web en direction d'autres ressources présentes sur le réseau Internet ne sauraient engager la responsabilité de PKBA.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    content: (
      <p>
        Le site peut-être amené à vous demander l'acceptation des cookies pour des besoins de statistiques et d'affichage. Un cookie ne nous permet pas de vous identifier ; il sert uniquement à enregistrer des informations relatives à la navigation de votre ordinateur sur notre site.
      </p>
    ),
  },
  {
    id: 'droit-applicable',
    title: 'Droit applicable',
    content: (
      <p>
        Tout litige en relation avec l'utilisation du site PKBA est soumis au droit français. En dehors des cas où la loi ne le permet pas, il est fait attribution exclusive de juridiction aux tribunaux compétents de Bordeaux.
      </p>
    ),
  },
  {
    id: 'dons',
    title: 'Dons et soutien',
    content: (
      <>
        <p>
          PKBA accepte les dons pour soutenir ses activités associatives. Les dons sont déductibles des impôts selon les articles 200, 200 bis et 238 bis du code des Impôts. Un reçu fiscal vous sera adressé pour chaque don effectué.
        </p>
        <p>
          <strong>Informations importantes :</strong>
        </p>
        <ul>
          <li>Les dons sont traités de manière sécurisée via Stripe</li>
          <li>Un reçu fiscal vous sera envoyé par email</li>
          <li>Les informations collectées sont utilisées uniquement pour la gestion des dons et l'envoi des reçus fiscaux</li>
          <li>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données</li>
        </ul>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        Pour toute question concernant ces mentions légales ou les dons, vous pouvez nous contacter à l'adresse suivante : parkourBA33@gmail.com
      </p>
    ),
  },
]

export default function MentionsLegales() {
  return <LegalPage crumb="Mentions légales" title="Mentions Légales" intro={metadata.description} sections={sections} />
}
