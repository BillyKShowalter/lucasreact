import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ServiceEntry } from "./constants";

const SERVICES_DIR = path.join(process.cwd(), "content", "services");

export type ServiceFrontmatter = Partial<ServiceEntry> & {
  fullIntro?: string;
  whatWeDo?: string[];
  process?: string[];
  materials?: string[];
  typicalTimeline?: string;
  maintenance?: string[];
  localConsiderations?: string[];
  pricingNotes?: string[];
  relatedServices?: string[];
  faqs?: {
    question: string;
    answer: string;
  }[];
};

export function getServiceFrontmatter(slug: string): ServiceFrontmatter | null {
  const fullPath = path.join(SERVICES_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const file = fs.readFileSync(fullPath, "utf8");
  const { data } = matter(file);
  return data as ServiceFrontmatter;
}

export function getAllServiceFrontmatter(): ServiceFrontmatter[] {
  if (!fs.existsSync(SERVICES_DIR)) return [];
  const files = fs.readdirSync(SERVICES_DIR).filter((f) => f.endsWith(".md"));
  return files.map((f) => {
    const file = fs.readFileSync(path.join(SERVICES_DIR, f), "utf8");
    const { data } = matter(file);
    return { ...(data as ServiceFrontmatter) };
  });
}
