import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import WhyChooseUs from '@/components/sections/why-choose-us';
import Testimonials from '@/components/sections/testimonials';
import Mission from '@/components/sections/mission';
import Biosphere from '@/components/sections/biosphere';
import SplitCTA from '@/components/sections/split-cta';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Mission />
        <Biosphere />
        <Testimonials />
        <SplitCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
