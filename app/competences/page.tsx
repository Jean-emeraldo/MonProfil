import Footer from '@/components/Footer';
import PageCarousel from '@/components/PageCarousel';
import SkillsSection from '@/components/SkillsSection';

export const metadata = {
  title: 'Mes compétences | Jean Emeraldo',
  description: 'Compétences en développement mobile, web, backend et bases de données.',
};

export default function SkillsPage() {
  return (
    <>
      <SkillsSection />
      <PageCarousel current="skills" />
      <Footer />
    </>
  );
}
