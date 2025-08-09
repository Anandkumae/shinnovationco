
'use client'
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-100 to-green-50 min-h-[calc(100vh-4rem)] flex items-center justify-center text-foreground px-6 -mt-16 pt-16">
      <div className="text-center max-w-3xl">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-4xl md:text-7xl font-semibold font-headline mb-4 leading-tight"
        >
          <span className="text-secondary">Sustainable GREEN</span><br />
          <span className="text-primary">Tomorrow BLUE</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-2xl font-semibold text-foreground/80 mx-auto"
        >
          Building technology that brings people together and promotes well-being. Our dual-focus approach creates meaningful connections in the digital age.
        </motion.p>
      </div>
    </section>
  )
}
