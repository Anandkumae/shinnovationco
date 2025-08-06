import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-white">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="A modern, clean living room"
        data-ai-hint="home living room"
        fill
        className="object-cover -z-10"
        priority
      />
      <div className="absolute inset-0 bg-black/50 -z-10" />
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
          Professional Services at Your Doorstep
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md">
          From cleaning to appliance repair – trusted experts just a tap away.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Book Now</Button>
          <Button size="lg" variant="secondary">Join as a Service Provider</Button>
        </div>
      </div>
    </section>
  );
}
