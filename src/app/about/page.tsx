export const dynamic = 'force-dynamic';

import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Users, Target, Globe, Wrench } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                About The Shinnovation Co.
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                We are a purpose-driven company dedicated to connecting skilled professionals with those who need their services, all while fostering a healthier planet.
              </p>
            </div>

            <div className="space-y-16">
              <section>
                <div className="flex items-center justify-center md:justify-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold font-headline text-primary">Our Mission</h2>
                </div>
                <p className="text-muted-foreground text-lg">
                  To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection and make professional services accessible to everyone.
                </p>
              </section>

              <section>
                <div className="flex items-center justify-center md:justify-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                     <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold font-headline text-primary">Who We Are</h2>
                </div>
                <p className="text-muted-foreground text-lg">
                  The Shinnovation Co. was founded on a simple idea: make it easy to find trusted, skilled professionals for any job, while also creating opportunities for those professionals to grow their businesses. We are a team of technologists, designers, and visionaries passionate about building a platform that is not just human-centered, but biosphere-centered.
                </p>
              </section>

              <section>
                <div className="flex items-center justify-center md:justify-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Globe className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold font-headline text-primary">Our Philosophy</h2>
                </div>
                <p className="text-muted-foreground text-lg">
                  We build technologies that serve the wellness of our world. Our experiences are designed for the wellness of all living beings, not just humans. We are committed to creating a sustainable and harmonious future by ensuring every service provided through our platform is done responsibly and consciously.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
