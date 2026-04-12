"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section id="contact" className="bg-background py-24 sm:py-32 border-t border-border/50" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center border border-border p-12 sm:p-16 rounded-xl shadow-sm bg-secondary/10"
        >
          <div className="inline-flex items-center gap-2 mb-6 text-sm font-semibold tracking-widest uppercase text-muted-foreground">
            <span className="h-px w-6 bg-accent"></span>
            Advisory Services
            <span className="h-px w-6 bg-accent"></span>
          </div>

          <h2 
            id="cta-heading" 
            className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            Ready to Discuss Your Case?
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
            Schedule a confidential consultation with our experienced legal team. 
            We are available to help you understand your options and secure your rights.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              asChild 
              className="h-14 px-8 text-sm font-semibold tracking-widest uppercase"
            >
              <Link href="/free-case-evaluation" className="flex items-center gap-2">
                Start Free Evaluation
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              asChild 
              className="h-14 px-8 text-sm font-semibold tracking-widest uppercase transition-colors"
            >
              <a href="tel:+1-800-555-0199" className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Call 1-800-555-0199
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
