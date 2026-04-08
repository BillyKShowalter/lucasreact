import { Metadata } from "next";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Deck Building | Lucas Construction",
  description: "Composite and wood decks engineered for Indiana seasons with clean lines and lighting options.",
};

export default function DecksPage() {
  return (
    <ServiceTemplate
      title="Deck Building"
      description="Composite and wood decks engineered for Midwest weather, clean lines, and entertaining."
      heroImage="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80"
      highlights={[
        "Hidden fasteners",
        "Lighting & railing options",
        "Engineered footings",
      ]}
      bullets={[
        "Footings engineered for load, frost depth, and soil conditions.",
        "Picture-frame borders, fascia, and hidden fasteners for a clean finish.",
        "Lighting, railings, and stair details built for safety and nighttime curb appeal.",
      ]}
    />
  );
}
