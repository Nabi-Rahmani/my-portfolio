/** DOMAIN — data contracts for the `/about` editorial page. */

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutPrinciple {
  title: string;
  description: string;
}

export interface AboutCapabilityGroup {
  label: string;
  items: readonly string[];
}

export interface AboutContent {
  headline: readonly string[];
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  mailSubject: string;
  meta: readonly string[];
  portraitAlt: string;
  story: {
    kicker: string;
    heading: string;
    paragraphs: readonly string[];
  };
  facts: readonly AboutFact[];
  principles: {
    heading: string;
    intro: string;
    items: readonly AboutPrinciple[];
  };
  capabilities: {
    heading: string;
    intro: string;
    groups: readonly AboutCapabilityGroup[];
  };
  closing: {
    heading: readonly string[];
    note: string;
  };
}
