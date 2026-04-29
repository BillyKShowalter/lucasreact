import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: `Terms of Service | ${BUSINESS.name}`,
  description: `Terms of service and legal disclaimers for ${BUSINESS.name}.`,
};

export default function TermsPage() {
  return (
    <main className="container max-w-4xl pt-32 pb-24 px-6">
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">Terms of Service</h1>
      <div className="prose prose-invert prose-lg text-muted">
        <p>Last Updated: {new Date().toLocaleDateString()}</p>

        <h2 className="text-white mt-8 mb-4">1. Acceptance of Terms</h2>
        <p>By accessing and using {BUSINESS.siteUrl}, you agree to comply with these Terms of Service. This website is owned and operated by PL Marketing Consulting LLC, doing business as {BUSINESS.name}.</p>

        <h2 className="text-white mt-8 mb-4">2. Estimates and Proposals</h2>
        <p>Any information submitted through our contact forms is considered a request for an estimate. Submitting a form does not create a binding contract. All formal agreements will be provided in writing.</p>

        <h2 className="text-white mt-8 mb-4">3. Intellectual Property</h2>
        <p>All images, text, and digital content on this website are the property of PL Marketing Consulting LLC and are protected by copyright laws.</p>

        <h2 className="text-white mt-8 mb-4">4. Governing Law</h2>
        <p>These terms are governed by the laws of the State of Indiana. Any legal disputes shall be resolved in Vigo County, Indiana.</p>
      </div>
    </main>
  );
}
