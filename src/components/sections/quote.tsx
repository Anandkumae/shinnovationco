'use client';

import { motion } from 'framer-motion';

export default function Quote() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <blockquote className="text-2xl md:text-4xl font-bold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            "Technology should enhance human-nature connection, not replace it."
          </blockquote>
          <p className="mt-6 text-lg text-muted-foreground">
            This simple principle guides everything we do, <br /> from the products we build to the communities we nurture.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
