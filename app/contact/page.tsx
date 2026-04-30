import { InnerPageHero } from "@/components/InnerPageHero";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="pb-40">
        <InnerPageHero
          title="Let's build something."
          description="Whether you need a full remodel, a new deck, or an emergency roof repair, our crew is ready. Reach out below for a free, transparent estimate."
          image="/images/remodel-mid-terre-haute-1024.webp"
        />

        <section className="py-24 px-6 relative z-10">
          <div className="container max-w-4xl mx-auto">
            <div className="bg-surface border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl">
              <h2 className="text-3xl font-light text-white mb-2">
                Secure Your Commission
              </h2>
              <p className="text-white/80 mb-8">
                Enter your details below to skip the wait line. We respond
                within 24 hours.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
