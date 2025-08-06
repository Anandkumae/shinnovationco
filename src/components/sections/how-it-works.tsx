import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ListChecks, CalendarClock, Wrench } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <ListChecks className="w-10 h-10 text-primary" />,
      title: "Select a Service",
      description: "Browse our wide range of professional services and choose the one you need."
    },
    {
      icon: <CalendarClock className="w-10 h-10 text-primary" />,
      title: "Choose Date & Time",
      description: "Pick a convenient date and time slot that works best for your schedule."
    },
    {
      icon: <Wrench className="w-10 h-10 text-primary" />,
      title: "Get it Done",
      description: "A verified professional will arrive on time and get the job done right."
    }
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Booking a service is as easy as 1, 2, 3.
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
