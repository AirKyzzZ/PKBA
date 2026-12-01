import { GroupCard } from '@/components/ui/group-card'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'

const GROUPS = [
  { image: '/images/club/img_4917.webp', ages: '3-5 ans', title: 'Petits traceurs', text: 'Éveil, équilibre et premières roulades, en jouant.', age: '3-5' },
  { image: '/images/club/img_4912.webp', ages: '6-8 ans', title: 'Loisirs enfants', text: 'Sauts, passements et coordination, 1 h par semaine.', age: '6-8' },
  { image: '/images/club/img_5065.webp', ages: '8 ans et +', title: 'Loisirs', text: 'Barres, murs et blocs, pour progresser à son rythme.', age: '8-12' },
  { image: '/images/club/img_5078.webp', ages: 'Sélection', title: 'Compétition', text: "2 à 3 séances par semaine, jusqu'au championnat de France.", age: 'competition' },
]

export const GroupsSection = () => (
  <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-8 lg:py-24">
    <SectionHeading
      eyebrow="Nos groupes"
      title="Un groupe pour chaque âge"
      intro="Les groupes sont faits par âge et par niveau. Pas sûr du bon groupe ? Le coach vous oriente pendant la séance d'essai."
    />
    <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
      {GROUPS.map((group) => (
        <RevealItem key={group.title}>
          <GroupCard {...group} href={`/horaires/?age=${group.age}#creneaux`} />
        </RevealItem>
      ))}
    </RevealGroup>
  </section>
)
