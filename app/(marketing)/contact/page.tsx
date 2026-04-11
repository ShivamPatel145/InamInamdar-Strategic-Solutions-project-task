"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Header } from "@/components/marketing/header";
import { Footer } from "@/components/marketing/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Building2,
  Car,
  Accessibility,
} from "lucide-react";

// Office locations data
const offices = [
  {
    id: "new-york",
    city: "New York",
    state: "NY",
    address: "100 Legal Way, Suite 500",
    zipCode: "10001",
    phone: "1-212-555-0199",
    email: "nyc@lexosplus.com",
    hours: {
      weekday: "8:00 AM - 6:00 PM",
      saturday: "9:00 AM - 1:00 PM",
      sunday: "Closed",
    },
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304605!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1617902364761!5m2!1sen!2sus",
    parking:
      "Parking garage located in building. Validated parking for clients.",
    accessibility: "Fully ADA accessible with elevator access to all floors.",
    isHeadquarters: true,
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    state: "CA",
    address: "555 Wilshire Boulevard, Floor 22",
    zipCode: "90017",
    phone: "1-310-555-0199",
    email: "la@lexosplus.com",
    hours: {
      weekday: "8:00 AM - 6:00 PM",
      saturday: "By Appointment",
      sunday: "Closed",
    },
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.27405770525!2d-118.69192047471653!3d34.02016130653294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1617902364761!5m2!1sen!2sus",
    parking: "Valet parking available. Street parking also available.",
    accessibility: "Full wheelchair accessibility throughout the office.",
    isHeadquarters: false,
  },
  {
    id: "chicago",
    city: "Chicago",
    state: "IL",
    address: "233 S Wacker Drive, Suite 4500",
    zipCode: "60606",
    phone: "1-312-555-0199",
    email: "chicago@lexosplus.com",
    hours: {
      weekday: "8:30 AM - 5:30 PM",
      saturday: "Closed",
      sunday: "Closed",
    },
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d190255.28306951518!2d-87.87035199999999!3d41.8336479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2c3cd0f4cbed%3A0xafe0a6ad09c0c000!2sChicago%2C%20IL!5e0!3m2!1sen!2sus!4v1617902364761!5m2!1sen!2sus",
    parking: "Building parking garage with competitive daily rates.",
    accessibility: "ADA compliant with accessible restrooms on all floors.",
    isHeadquarters: false,
  },
];

const practiceAreas = [
  { value: "personal-injury", label: "Personal Injury" },
  { value: "family-law", label: "Family Law" },
  { value: "criminal-defense", label: "Criminal Defense" },
  { value: "business-law", label: "Business Law" },
  { value: "estate-planning", label: "Estate Planning" },
  { value: "immigration", label: "Immigration" },
  { value: "other", label: "Other" },
];

// Schema markup for local business SEO
function generateLocalBusinessSchema() {
  return offices.map((office) => ({
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `LexOS++ - ${office.city}`,
    image: "https://lexosplus.com/logo.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressRegion: office.state,
      postalCode: office.zipCode,
      addressCountry: "US",
    },
    telephone: office.phone,
    email: office.email,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
    url: `https://lexosplus.com/contact#${office.id}`,
  }));
}

