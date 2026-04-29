import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: `Privacy Policy | ${BUSINESS.name}`,
  description: `Privacy policy and data collection terms for ${BUSINESS.name}.`,
};

export default function PrivacyPage() {
  return (
    <main className="container max-w-4xl pt-32 pb-24 px-6">
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">Privacy Policy</h1>
      <div className="prose prose-invert prose-lg text-muted">
        <p>Last Updated: {new Date().toLocaleDateString()}</p>

        <h2 className="text-white mt-8 mb-4">1. Information We Collect</h2>
        <p>When you request an estimate or contact us through our website, we collect personal information including your name, email address, phone number, and details regarding your project.</p>

        <h2 className="text-white mt-8 mb-4">2. How We Use Your Information</h2>
        <p>We use the information you provide solely to provide accurate estimates, respond to inquiries, and communicate regarding scheduling and services.</p>

        <h2 className="text-white mt-8 mb-4">3. Data Processing and Storage</h2>
        <p>We do not sell or lease your personal data. Your data is securely processed via Web3Forms and stored within our enterprise Google Workspace infrastructure.</p>

        <h2 className="text-white mt-8 mb-4">4. Contact Us</h2>
        <p>If you have questions about how we handle your data, please contact us at: <a href={`mailto:${BUSINESS.email}`} className="text-electric hover:underline">{BUSINESS.email}</a>.</p>
      </div>
    </main>
  );
}
