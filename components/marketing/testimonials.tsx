"use client";

import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote: "The team at LexOS++ handled my case with exceptional professionalism. They secured a settlement that far exceeded my expectations.",
    author: "Sarah M.",
    role: "Personal Injury Client",
    rating: 5,
  },
  {
    quote: "During the most difficult time in my life, they provided compassionate guidance and fought tirelessly for my family's best interests.",
    author: "Michael R.",
    role: "Family Law Client",
    rating: 5,
  },
  {
    quote: "Their business law expertise helped us navigate complex contracts and protect our intellectual property. Invaluable partners.",
    author: "Jennifer L.",
    role: "Business Law Client",
    rating: 5,
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="bg-secondary/20 py-24 border-b border-border/50" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <h2 
            id="testimonials-heading" 
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Client Success Stories
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Hear from clients who trusted us with their most important legal matters.
          </p>
        </motion.div>

        <motion.div 
          ref={containerRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid gap-8 md:grid-cols-3"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
            }}>
              <Card className="h-full bg-card border border-border/60 hover:shadow-md transition-shadow">
                <CardContent className="pt-8 flex flex-col h-full">
                  <div className="flex gap-1 mb-6" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="flex-grow">
                    <p className="font-serif text-lg leading-relaxed text-card-foreground">
                      "{testimonial.quote}"
                    </p>
                  </blockquote>
                  <div className="mt-8 border-t border-border/50 pt-5">
                    <p className="font-bold text-sm text-foreground">{testimonial.author}</p>
                    <p className="text-xs font-medium text-muted-foreground mt-1">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
