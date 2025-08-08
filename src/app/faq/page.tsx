
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How do I book a service?",
    answer: "You can book a service by browsing our service catalog on the homepage, selecting the service you need, choosing a convenient date and time, and confirming your booking. All pricing is transparent and shown upfront."
  },
  {
    question: "Are the service professionals verified?",
    answer: "Yes, absolutely. Every professional on the Shinnovation Co platform undergoes a rigorous background check and is vetted for quality and experience to ensure you receive top-tier service."
  },
  {
    question: "How does payment work?",
    answer: "Payments are handled securely through our platform. You only pay after the service has been completed to your satisfaction. We accept all major credit cards."
  },
  {
    question: "What is your cancellation policy?",
    answer: "You can cancel or reschedule your service up to 24 hours before the scheduled time free of charge. Cancellations made within 24 hours of the appointment may be subject to a small fee."
  },
  {
    question: "How can I become a service provider?",
    answer: "We're always looking for skilled professionals to join our network! You can apply by visiting the 'Join as a Provider' page and filling out the application form. We'll review it and get back to you."
  },
  {
    question: "What does 'Biosphere-Centered' mean?",
    answer: "It means we design our technology and operate our business with the wellness of the entire planet in mind, not just humans. We are committed to sustainability and promoting services that are environmentally conscious."
  },
];


export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Frequently Asked Questions
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                Have questions? We've got answers.
              </p>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg text-left hover:no-underline text-primary">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
