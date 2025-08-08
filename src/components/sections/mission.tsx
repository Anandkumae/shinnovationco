'use client';

import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

export default function Mission() {
  return (
    <section id="mission" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Target className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">Our Purpose-Driven Mission</h2>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground">
            To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
