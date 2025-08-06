import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar: string;
  avatarFallback: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote: "The cleaning service was exceptional. My apartment has never looked better. The professional was punctual and very thorough. Highly recommend!",
    name: "Sarah Johnson",
    title: "Homeowner",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "SJ",
    rating: 5,
  },
  {
    quote: "I needed an urgent plumbing fix, and Service Hub delivered. The plumber was knowledgeable, friendly, and fixed the issue in no time.",
    name: "Michael Chen",
    title: "Renter",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "MC",
    rating: 5,
  },
  {
    quote: "Booking a salon appointment through this platform was so easy. The beautician was professional and did a fantastic job. Will use again!",
    name: "Emily Rodriguez",
    title: "Working Professional",
    avatar: "https://placehold.co/100x100.png",
    avatarFallback: "ER",
    rating: 4,
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}
      />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Clients Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real stories from satisfied customers.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col justify-between p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <StarRating rating={testimonial.rating} />
                <blockquote className="mt-4 text-lg italic text-foreground">
                  “{testimonial.quote}”
                </blockquote>
              </CardContent>
              <footer className="mt-6 flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person portrait" />
                  <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </footer>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
