'use client'
import { motion } from 'framer-motion';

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
      </div>
    </section>
  )
}
