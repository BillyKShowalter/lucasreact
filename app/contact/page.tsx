import { Metadata } from "next";
import { PhoneCall, Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { InnerPageHero } from "@/components/InnerPageHero";
import { BUSINESS } from "@/lib/constants";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Contact & Commissions | Lucas Construction",
  description: "Request a free estimate for roofing, exteriors, remodels, additions, new construction, or decks in Terre Haute.",
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero 
        title="Let's build something."
        description="Whether you need a full remodel, a new deck, or an emergency roof repair, our Terre Haute crew is ready. Reach out below for a free, transparent estimate."
        image="/images/wabash-valley-new-residential-construction-1024.webp"
      />

      <section className="py-24 relative z-10 bg-background">
        <div className="container max-w-7xl mx-auto px-6 grid gap-16 lg:grid-cols-2 items-start">
          
          {/* ========================================= */}
          {/* LEFT SIDE: Directory & Info Cards */}
          {/* ========================================= */}
          <div className="order-2 lg:order-1 flex flex-col gap-6">
            <h2 className="text-3xl font-light text-white mb-4">Direct Directory</h2>
            
            {/* Phone Card */}
            <div className="liquid-glass border border-white/10 rounded-2xl p-6 sm:p-8 flex items-start gap-6 group hover:border-electric/40 transition-colors">
              <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-electric shrink-0 group-hover:scale-110 transition-transform">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primaryDark mb-1">Direct Line</p>
                <a href={`tel:${BUSINESS.phone.replace(/-/g, "")}`} className="text-xl sm:text-2xl font-light text-white hover:text-electric transition-colors">
                  {BUSINESS.phone}
                </a>
                <p className="text-sm font-light text-primaryDark mt-2">Tap to call immediately for urgent inquiries or storm damage response.</p>
              </div>
            </div>

            {/* Email Card */}
            <div className="liquid-glass border border-white/10 rounded-2xl p-6 sm:p-8 flex items-start gap-6 group hover:border-electric/40 transition-colors">
              <div className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-electric shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="h-5 w-5" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primaryDark mb-1">Electronic Mail</p>
                <a href={`mailto:${BUSINESS.email}`} className="text-xl sm:text-2xl font-light text-white hover:text-electric transition-colors break-all">
                  {BUSINESS.email}
                </a>
              </div>
            </div>

            {/* Location & Hours Wrapper */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* HQ Address */}
              <div className="liquid-glass border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                <MapPin className="h-6 w-6 text-electric" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primaryDark mb-1">Headquarters</p>
                  <p className="text-white font-light text-sm leading-relaxed">
                    {BUSINESS.address}<br />
                    {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="liquid-glass border border-white/10 rounded-2xl p-6 flex flex-col gap-4">
                <Clock className="h-6 w-6 text-electric" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primaryDark mb-1">Operating Hours</p>
                  <p className="text-white font-light text-sm leading-relaxed">
                    Mon–Sat: 7:00 AM – 6:00 PM<br />
                    Sun: Closed
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* ========================================= */}
          {/* RIGHT SIDE: The Lead Capture Form */}
          {/* ========================================= */}
          <div className="order-1 lg:order-2">
            <ContactForm />
          </div>

        </div>
      </section>
    </>
  );
}
