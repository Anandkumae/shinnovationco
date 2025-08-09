
'use client';

import { motion } from 'framer-motion';
import { Target, HeartHandshake, Globe, BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Mission() {
  const missions = [
    {
      icon: <HeartHandshake className="w-8 h-8 text-primary" />,
      title: "Purpose-Driven",
      description: "Our purpose is to build technologies that serve for the wellness of our world."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Biosphere-Centered",
      description: "The experiences we create are not just human-centered, they are designed for the wellness of all living beings."
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-primary rotate-90" />,
      title: "Empathy-first<br/>Innovation-second",
      description: "We believe innovation should begin with empathy, evolve with intention, and impact every corner and pillar of life on earth."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };
  
  return (
    <section id="mission" className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-12 space-y-4"
        >
          <div className="flex justify-center">
            <div className="bg-primary/10 p-4 rounded-full">
              <Target className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-headline text-foreground">Our Mission</h2>
          <p className="mt-2 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection.
          </p>
        </motion.div>

        <motion.div 
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {missions.map((mission, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
            >
              <Card className="text-center h-full bg-muted/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="items-center">
                  <div className="flex items-center justify-center bg-primary/10 p-4 rounded-full mb-4">
                    {mission.icon}
                  </div>
                  <CardTitle 
                    className="text-xl font-bold font-headline text-primary"
                    dangerouslySetInnerHTML={{ __html: mission.title }}
                  />
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{mission.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
