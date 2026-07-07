import type { Localized } from "./i18n/config";
import type { IconName } from "./components/Icon";

export type ProjectCategory = "open-source" | "commercial";

export interface ProjectLink {
  /** Not localized — links read the same in both languages. */
  label: string;
  url: string;
}

export interface Project {
  /** Stable slug, used for anchors and React keys. */
  id: string;
  /** Product name — a proper noun, identical in both languages. */
  title: string;
  year: string;
  /** Broad platform label, e.g. "Android", "Backend". */
  platform: Localized;
  /** One-liner shown on the card. */
  summary: Localized;
  /** Paragraphs shown in the detail modal. */
  description: Localized<string[]>;
  /** Optional bullet list of capabilities. */
  features?: Localized<string[]>;
  /** Tech chips — kept in their canonical (English) form. */
  tags: string[];
  category: ProjectCategory;
  /** Cover image, relative to /public. */
  image: string;
  /** Extra screenshots, relative to /public. */
  gallery?: string[];
  links: ProjectLink[];
}

export interface EducationItem {
  id: string;
  title: Localized;
  period?: string;
  summary: Localized;
  image: string;
  link?: ProjectLink;
  /** Optional list of certificates / details for the modal. */
  certificates?: ProjectLink[];
  note?: Localized;
}

export type ContactIcon =
  | "email"
  | "github"
  | "website"
  | "location";

export interface Contact {
  icon: ContactIcon;
  label: Localized;
  /** Displayed value (identifiers repeat across languages; text is translated). */
  value: Localized;
  /** Link target — not localized. */
  href: string;
}

export interface ValueCard {
  id: string;
  icon: IconName;
  title: Localized;
  text: Localized;
}

export interface Profile {
  /** Localized: "Artyom Tarasov" (en) / "Артём Тарасов" (ru). */
  name: Localized;
  role: Localized;
  tagline: Localized;
  skills: Localized<string[]>;
  /** ISO date the commercial career started — years of experience are computed from it. */
  careerStart: string;
  commercialProjects: string;
}
