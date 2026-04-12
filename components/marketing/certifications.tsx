import { Award, Shield, Star, Crown } from "lucide-react"

const certifications = [
  { name: "Super Lawyers", year: "2020-2024", icon: Star },
  { name: "Best Lawyers in America", year: "Top 1%", icon: Crown },
  { name: "AV Preeminent", year: "Martindale-Hubbell", icon: Shield },
  { name: "American Bar Association", year: "Member", icon: Award }
]

export function Certifications() {
  return (
    <section className="py-20 bg-secondary/10 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Recognized by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our commitment to excellence is reflected in our professional accolades.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <div 
                key={cert.name} 
                className="flex flex-col items-center justify-center p-8 bg-background border border-border/60 rounded-xl shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="p-4 bg-primary/5 rounded-full mb-4 group-hover:bg-primary/10 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground text-center mb-1">
                  {cert.name}
                </h3>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-center">
                  {cert.year}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
