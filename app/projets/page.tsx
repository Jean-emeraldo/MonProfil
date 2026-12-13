import Footer from '@/components/Footer';
import PageCarousel from '@/components/PageCarousel';
import ProjectsSection from '@/components/ProjectsSection';

export const metadata = {
  title: 'Mes projets | Jean Emeraldo',
  description: 'Découvrez mes projets de développement mobile, web et full-stack.',
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsSection />
      <PageCarousel current="projects" />
      <Footer />
    </>
  );
}
