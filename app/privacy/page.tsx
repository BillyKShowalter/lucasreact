import { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { defaultMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: `Privacy Policy | ${BUSINESS.name}`,
  description: `Privacy policy and data collection terms for ${BUSINESS.name}.`,
  openGraph: {
    ...defaultMetadata.openGraph,
    title: `Privacy Policy | ${BUSINESS.name}`,
    description: `Privacy policy and data collection terms for ${BUSINESS.name}.`,
    images: [
      {
        url: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
        width: 1600,
        height: 900,
        alt: `${BUSINESS.name} privacy policy`,
      },
    ],
  },
  twitter: {
    ...defaultMetadata.twitter,
    images: [`${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`],
  },
};

export default function PrivacyPage() {
  return (
    <main className="container max-w-4xl pt-32 pb-24 px-6">
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">
        Privacy Policy
      </h1>
      <div className="prose prose-invert prose-lg text-muted">
        <p>Last Updated: {new Date().toLocaleDateString()}</p>
        <p>
          This website is operated by {BUSINESS.legalName} (doing business as{" "}
          {BUSINESS.name}). For the purposes of this policy, &apos;we,&apos;
          &apos;us,&apos; and &apos;our&apos; refer to {BUSINESS.legalName}.
        </p>

        <h2 className="text-white mt-8 mb-4">1. Information We Collect</h2>
        <p>
          When you request an estimate or contact us through our website, we
          collect personal information including your name, email address, phone
          number, and details regarding your project.
        </p>

        <h2 className="text-white mt-8 mb-4">2. How We Use Your Information</h2>
        <p>
          We use the information you provide solely to provide accurate
          estimates, respond to inquiries, and communicate regarding scheduling
          and services.
        </p>

        <h2 className="text-white mt-8 mb-4">3. Data Processing and Storage</h2>
        <p>
          We do not sell or lease your personal data. Your data is securely
          processed via Web3Forms and stored within our enterprise Google
          Workspace infrastructure.
        </p>

        <h2 className="text-white mt-8 mb-4">4. Contact Us</h2>
        <p>
          If you have questions about how we handle your data, please contact us
          at:{" "}
          <a
            href={`mailto:${BUSINESS.email}`}
            className="text-electric hover:underline"
          >
            {BUSINESS.email}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
