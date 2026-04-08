import { Metadata } from "next";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Roofing & Exteriors | Lucas Construction",
  description:
    "Roof replacements, repairs, gutters, and siding in Terre Haute with clean job sites and fast turnarounds.",
};

export default function RoofingPage() {
  return (
    <ServiceTemplate
      title="Roofing & Exteriors"
      description="Impact-resistant roofs, clean tear-offs, precise flashing, gutters, and siding built to last through Indiana weather."
      heroImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
      highlights={[
        "Priority service",
        "Certified crews",
        "Storm-ready installs",
      ]}
      bullets={[
        "Full roof replacements with synthetic underlayment and ice/water shield in valleys and eaves.",
        "Gutter and downspout systems sized for heavy Midwest rains, plus guards on request.",
        "Siding installs with proper flashing, house wrap, and vented soffits for long-term performance.",
      ]}
    />
  );
}
