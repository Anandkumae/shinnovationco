import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Home, Wind, Wrench, Scissors, Utensils, Paintbrush } from "lucide-react";
import Image from 'next/image';
import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

interface Service {
  name: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  image: string;
  imageHint: string;
}

const services: Service[] = [
  {
    name: "Home Cleaning",
    icon: Home,
    image: "https://placehold.co/400x300.png",
    imageHint: "cleaning supplies",
  },
  {
    name: "AC Repair",
    icon: Wind,
    image: "https://placehold.co/400x300.png",
    imageHint: "air conditioner",
  },
  {
    name: "Plumbing",
    icon: Wrench,
    image: "https://placehold.co/400x300.png",
    imageHint: "plumbing pipes",
  },
  {
    name: "Beauty & Salon",
    icon: Scissors,
    image: "https://placehold.co/400x300.png",
    imageHint: "beauty salon",
  },
  {
    name: "Catering",
    icon: Utensils,
    image: "https://placehold.co/400x300.png",
    imageHint: "chef cooking",
  },
  {
    name: "Painting",
    icon: Paintbrush,
    image: "https://placehold.co/400x300.png",
    imageHint: "painting wall",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find the right professional for any job, big or small.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.name} className="overflow-hidden group shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <Image
                  src={service.image}
                  alt={service.name}
                  data-ai-hint={service.imageHint}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </CardContent>
              <CardFooter className="p-4 flex items-center gap-4">
                <service.icon className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">{service.name}</h3>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
