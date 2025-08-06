'use client'
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#10B981] via-[#22D3EE] to-[#FACC15] min-h-[calc(100vh-4rem)] flex items-center justify-center text-white px-6 -mt-16 pt-16">
      <div className="text-center max-w-3xl">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-4xl md:text-7xl font-extrabold font-headline mb-4 text-background"
        >
          On-demand Home Services You Can Trust
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.2, duration: 0.6 }} 
          className="text-lg md:text-xl mb-8 text-background/80"
        >
          Book top-rated experts for cleaning, beauty, appliances & more
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/#services">
              <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                Book a Service
              </Button>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/join-provider">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto shadow-lg">
                Join as a Provider
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
