/** DOMAIN — home page copy catalog shapes. */

export interface HomeAppsSection {
  heading: string;
  intro: string;
  order: readonly string[];
  wide: string;
}

export interface HomeWritingPostRef {
  slug: string;
  topic: string;
  shortLine: string;
}

export interface HomeWritingSection {
  heading: string;
  intro: string;
  all: string;
  posts: readonly HomeWritingPostRef[];
}

export interface HomeClosingSection {
  heading: string;
  note: string;
}

export interface HomeContent {
  eyebrow: string;
  headline: readonly string[];
  lead: string;
  primary: string;
  secondary: string;
  mailSubject: string;
  meta: readonly string[];
  heroApp: string;
  apps: HomeAppsSection;
  writing: HomeWritingSection;
  closing: HomeClosingSection;
}
