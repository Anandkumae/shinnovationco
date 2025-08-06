'use client'
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SplitCTA() {
  return (
    <section id="cta" className="w-full py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div 
            className="p-8 rounded-2xl bg-gradient-to-br from-primary to-secondary flex flex-col items-center justify-center text-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter text-primary-foreground font-headline mb-4">Book Trusted Professionals</h2>
            <p className="text-primary-foreground/80 mb-6 max-w-sm">
              Ready to get things done? Find and book a top-rated professional for any task in just a few clicks.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/#services">
                  <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      Book Now
                  </Button>
                </Link>
            </motion.div>
          </motion.div>
          <motion.div 
            className="p-8 rounded-2xl bg-muted flex flex-col items-center justify-center text-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter font-headline mb-4">Grow Your Business as a Service Provider</h2>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Join our network of skilled professionals to reach more customers and take your business to the next level.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/join-provider">
                  <Button size="lg" variant="secondary">
                      Become a Provider
                  </Button>
                </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
