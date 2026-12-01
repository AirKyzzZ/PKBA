import { Mail, MapPin, Phone } from 'lucide-react'
import ReglementPDF from '@/components/ReglementPDF'
import { ButtonLink } from '@/components/ui/button'
import { LegalPage, type LegalSection } from './legal-page'

const RULES: { id: string; title: string; items: string[] }[] = [
  {
    id: 'adhesion',
    title: 'Adhésion et Inscription',
    items: [
      'L\'adhésion est ouverte à toute personne âgée d\'au moins 3 ans',
      'Un certificat médical de non-contre-indication à la pratique du parkour est obligatoire',
      'L\'inscription se fait sur présentation d\'une pièce d\'identité et du certificat médical',
      'Les mineurs doivent fournir une autorisation parentale signée',
      'L\'adhésion est valable pour la saison sportive (septembre à juillet)',
    ],
  },
  {
    id: 'securite',
    title: 'Règles de Sécurité',
    items: [
      'Le port de chaussures de sport adaptées est obligatoire',
      'Les bijoux et accessoires dangereux sont interdits pendant l\'entraînement',
      'Respecter les consignes de sécurité données par les encadrants',
      'Ne pas pratiquer de figures dangereuses sans l\'accord de l\'encadrant',
      'Signaler immédiatement tout incident ou blessure',
    ],
  },
  {
    id: 'horaires',
    title: 'Horaires et Ponctualité',
    items: [
      'Les entraînements ont lieu aux horaires définis en début de saison',
      'Arriver 10 minutes avant le début de l\'entraînement',
      'En cas de retard, demander l\'autorisation de rejoindre le groupe',
      'Prévenir l\'encadrant en cas d\'absence prévue',
      'Les entraînements commencent et finissent à l\'heure précise',
    ],
  },
  {
    id: 'lieux',
    title: 'Lieux d\'Entraînement',
    items: [
      'Respecter les lieux d\'entraînement et leur environnement',
      'Ne pas dégrader le matériel ou les installations',
      'Ranger le matériel utilisé après chaque séance',
      'Respecter les règles spécifiques de chaque lieu',
      'Signaler tout problème constaté sur les installations',
    ],
  },
  {
    id: 'comportement',
    title: 'Comportement et Respect',
    items: [
      'Respecter les autres adhérents et l\'équipe d\'encadrement',
      'Respecter les encadrants',
      'Adopter un langage correct et respectueux',
      'Éviter les comportements dangereux ou perturbateurs',
      'Participer activement et positivement aux entraînements',
      'Respecter les valeurs de l\'association : solidarité, respect, progression',
    ],
  },
  {
    id: 'sanctions',
    title: 'Sanctions et Exclusions',
    items: [
      'Tout manquement aux règles peut entraîner un avertissement',
      'En cas de récidive, une suspension temporaire peut être prononcée',
      'Les comportements graves peuvent entraîner l\'exclusion définitive',
      'Les décisions sont prises par le conseil d\'administration',
      'Un recours est possible auprès du bureau de l\'association',
    ],
  },
]

const sections: LegalSection[] = RULES.map((rule) => ({
  id: rule.id,
  title: rule.title,
  content: (
    <ul>
      {rule.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ),
}))

const CONTACTS = [
  { icon: Phone, label: 'Téléphone', value: '06 60 14 71 44', href: 'tel:0660147144' },
  { icon: Mail, label: 'Email', value: 'parkourBA33@gmail.com', href: 'mailto:parkourBA33@gmail.com' },
  { icon: MapPin, label: 'Adresse', value: 'Bassin d\'Arcachon', href: null },
]

export const ReglementPage = () => (
  <LegalPage
    crumb="Règlement intérieur"
    title="Règlement Intérieur"
    intro="Les règles et bonnes pratiques à respecter au sein de l'association PKBA pour assurer la sécurité et le bon fonctionnement de tous."
    actions={
      <ButtonLink href="#telecharger" variant="light">
        Télécharger le Règlement
      </ButtonLink>
    }
    sections={sections}
  >
    <section id="telecharger" aria-labelledby="telecharger-title" className="scroll-mt-28 rounded-panel bg-primary p-5 text-white shadow-card sm:p-10">
      <h2 id="telecharger-title" className="font-display text-[clamp(1.85rem,4vw,2.75rem)] leading-[0.92]">
        Télécharger le Règlement
      </h2>
      <p className="mb-6 mt-3 max-w-2xl text-pretty leading-relaxed text-white/85">
        Téléchargez une version imprimable du règlement intérieur avec un cadre de signature pour l'adhérent ou le représentant légal.
      </p>
      <ReglementPDF />
    </section>

    <section aria-labelledby="questions-title" className="rounded-panel bg-white p-5 shadow-card sm:p-10">
      <h2 id="questions-title" className="font-display text-balance text-[clamp(1.85rem,4vw,2.75rem)] leading-[0.92]">
        Questions sur le Règlement&nbsp;?
      </h2>
      <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-ink-soft">
        N'hésitez pas à nous contacter pour toute question concernant le règlement intérieur ou pour demander des clarifications.
      </p>
      <ul className="mt-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,1fr)]">
        {CONTACTS.map(({ icon: Icon, label, value, href }) => {
          const body = (
            <>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-primary shadow-card">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{label}</span>
                <span className="font-semibold text-ink [overflow-wrap:anywhere]">{value}</span>
              </span>
            </>
          )
          return (
            <li key={label}>
              {href ? (
                <a href={href} className="press flex items-center gap-3 rounded-card bg-sky-50 p-4 hover:bg-sky-100">
                  {body}
                </a>
              ) : (
                <div className="flex items-center gap-3 rounded-card bg-sky-50 p-4">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>

    <div className="px-2 text-center text-sm text-ink-muted">
      <p>
        Ce règlement intérieur est approuvé par le conseil d'administration de l'association PKBA. Il peut être modifié à tout moment par décision du conseil
        d'administration.
      </p>
      <p className="mt-2 text-xs">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
    </div>
  </LegalPage>
)
