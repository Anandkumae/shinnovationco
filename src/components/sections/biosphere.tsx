'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

export default function Biosphere() {
  return (
    <section id="biosphere" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
                <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                  <Globe className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">Biosphere-Centered by Design</h2>
                <p className="mt-6 text-lg md:text-xl text-muted-foreground">
                    We build technologies that serve the wellness of our world. Our experiences are not just human-centered; they are designed for the wellness of all living beings. We are committed to creating a sustainable and harmonious future for all.
                </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
                <img src="https://placehold.co/600x400.png" alt="Nature and technology" className="rounded-2xl shadow-2xl" data-ai-hint="nature technology" />
            </motion.div>
        </div>
      </div>
    </section>
  );
}
