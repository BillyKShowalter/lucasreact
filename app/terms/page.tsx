import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export default function TermsAndConditionsPage() {
  return (
  <main className="min-h-screen bg-background pt-32 sm:pt-40 pb-40 px-6">
      <div className="container max-w-4xl mx-auto">
        
        <p className="text-electric font-bold tracking-[0.3em] uppercase text-xs flex items-center gap-2 mb-4">
          <span className="w-6 h-[1px] bg-electric"></span> Legal
        </p>
        
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4 tracking-tight">
          Terms and Conditions
        </h1>
        <p className="text-muted text-sm font-light mb-12">
          Effective Date: April 14, 2026
        </p>

        <div className="space-y-10 text-muted font-light leading-relaxed">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground">1. Agreement to Terms</h2>
            <p>
              By accessing or using the {BUSINESS.name} website (“Site”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree to all of these Terms, do not access or use this Site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">2. Services Provided</h2>
            <p>
              {BUSINESS.name} provides general contracting services, including but not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Residential remodeling</li>
              <li>Roofing and exterior services</li>
              <li>General new construction and additions</li>
              <li>Online estimates and project scheduling requests</li>
            </ul>
            <p className="text-sm italic">All services are subject to availability, inspection, and formal approval.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">3. Estimates and Quotes</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Any estimate or quote submitted through the Site is non-binding and provided for informational purposes only.</li>
              <li>Final pricing is confirmed only after an on-site inspection or formal consultation.</li>
              <li>Prices may vary based on materials, labor, site conditions, and project scope changes.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">4. Intellectual Property</h2>
            <p>
              All content on this Site—including text, high-precision logos, architectural images, and design elements—is the property of {BUSINESS.name} and may not be copied, reproduced, or distributed without express written permission.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">5. Limitation of Liability</h2>
            <p>
              {BUSINESS.name} is not liable for:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Indirect, incidental, or consequential damages arising from site use.</li>
              <li>Errors, inaccuracies, or omissions in website content.</li>
              <li>Delays caused by factors beyond our reasonable control.</li>
            </ul>
            <p>Use of the Site is strictly at your own risk.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">6. Governing Law</h2>
            <p>
              These Terms shall be governed by and interpreted under the laws of the State of Indiana, United States.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-heading font-bold text-foreground pt-6 border-t border-white/10">7. Contact Information</h2>
            <div className="bg-surface border border-white/10 p-8 rounded-xl space-y-2">
              <p className="font-bold text-foreground text-lg">{BUSINESS.name}</p>
              <p>{BUSINESS.address}</p>
              <p>{BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}</p>
              <p className="pt-2">Phone: <Link href={BUSINESS.phoneLink} className="text-electric hover:underline">{BUSINESS.phone}</Link></p>
              <p>Email: <a href={`mailto:${BUSINESS.email}`} className="text-electric hover:underline">{BUSINESS.email}</a></p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
