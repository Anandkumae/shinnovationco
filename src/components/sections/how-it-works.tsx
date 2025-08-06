import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ListChecks, CalendarClock, Wrench } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <ListChecks className="w-10 h-10 text-primary" />,
      title: "Select a Service",
      description: "Dive into our comprehensive catalog of home and personal services. From plumbing to pampering, find exactly what you need with transparent pricing and detailed descriptions."
    },
    {
      icon: <CalendarClock className="w-10 h-10 text-primary" />,
      title: "Choose Date & Time",
      description: "Your convenience is key. Our flexible scheduling system allows you to book a service for a time that fits perfectly into your life, whether it's today, next week, or next month."
    },
    {
      icon: <Wrench className="w-10 h-10 text-primary" />,
      title: "Get it Done by Professionals",
      description: "A skilled and verified service provider will arrive at your location on schedule. Relax while they handle the job efficiently, leaving you with perfect results and peace of mind."
    }
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Booking a trusted professional is as easy as 1, 2, 3.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  {step.icon}
                </div>
                <CardTitle className="mt-4 font-headline">{step.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-base">
                {step.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
