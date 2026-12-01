import { LegalPage, type LegalSection } from '@/components/legal/legal-page'

export const metadata = {
  title: 'Conditions Générales de Vente - PKBA',
  description: 'Conditions générales de vente de la boutique PKBA - Parkour Bassin d\'Arcachon.',
}

const sections: LegalSection[] = [
  {
    id: 'preambule',
    title: 'Préambule',
    content: (
      <p>
        Les présentes Conditions Générales de Vente (CGV) s'appliquent à toutes les commandes passées sur le site web de {process.env.NEXT_PUBLIC_SITE_NAME}. En passant commande, vous acceptez sans réserve les présentes conditions.
      </p>
    ),
  },
  {
    id: 'editeur',
    title: 'Éditeur',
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
    id: 'produits',
    title: 'Produits',
    content: (
      <p>
        PKBA propose à la vente des vêtements et accessoires officiels du club, notamment des T-shirts personnalisables. Les produits sont décrits avec le plus de précision possible sur le site. Les images des produits sont non contractuelles.
      </p>
    ),
  },
  {
    id: 'commandes',
    title: 'Commandes',
    content: (
      <>
        <h3>Processus de commande</h3>
        <ol>
          <li>Sélection des produits dans la boutique</li>
          <li>Personnalisation (nom de l'athlète) si applicable</li>
          <li>Validation du panier</li>
          <li>Saisie des informations de livraison</li>
          <li>Paiement sécurisé via Stripe</li>
          <li>Confirmation de commande par email</li>
        </ol>
        <h3>Validation</h3>
        <p>La commande est considérée comme ferme à réception de l'email de confirmation. PKBA se réserve le droit de refuser toute commande pour des motifs légitimes.</p>
      </>
    ),
  },
  {
    id: 'prix',
    title: 'Prix',
    content: (
      <>
        <h3>Prix affichés</h3>
        <p>Les prix sont exprimés en euros, toutes taxes comprises (TVA incluse). Les frais de livraison sont calculés selon le mode de livraison choisi.</p>
        <h3>Modification des prix</h3>
        <p>PKBA se réserve le droit de modifier ses prix à tout moment. Les prix applicables sont ceux en vigueur au jour de la commande.</p>
      </>
    ),
  },
  {
    id: 'paiement',
    title: 'Paiement',
    content: (
      <>
        <h3>Moyens de paiement</h3>
        <p>Le paiement s'effectue en ligne via la plateforme sécurisée Stripe. Les moyens de paiement acceptés sont : cartes bancaires (Visa, Mastercard, American Express).</p>
        <h3>Sécurité</h3>
        <p>Les données de paiement sont cryptées et transmises de manière sécurisée. PKBA ne conserve aucune donnée bancaire.</p>
      </>
    ),
  },
  {
    id: 'livraison',
    title: 'Livraison',
    content: (
      <>
        <h3>Délais de livraison</h3>
        <p>Les commandes sont expédiées sous 3 à 5 jours ouvrés après validation du paiement. Les délais de livraison dépendent du transporteur choisi.</p>
        <h3>Zones de livraison</h3>
        <p>Livraison en France métropolitaine uniquement.</p>
        <h3>Frais de livraison</h3>
        <p>Les frais de livraison rapide sont systématiques et calculés selon le poids et la destination.</p>
      </>
    ),
  },
  {
    id: 'retractation',
    title: 'Droit de rétractation',
    content: (
      <>
        <h3>Délai de rétractation</h3>
        <p>Vous disposez d'un délai de 14 jours à compter de la réception de votre commande pour exercer votre droit de rétractation sans avoir à justifier de motifs ni à payer de pénalités.</p>
        <h3>Modalités de retour</h3>
        <p>Pour exercer votre droit de rétractation, vous devez nous informer de votre décision par email à parkourBA33@gmail.com. Les produits doivent être retournés dans leur état d'origine, non utilisés et dans leur emballage d'origine.</p>
        <h3>Remboursement</h3>
        <p>Le remboursement sera effectué dans un délai maximum de 14 jours à compter de la réception de votre demande de rétractation.</p>
      </>
    ),
  },
  {
    id: 'garanties',
    title: 'Garanties',
    content: (
      <>
        <h3>Garantie légale</h3>
        <p>Les produits bénéficient de la garantie légale de conformité et de la garantie des vices cachés, dans les conditions prévues par le Code de la consommation.</p>
        <h3>Garantie commerciale</h3>
        <p>PKBA garantit la qualité de ses produits pendant 2 ans à compter de la livraison.</p>
      </>
    ),
  },
  {
    id: 'donnees',
    title: 'Protection des données',
    content: (
      <p>
        La collecte et le traitement de vos données personnelles sont régis par notre Politique de Confidentialité, accessible sur notre site web.
      </p>
    ),
  },
  {
    id: 'droit-applicable',
    title: 'Droit applicable',
    content: (
      <p>
        Les présentes CGV sont soumises au droit français. En cas de litige, les tribunaux français sont seuls compétents.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        Pour toute question concernant ces conditions générales de vente, contactez-nous à : parkourBA33@gmail.com
      </p>
    ),
  },
]

export default function CGV() {
  return <LegalPage crumb="CGV" title="Conditions Générales de Vente" intro={metadata.description} sections={sections} />
}
