import { Metadata } from "next";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Remodels & Additions | Lucas Construction",
  description: "Seamless additions, kitchens, and baths with tight timelines and daily progress updates.",
};

export default function AdditionsPage() {
  return (
    <ServiceTemplate
      title="Remodels & Additions"
      description="Kitchen, bath, and whole-home remodels with structural integrity, clean finishes, and tidy job sites."
      heroImage="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80"
      highlights={[
        "Design-build support",
        "Daily updates",
        "Dust control & protection",
      ]}
      bullets={[
        "Structural framing tied into existing roofs and foundations for seamless transitions.",
        "Cabinetry, tile, and trim installed with laser layouts and premium finishes.",
        "Dust barriers, floor protection, and end-of-day cleanups to keep your home livable.",
      ]}
    />
  );
}
