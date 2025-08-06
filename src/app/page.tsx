import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import OurMission from '@/components/sections/our-mission';
import OurPurpose from '@/components/sections/our-purpose';
import BiosphereCentered from '@/components/sections/biosphere-centered';
import HowItWorks from '@/components/sections/how-it-works';
import Services from '@/components/sections/services';
import WhyChooseUs from '@/components/sections/why-choose-us';
import Testimonials from '@/components/sections/testimonials';
import JoinProvider from '@/components/sections/join-provider';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <OurMission />
        <OurPurpose />
        <BiosphereCentered />
        <HowItWorks />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <JoinProvider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
