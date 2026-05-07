import { InnerPageHero } from "@/components/InnerPageHero";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pb-40">
        <InnerPageHero
          title="Direct & Honest Estimates."
          description="Ready to start your project without the typical contractor run-around? Tell us what you're looking for, and we'll be in touch within 24 hours to schedule a walk-through."
          image="/images/remodel-mid-terre-haute-1024.webp"
        />

        <section className="py-24 px-6 relative z-10">
          <div className="container max-w-4xl mx-auto">
            <div className="bg-surface border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl">
              <h2 className="text-3xl font-light text-white mb-2">
                Request a Site Visit
              </h2>
              <p className="text-white/80 mb-8">
                No sales pitches. Just an honest look at your project and a
                transparent bid you can rely on.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
