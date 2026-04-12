import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Scale, Search, ArrowRight, Home } from "lucide-react";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center justify-center p-4 bg-secondary/30 rounded-full mb-8">
            <Scale className="h-10 w-10 text-primary opacity-50" />
            <Search className="h-6 w-6 text-primary absolute translate-x-2 translate-y-2" />
          </div>
          
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
            Error 404
          </p>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The page you are looking for has been moved, deleted, or possibly never existed.
            Our legal team ensures strict adherence to routing precedents, but this URL slipped the brief.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="h-12 w-full sm:w-auto px-8">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Return to Homepage
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 w-full sm:w-auto px-8">
              <Link href="/contact" className="group">
                Contact Support
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
