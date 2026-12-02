import type { BundledLanguage } from "shiki";

export type CodeToken = {
  kind?: "keyword" | "string" | "comment";
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  navTitle: string;
  year: number;
  org: string;
  period: string;
  role: string;
  summary: string;
  stats?: { value: string; label: string }[];
  sections?: {
    heading: string;
    body: string;
    code?: { label: string; lang: BundledLanguage; source: string };
  }[];
  tags?: string[];
};
