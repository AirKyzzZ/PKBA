import { seoFor } from '@/lib/seo'
import { ClubSection } from '@/components/home/club-section'
import { EventsStrip } from '@/components/home/events-strip'
import { GroupsSection } from '@/components/home/groups-section'
import { HistorySection } from '@/components/home/history-section'
import { HomeHero } from '@/components/home/home-hero'
import { StageBanner } from '@/components/home/stage-banner'
import { TarifsSection } from '@/components/home/tarifs-section'
import { VideoSection } from '@/components/home/video-section'
import { getUpcomingEvents } from '@/content/events'
import { getUpcomingStages } from '@/content/stages'

export const metadata = seoFor('home')

export default function Home() {
  const stageIds = getUpcomingStages().map((stage) => stage.id)
  return (
    <>
      <HomeHero stageIds={stageIds} />
      <ClubSection />
      <GroupsSection />
      <VideoSection />
      <TarifsSection />
      <StageBanner initialIds={stageIds} />
      <EventsStrip initial={getUpcomingEvents(3)} />
      <HistorySection />
    </>
  )
}
