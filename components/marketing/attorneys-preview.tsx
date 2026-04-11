import Link from "next/link";
import { ArrowLeftRight, ArrowUpRight } from "lucide-react";

const attorneys = [
  {
    name: "Jonathan E. Inamdar",
    role: "Senior Managing Partner",
    focus: "Complex Commercial Litigation",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Eleanor Sterling",
    role: "Partner & CTO",
    focus: "Mergers & AI Integration",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80",
  },
  {
    name: "Marcus Vance",
    role: "Partner",
    focus: "White Collar Defense",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80",
  },
];

export function AttorneysPreview() {
  return (
    <section id="attorneys" className="relative bg-secondary/30 py-24 sm:py-32 border-y border-border/50">
      <div className="absolute top-10 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-border/50 pb-8">
          <div>
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Our Leadership
            </h2>
            <h3 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Elite Counsel.
            </h3>
          </div>
          <Link 
            href="/attorneys" 
            className="mt-6 md:mt-0 inline-flex items-center text-sm font-semibold tracking-widest uppercase text-foreground hover:text-primary transition-colors group"
          >
            Meet All Partners
            <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {attorneys.map((attorney) => (
            <div key={attorney.name} className="group cursor-pointer">
              {/* Image / Portrait */}
              <div className="aspect-[3/4] w-full bg-card border border-border/60 flex items-center justify-center mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                <img 
                  src={attorney.image} 
                  alt={`Portrait of ${attorney.name}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="bg-background p-2 shadow-sm rounded-full">
                    <ArrowUpRight className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </div>
              
              {/* Info */}
              <div>
                <h4 className="font-serif text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {attorney.name}
                </h4>
                <p className="text-sm font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-2">
                  {attorney.role}
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Focus: {attorney.focus}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
