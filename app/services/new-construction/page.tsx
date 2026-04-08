import { Metadata } from "next";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "New Construction | Lucas Construction",
  description: "Turnkey home builds with transparent milestones, clean sites, and schedule certainty.",
};

export default function NewConstructionPage() {
  return (
    <ServiceTemplate
      title="New Construction"
      description="From foundations to finishes, we manage every milestone with transparent scheduling and clean sites."
      heroImage="https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=1600&q=80"
      highlights={[
        "Detailed schedules",
        "Pro-grade subs",
        "Quality control checkpoints",
      ]}
      bullets={[
        "Pre-construction planning, permits, and inspections coordinated for on-time starts.",
        "Structural framing, mechanicals, insulation, and air sealing built for longevity and comfort.",
        "Finish packages tailored to your style with regular walkthroughs before each milestone sign-off.",
      ]}
    />
  );
}
