import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import PageCarousel from '@/components/PageCarousel';

export const metadata = {
  title: 'Me contacter | Jean Emeraldo',
  description: 'Contactez Jean Emeraldo pour discuter de vos projets de développement.',
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <PageCarousel current="contact" />
      <Footer />
    </>
  );
}
