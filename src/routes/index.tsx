import { createFileRoute } from '@tanstack/react-router';
import { RomanticExperience } from '@/components/romantic-experience';
import { photos } from '@/lib/couple';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Forever Together – A Beautiful Journey of Two Hearts' },
    { name: 'description', content: 'Six Months of Togetherness – a six-month wedding anniversary gift from Mohan to Keerthana.' },
    { property: 'og:title', content: 'Forever Together – A Beautiful Journey of Two Hearts' },
    { property: 'og:description', content: 'Six Months of Togetherness. June 18, 2026 – December 18, 2026.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: photos.hero.src },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: photos.hero.src },
  ] }),
  component: Index,
});
function Index() { return <RomanticExperience />; }
