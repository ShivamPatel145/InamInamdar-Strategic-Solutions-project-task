import Link from "next/link"
import { Scale, Mail, CheckCircle2, Shield, Clock, ArrowRight, Phone } from "lucide-react"

export default function SignUpSuccessPage() {
  const nextSteps = [
    {
      icon: Mail,
      title: "Check Your Email",
      description: "We've sent a verification link to your email address. Click it to activate your secure client portal account.",
      highlight: true,
    },
    {
      icon: Shield,
      title: "Secure Your Account",
      description: "Once verified, you'll be prompted to set up two-factor authentication for maximum security.",
      highlight: false,
    },
    {
      icon: Clock,
      title: "Attorney Review",
      description: "Our intake team will review your registration and an attorney will reach out within 24 hours to schedule your consultation.",
      highlight: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">

      {/* Minimal Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Scale className="h-6 w-6 text-primary" />
            <span className="font-serif text-xl font-bold text-foreground">
              LexOS<span className="text-muted-foreground opacity-60">++</span>
            </span>
          </Link>
          <Link
            href="/auth/login"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Sign in instead
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg">

          {/* Success Hero */}
          <div className="text-center mb-10">
            {/* Animated checkmark */}
            <div className="relative mx-auto w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-ping" />
              <div className="relative h-20 w-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500" strokeWidth={1.5} />
              </div>
            </div>

            <h1 className="font-serif text-3xl font-bold text-foreground mb-3">
              Account Created Successfully
            </h1>
            <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
              Welcome to LexOS++. Your secure client portal account has been created. One final step remains.
            </p>
          </div>

          {/* Email Verify Banner */}
          <div className="rounded-2xl border-2 border-primary/20 bg-primary/5 p-6 mb-6 flex gap-4 items-start">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Verify your email address</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We&apos;ve sent a verification link to your inbox. Click the link in that email to activate your account and gain access to the client portal.
              </p>
              <p className="text-xs text-muted-foreground mt-3">
                Didn&apos;t receive it?{" "}
                <span className="text-primary font-medium">Check your spam folder</span>
                {" "}or contact us below.
              </p>
            </div>
          </div>

          {/* Next Steps */}
          <div className="rounded-2xl border border-border/50 bg-card overflow-hidden mb-6">
            <div className="px-5 py-4 border-b border-border/50">
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">What Happens Next</p>
            </div>
            <div className="divide-y divide-border/50">
              {nextSteps.map((step, i) => (
                <div key={step.title} className="flex gap-4 px-5 py-4">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 ${step.highlight ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-muted"}`}>
                    <step.icon className={`h-4 w-4 ${step.highlight ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs text-muted-foreground">Step {i + 1}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">{step.title}</p>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link
              href="/auth/login"
              className="flex items-center justify-center gap-2 w-full h-11 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Go to Login
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="flex items-center justify-center w-full h-11 rounded-md border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors"
            >
              Return to Homepage
            </Link>
          </div>

          {/* Footer Help */}
          <div className="mt-8 pt-6 border-t border-border/50 text-center">
            <p className="text-xs text-muted-foreground mb-3">Need immediate assistance?</p>
            <div className="flex items-center justify-center gap-6">
              <a
                href="tel:+18005550199"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                1-800-555-0199
              </a>
              <a
                href="mailto:intake@lexosplus.com"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                intake@lexosplus.com
              </a>
            </div>
          </div>

        </div>
      </main>

      {/* Bottom branding strip */}
      <footer className="border-t border-border/50 py-4 text-center">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} LexOS++ · All communications are protected by attorney-client privilege.
        </p>
      </footer>
    </div>
  )
}
