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
          className="text-4xl md:text-7xl font-semibold font-headline mb-4 text-background"
        >
          Building the future, <span className="text-blue-500">Together</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-2xl font-semibold text-background/80"
        >
          We're creating innovative solutions that bridge the gap between technology and human connection. Our dual-focus approach brings together the best of both worlds.
        </motion.p>
      </div>
    </section>
  )
}