export default function ContactPage() {
  const [selectedOffice, setSelectedOffice] = useState(offices[0]);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyConsent) {
      alert("Please agree to the Privacy Policy to continue.");
      return;
    }
    // Form submission logic would go here
    setFormSubmitted(true);
  };

  const localBusinessSchema = generateLocalBusinessSchema();

  return (
    <>
      {/* JSON-LD Schema Markup for Local SEO */}
      {localBusinessSchema.map((schema, index) => (
        <Script
          key={index}
          id={`local-business-schema-${index}`}
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Header />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                Contact Our Legal Team
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 leading-relaxed">
                Reach out to discuss your legal needs. Our experienced attorneys
                are ready to help.
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div>
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">
                    Send Us a Message
                  </CardTitle>
                  <CardDescription>
                    Fill out the form below and we will respond within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {formSubmitted ? (
                    <div className="text-center py-8">
                      <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mx-auto mb-4">
                        <svg
                          className="h-8 w-8 text-green-600 dark:text-green-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Thank you for contacting us. An attorney will review
                        your inquiry and respond within 24 hours.
                      </p>
                      <Button
                        onClick={() => setFormSubmitted(false)}
                        variant="outline"
                        className="min-h-[44px]"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            required
                            className="min-h-[44px]"
                            aria-required="true"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            required
                            className="min-h-[44px]"
                            aria-required="true"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            className="min-h-[44px]"
                            aria-required="true"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            className="min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="practiceArea">Practice Area *</Label>
                        <Select required>
                          <SelectTrigger className="min-h-[44px]">
                            <SelectValue placeholder="Select a practice area" />
                          </SelectTrigger>
                          <SelectContent>
                            {practiceAreas.map((area) => (
                              <SelectItem key={area.value} value={area.value}>
                                {area.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="preferredOffice">
                          Preferred Office Location
                        </Label>
                        <Select>
                          <SelectTrigger className="min-h-[44px]">
                            <SelectValue placeholder="Select an office" />
                          </SelectTrigger>
                          <SelectContent>
                            {offices.map((office) => (
                              <SelectItem key={office.id} value={office.id}>
                                {office.city}, {office.state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">
                          Brief Description of Your Legal Matter *
                        </Label>
                        <Textarea
                          id="message"
                          required
                          rows={4}
                          placeholder="Please provide a brief overview of your situation..."
                          className="min-h-[120px]"
                          aria-required="true"
                        />
                      </div>

                      {/* Legal Disclaimer */}
                      <div className="bg-muted/50 rounded-lg p-4 text-xs text-muted-foreground">
                        <p className="font-semibold text-foreground mb-1">
                          No Attorney-Client Relationship
                        </p>
                        <p>
                          Submitting this form does not create an
                          attorney-client relationship. Please do not include
                          confidential or sensitive information in your message.
                          An attorney will contact you to schedule a
                          confidential consultation.
                        </p>
                      </div>

                      {/* Privacy Consent Checkbox */}
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="privacyConsent"
                          checked={privacyConsent}
                          onCheckedChange={(checked) =>
                            setPrivacyConsent(checked === true)
                          }
                          className="mt-1 min-h-[20px] min-w-[20px]"
                          aria-required="true"
                        />
                        <Label
                          htmlFor="privacyConsent"
                          className="text-sm text-muted-foreground cursor-pointer"
                        >
                          I agree to the{" "}
                          <Link
                            href="/privacy"
                            className="text-primary hover:underline"
                          >
                            Privacy Policy
                          </Link>{" "}
                          and consent to being contacted regarding my inquiry. *
                        </Label>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground min-h-[44px]"
                        disabled={!privacyConsent}
                      >
                        Submit Inquiry
                        <ArrowRight
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Quick Contact Options */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone
                        className="h-6 w-6 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">Call Us</p>
                      <a
                        href="tel:+1-800-555-0199"
                        className="text-primary hover:underline"
                      >
                        1-800-555-0199
                      </a>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail
                        className="h-6 w-6 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">Email Us</p>
                      <a
                        href="mailto:contact@lexosplus.com"
                        className="text-primary hover:underline text-sm"
                      >
                        contact@lexosplus.com
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Office Locations */}
            <div className="mt-12 lg:mt-0">
              <h2 className="text-2xl font-serif font-bold mb-6">
                Our Offices
              </h2>

              {/* Office Tabs */}
              <div className="flex gap-2 mb-6 flex-wrap">
                {offices.map((office) => (
                  <Button
                    key={office.id}
                    variant={
                      selectedOffice.id === office.id ? "default" : "outline"
                    }
                    onClick={() => setSelectedOffice(office)}
                    className="min-h-[44px]"
                  >
                    {office.city}
                    {office.isHeadquarters && (
                      <span className="ml-1 text-xs opacity-70">(HQ)</span>
                    )}
                  </Button>
                ))}
              </div>

              {/* Selected Office Details */}
              <Card id={selectedOffice.id} className="border-2">
                <CardContent className="p-0">
                  {/* Map Embed */}
                  <div className="aspect-video w-full bg-muted">
                    <iframe
                      src={selectedOffice.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map showing ${selectedOffice.city} office location`}
                    />
                  </div>

                  <div className="p-6 space-y-6">
                    <div>
                      <h3 className="text-xl font-serif font-bold flex items-center gap-2">
                        <Building2
                          className="h-5 w-5 text-primary"
                          aria-hidden="true"
                        />
                        {selectedOffice.city}, {selectedOffice.state}
                        {selectedOffice.isHeadquarters && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                            Headquarters
                          </span>
                        )}
                      </h3>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex gap-3">
                        <MapPin
                          className="h-5 w-5 text-primary flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <address className="not-italic text-sm text-muted-foreground">
                          {selectedOffice.address}
                          <br />
                          {selectedOffice.city}, {selectedOffice.state}{" "}
                          {selectedOffice.zipCode}
                        </address>
                      </div>
                      <div className="flex gap-3">
                        <Phone
                          className="h-5 w-5 text-primary flex-shrink-0"
                          aria-hidden="true"
                        />
                        <a
                          href={`tel:${selectedOffice.phone}`}
                          className="text-sm text-primary hover:underline"
                        >
                          {selectedOffice.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Clock
                        className="h-5 w-5 text-primary flex-shrink-0"
                        aria-hidden="true"
                      />
                      <div className="text-sm text-muted-foreground">
                        <p>
                          <strong>Monday - Friday:</strong>{" "}
                          {selectedOffice.hours.weekday}
                        </p>
                        <p>
                          <strong>Saturday:</strong>{" "}
                          {selectedOffice.hours.saturday}
                        </p>
                        <p>
                          <strong>Sunday:</strong> {selectedOffice.hours.sunday}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 space-y-3">
                      <div className="flex gap-3">
                        <Car
                          className="h-5 w-5 text-primary flex-shrink-0"
                          aria-hidden="true"
                        />
                        <p className="text-sm text-muted-foreground">
                          {selectedOffice.parking}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Accessibility
                          className="h-5 w-5 text-primary flex-shrink-0"
                          aria-hidden="true"
                        />
                        <p className="text-sm text-muted-foreground">
                          {selectedOffice.accessibility}
                        </p>
                      </div>
                    </div>

                    <Button
                      asChild
                      className="w-full bg-primary text-primary-foreground min-h-[44px]"
                    >
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selectedOffice.address}, ${selectedOffice.city}, ${selectedOffice.state} ${selectedOffice.zipCode}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Directions
                        <ArrowRight
                          className="ml-2 h-4 w-4"
                          aria-hidden="true"
                        />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* All Offices Summary */}
              <div className="mt-8 space-y-4">
                <h3 className="text-lg font-semibold">All Locations</h3>
                {offices.map((office) => (
                  <Card
                    key={office.id}
                    className={`cursor-pointer transition-colors ${
                      selectedOffice.id === office.id
                        ? "border-primary"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedOffice(office)}
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-semibold">
                          {office.city}, {office.state}
                          {office.isHeadquarters && (
                            <span className="ml-2 text-xs text-muted-foreground">
                              (Headquarters)
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {office.phone}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
