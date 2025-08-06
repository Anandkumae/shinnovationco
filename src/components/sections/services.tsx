'use client';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Wind, Wrench, Scissors, Utensils, Paintbrush, Dog, Shirt } from "lucide-react";
import { motion } from "framer-motion";
import type { LucideProps } from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

interface Service {
  name: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
}

const services: Service[] = [
  { name: "Cleaning", icon: Home },
  { name: "AC Repair", icon: Wind },
  { name: "Beauty", icon: Scissors },
  { name: "Pet Grooming", icon: Dog },
  { name: "Laundry", icon: Shirt },
  { name: "Plumbing", icon: Wrench },
  { name: "Catering", icon: Utensils },
  { name: "Painting", icon: Paintbrush },
];

export default function Services() {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      },
    }),
  };
  
  const handleBookNowClick = (serviceName: string) => {
    // Dispatch a custom event with the service name
    const event = new CustomEvent('select-service', { detail: { service: serviceName } });
    window.dispatchEvent(event);

    // Scroll to the contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-3"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-headline">Dynamic Services Grid</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find the right professional for any job, big or small.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <Card className="overflow-hidden group bg-muted/40 shadow-lg h-full flex flex-col">
                <CardContent className="p-6 flex-grow flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-background rounded-full mb-4">
                    <service.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{service.name}</h3>
                </CardContent>
                <CardFooter className="p-4 bg-muted/60">
                  <Button 
                    variant="ghost" 
                    className="w-full hover:bg-primary/20"
                    onClick={() => handleBookNowClick(service.name)}
                  >
                    Book Now
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
