import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function JoinProvider() {
  const benefits = [
    "Reach more clients in your area",
    "Enjoy flexible working hours",
    "Grow your business and visibility",
    "Simple and secure payment processing",
  ];

  return (
    <section id="join-provider" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="relative w-full h-64 lg:h-auto lg:min-h-[400px] rounded-lg overflow-hidden">
            <Image
              src="https://placehold.co/600x400.png"
              alt="Tools for various services"
              data-ai-hint="tools workshop"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Grow Your Business With Us
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Join our network of trusted professionals and connect with thousands of customers looking for your skills.
            </p>
            <ul className="grid gap-2 py-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <Button size="lg">Become a Provider</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
