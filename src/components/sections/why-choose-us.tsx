
'use client'
import { BadgeCheck, Lock, ShieldCheck, Users, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <BadgeCheck className="w-8 h-8 text-primary" />,
      title: "Verified Experts",
      description: "Every professional on our platform is background-checked and vetted for quality."
    },
    {
      icon: <Lock className="w-8 h-8 text-primary" />,
      title: "Secure Payments",
      description: "Pay securely through our platform only after the service is completed to your satisfaction."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Trust & Security",
      description: "Your data and privacy are always protected with industry best practices."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Expansive Mindset",
      description: "Our expansive mindset fuels limitless innovation"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Sustainable Growth",
      description: "Our solutions drive measurable results for business and communities."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="why-us" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-3"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-headline">Why Choose Us?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover What makes The Shinnovation Co the right partner for your future.
          </p>
        </motion.div>
        <motion.div 
          className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col items-center text-center"
              variants={itemVariants}
            >
              <motion.div 
                className="flex items-center justify-center bg-primary/10 p-4 rounded-full mb-4"
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold font-headline text-primary">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
