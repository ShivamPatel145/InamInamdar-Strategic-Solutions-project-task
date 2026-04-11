import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Insights() {
  const insights = [
    {
      date: "October 12, 2026",
      category: "Firm News",
      title: "LexOS++ Secures Landmark Victory in Federal Trade Commission Antitrust Trial",
    },
    {
      date: "September 28, 2026",
      category: "Publication",
      title: "Navigating the New Regulatory Landscape of Artificial Intelligence in Healthcare",
    },
    {
      date: "September 15, 2026",
      category: "Deal",
      title: "Firm Advises Global Energy Corp on $14.2B Cross-Border Acquisition",
    },
  ];

  return (
    <section id="insights" className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-16">
          
          <div className="lg:col-span-1">
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Insights & News
            </h2>
            <h3 className="font-serif text-4xl font-bold tracking-tight text-foreground mb-6">
              Leading the <br />Conversation.
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Analysis of key legal developments, notable firm victories, 
              and expert commentary from our senior partners.
            </p>
            <Link 
              href="/insights" 
              className="inline-flex items-center text-sm font-semibold tracking-widest uppercase text-primary hover:text-primary/80 transition-colors group"
            >
              Read All Insights
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="lg:col-span-2">
            <div className="border-t-2 border-primary">
              {insights.map((item, index) => (
                <Link
                  key={index}
                  href="/insights"
                  className="group block py-8 border-b border-border/50 hover:bg-secondary/20 transition-colors px-4 -mx-4 sm:px-6 sm:-mx-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-4">
                    <span className="text-xs font-semibold tracking-[0.1em] uppercase text-primary w-24">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
                      {item.date}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                    {item.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
