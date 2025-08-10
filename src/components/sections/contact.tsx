
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { saveContactMessage } from "@/ai/flows/contact-us-flow"
import { useState } from "react"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
  service: z.string().optional(),
})

export default function Contact() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      service: "",
    },
  })
  
  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ service: string }>;
      form.setValue("service", customEvent.detail.service);
      
      const serviceField = document.getElementById('service-selection');
      const serviceName = document.getElementById('service-name');
      if (serviceField && serviceName) {
        serviceName.textContent = `Booking Inquiry for: ${customEvent.detail.service}`;
        serviceField.style.display = 'block';
      }
    };

    window.addEventListener('select-service', handleServiceSelect);

    return () => {
      window.removeEventListener('select-service', handleServiceSelect);
    };
  }, [form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    try {
      const result = await saveContactMessage(values);
      if (result.success) {
        toast({
          title: "Message Sent!",
          description: "We'll be in touch soon. Thanks for connecting!",
        })
        form.reset();
        const serviceField = document.getElementById('service-selection');
        if (serviceField) serviceField.style.display = 'none';
      } else {
        throw new Error("Failed to send message.")
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="w-full py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-muted to-transparent p-6 sm:p-8 md:p-12 rounded-2xl"
        >
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-4 text-center lg:text-left overflow-hidden">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">
                Contact Us
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed mx-auto lg:mx-0">
                We'd love to hear from you! Fill out the form below or send us an email. Our team will get back to you soon.
              </p>
               <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground pt-4">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:aryanshinde.shinnovationco@gmail.com" className="hover:text-primary transition-colors break-all">
                  aryanshinde.shinnovationco@gmail.com
                </a>
              </div>
            </div>
            <div className="space-y-4">
                <div id="service-selection" style={{display: 'none'}} className="bg-primary/10 p-4 rounded-lg text-center">
                  <p id="service-name" className="font-semibold text-primary"></p>
                </div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <input type="hidden" {...field} />
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your Name" {...field} className="bg-background/80 focus:ring-2 focus:ring-accent" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="your.email@example.com" {...field} className="bg-background/80 focus:ring-2 focus:ring-accent" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="How can we help you today?" className="min-h-[120px] bg-background/80 focus:ring-2 focus:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isSubmitting}>
                      {isSubmitting ? 'Analyzing...' : 'Let\'s Connect!'}
                    </Button>
                  </form>
                </Form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
