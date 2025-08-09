
'use client';

import { motion } from 'framer-motion';
import { Target, HeartHandshake, Globe, BrainCircuit } from 'lucide-react';

export default function Mission() {
  return (
    <section id="mission" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Target className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-headline text-foreground">Our Mission</h2>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground">
            To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection.
          </p>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-muted/30 p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                 <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <HeartHandshake className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline text-primary">Purpose-Driven</h3>
              </div>
              <p className="text-muted-foreground">
                Our purpose is to build technologies that serve for the wellness of our world
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-muted/30 p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                 <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline text-primary">Biosphere-Centered</h3>
              </div>
              <p className="text-muted-foreground">
                The experience we create are not just human-centered, they are designed for the wellness of all living beings.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-muted/30 p-8 rounded-2xl lg:col-span-1 md:col-span-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                 <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <BrainCircuit className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline text-primary">Empathy-first innovation-second</h3>
              </div>
              <p className="text-muted-foreground">
                We believe Innovation should begin with empathy, evolve with intention, and impact every corner and pillar of life on earth.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
