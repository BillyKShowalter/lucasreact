import { Metadata } from "next";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { defaultMetadata } from "@/lib/seo";
import { SERVICES, type ServiceEntry } from "@/lib/constants";
import { getServiceFrontmatter, type ServiceFrontmatter } from "@/lib/contentServices";

const baseService = SERVICES.find((s) => s.slug === "new-construction")!;
const front = getServiceFrontmatter("new-construction");
type ServicePageData = ServiceEntry & ServiceFrontmatter;
const service: ServicePageData = front ? ({ ...baseService, ...front }) : baseService;

export const metadata: Metadata = {
  ...defaultMetadata,
  title: `${service.title} | Lucas Construction`,
  description: service.description,
};

export default function NewConstructionPage() {
  return <ServiceTemplate service={service} />;
}
