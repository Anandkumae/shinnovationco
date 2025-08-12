export const dynamic = 'force-dynamic';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import WhyChooseUs from '@/components/sections/why-choose-us';
import Mission from '@/components/sections/mission';
import Quote from '@/components/sections/quote';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Mission />
        <Quote />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
