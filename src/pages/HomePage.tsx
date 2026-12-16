import { DualCollectionEntry } from '../components/home/DualCollectionEntry';
import { HeroCampaign } from '../components/home/HeroCampaign';
import { PhilosophySpread } from '../components/home/PhilosophySpread';
import { SelectedWorksSection } from '../components/home/SelectedWorksSection';

export function HomePage() {
  return (
    <div>
      <HeroCampaign />
      <DualCollectionEntry />
      <SelectedWorksSection />
      <PhilosophySpread />
    </div>
  );
}
