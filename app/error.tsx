"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global boundary error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8 border border-border p-12 rounded-xl shadow-sm bg-secondary/5">
          <div className="inline-flex items-center justify-center p-4 bg-destructive/10 text-destructive rounded-full mb-8">
            <AlertTriangle className="h-10 w-10" />
          </div>
          
          <p className="text-sm font-semibold tracking-widest uppercase text-destructive mb-3">
            System Error 500
          </p>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            An Unexpected Error Occurred
          </h1>
          <p className="mt-6 text-base text-muted-foreground leading-relaxed">
            We encountered a critical failure while processing your request. 
            Our engineering team has been notified. We apologize for the disruption to your legal workflows.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button onClick={() => reset()} size="lg" className="h-12 w-full sm:w-auto px-8">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 w-full sm:w-auto px-8">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Return Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
