import Link from "next/link";
import { Metadata } from "next";
import { PhoneCall, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { BUSINESS } from "@/lib/constants";
import { defaultMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Contact | Lucas Construction",
  description: "Request a free estimate for roofing, exteriors, remodels, additions, new construction, or decks.",
};

export default function ContactPage() {
  return (
    <div className="container space-y-12 pb-16">
      <div className="rounded-3xl bg-primary text-white p-10 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Contact</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Let’s plan your project</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          Call, email, or submit the form. We’ll respond within one business day to schedule your site visit.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button asChild size="lg" variant="dark" className="bg-secondary hover:bg-secondaryDark">
            <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}>
              <PhoneCall className="mr-2 h-5 w-5" />
              Call {BUSINESS.phone}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:border-white/60">
            <Link href={`mailto:${BUSINESS.email}`}>
              <Mail className="mr-2 h-5 w-5" />
              {BUSINESS.email}
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
        <ContactForm />
        <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-8 shadow-card">
          <h3 className="text-xl font-semibold text-primary">Visit or call</h3>
          <div className="flex items-start gap-3 text-accent">
            <MapPin className="mt-1 h-5 w-5 text-secondary" />
            <div>
              <p className="font-semibold text-primary">{BUSINESS.location}</p>
              <p>Serving the Wabash Valley and nearby towns.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-accent">
            <PhoneCall className="h-5 w-5 text-secondary" />
            <Link href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="font-semibold text-primary">
              {BUSINESS.phone}
            </Link>
          </div>
          <div className="flex items-center gap-3 text-accent">
            <Mail className="h-5 w-5 text-secondary" />
            <Link href={`mailto:${BUSINESS.email}`} className="font-semibold text-primary">
              {BUSINESS.email}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
