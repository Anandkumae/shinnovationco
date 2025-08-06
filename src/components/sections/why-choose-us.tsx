import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BadgeCheck, Lock, Tag, Clock } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <BadgeCheck className="w-8 h-8 text-accent" />,
      title: "Verified Professionals",
      description: "Every professional on our platform is background-checked and vetted for quality."
    },
    {
      icon: <Lock className="w-8 h-8 text-accent" />,
      title: "Secure Payments",
      description: "Pay securely through our platform only after the service is completed to your satisfaction."
    },
    {
      icon: <Tag className="w-8 h-8 text-accent" />,
      title: "Transparent Pricing",
      description: "No hidden fees. See the price upfront before you book any service."
    },
    {
      icon: <Clock className="w-8 h-8 text-accent" />,
      title: "24/7 Support",
      description: "Our customer support team is available around the clock to help with any issues."
    }
  ];

  return (
    <section id="why-us" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose Us?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We provide a service you can trust. Here’s why we stand out.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center bg-accent/10 p-4 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold font-headline">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
