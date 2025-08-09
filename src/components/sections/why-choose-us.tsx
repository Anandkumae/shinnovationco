
'use client'
import { ShieldCheck, Users, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WhyChooseUs() {
  const features = [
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
        staggerChildren: 0.2,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="why-us" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-3 mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-headline">Why Choose Us?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover What makes The Shinnovation Co the right partner for your future.
          </p>
        </motion.div>
        <motion.div 
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
            >
              <Card className="text-center h-full bg-background/60 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <CardHeader className="items-center">
                  <div 
                    className="flex items-center justify-center bg-primary/10 p-4 rounded-full mb-4"
                  >
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-bold font-headline text-primary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
