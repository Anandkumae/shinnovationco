
'use client'
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section 
      className="bg-gradient-to-br from-blue-100 to-green-50 flex items-center justify-center text-foreground px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      style={{ minHeight: 'calc(80vh - 5rem)' }} // 5rem is the new height of the header
    >
      <div className="text-center max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-4xl sm:text-6xl md:text-7xl font-semibold font-headline mb-4 leading-tight"
        >
          Building a <br /> <span className="text-accent">Sustainable</span> <span className="text-primary">Tomorrow</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl md:text-xl font-semibold text-foreground/80 mx-auto max-w-2xl"
        >
          Innovating today with solutions that create lasting impact for generations to come.
        </motion.p>
      </div>
    </section>
  )
}
