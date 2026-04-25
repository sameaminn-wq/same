import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/shared/Hero';
import FeaturedProperties from '@/components/shared/FeaturedProperties';
import Services from '@/components/shared/Services';
import WhyUs from '@/components/shared/WhyUs';
import CallToAction from '@/components/shared/CallToAction';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedProperties />
        <Services />
        <WhyUs />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
