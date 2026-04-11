import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Scale, Mail, CheckCircle } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Scale className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">LexOS++</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <Card className="border-border shadow-lg text-center">
            <CardHeader className="pb-2">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-serif text-foreground">Account Created!</CardTitle>
              <CardDescription className="text-muted-foreground">
                Please verify your email to continue
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-6">
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-center justify-center gap-2 text-primary mb-2">
                  <Mail className="w-5 h-5" />
                  <span className="font-medium">Check Your Inbox</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  We&apos;ve sent a verification link to your email address. 
                  Click the link to activate your client portal account.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Didn&apos;t receive the email? Check your spam folder or contact our office for assistance.
                </p>
                
                <Button asChild variant="outline" className="w-full">
                  <Link href="/auth/login">
                    Return to Login
                  </Link>
                </Button>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Need immediate assistance? Call our office at{" "}
                  <a href="tel:+18005551234" className="text-primary hover:underline">
                    (800) 555-1234
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
