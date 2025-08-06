'use client'
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar: string;
  avatarFallback: string;
  rating: number;
  service: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "The cleaning service was exceptional. My apartment has never looked better. The professional was punctual and very thorough. Highly recommend!",
    name: "Sarah Johnson",
    title: "Homeowner",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "SJ",
    rating: 5,
    service: "Home Cleaning"
  },
  {
    quote: "I needed an urgent plumbing fix, and Shinnovation Co delivered. The plumber was knowledgeable, friendly, and fixed the issue in no time.",
    name: "Michael Chen",
    title: "Renter",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "MC",
    rating: 5,
    service: "Plumbing"
  },
  {
    quote: "Booking a salon appointment through this platform was so easy. The beautician was professional and did a fantastic job. Will use again!",
    name: "Emily Rodriguez",
    title: "Working Professional",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "ER",
    rating: 4,
    service: "Beauty & Salon"
  },
  {
    quote: "The AC repair was quick and affordable. The technician explained everything clearly. Very satisfied with the service!",
    name: "David Lee",
    title: "Small Business Owner",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "DL",
    rating: 5,
    service: "AC Repair"
  },
];

const AnimatedStar = motion(Star);

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <AnimatedStar
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-accent' : 'text-muted-foreground/50'}`}
        fill={i < rating ? 'currentColor' : 'none'}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }}
      />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-3"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-headline">What Our Clients Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real stories from satisfied customers.
          </p>
        </motion.div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="flex flex-col justify-between p-6 bg-background shadow-lg h-full">
                      <div>
                        <StarRating rating={testimonial.rating} />
                        <blockquote className="mt-4 text-base text-foreground/90">
                          “{testimonial.quote}”
                        </blockquote>
                      </div>
                      <footer className="mt-6">
                        <div className="flex items-center gap-4">
                            <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person portrait" />
                            <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
                            </Avatar>
                            <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-border">
                            <p className="text-xs text-muted-foreground">Service Used: <span className="font-medium text-primary">{testimonial.service}</span></p>
                        </div>
                      </footer>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
