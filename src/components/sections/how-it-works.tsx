'use client'
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ListChecks, CalendarClock, Wrench } from "lucide-react";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      icon: <ListChecks className="w-10 h-10 text-primary" />,
      title: "Choose a Service",
      description: "Dive into our comprehensive catalog of home and personal services with transparent pricing."
    },
    {
      icon: <CalendarClock className="w-10 h-10 text-primary" />,
      title: "Pick Date & Time",
      description: "Your convenience is key. Our flexible scheduling allows you to book a service for a time that fits perfectly into your life."
    },
    {
      icon: <Wrench className="w-10 h-10 text-primary" />,
      title: "Get it Done Professionally",
      description: "A skilled and verified service provider will arrive on schedule. Relax while they handle the job efficiently."
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-headline">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Booking a trusted professional is as easy as 1, 2, 3.
          </p>
        </motion.div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
            >
              <Card className="text-center p-6 bg-background border-border/60 shadow-lg h-full">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full">
                    {step.icon}
                  </div>
                  <CardTitle className="mt-4 text-2xl font-headline">{step.title}</CardTitle>
                </CardHeader>
                <CardDescription className="mt-2 text-base text-muted-foreground">
                  {step.description}
                </CardDescription>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
