/** DOMAIN — app landing page catalog entities and discriminated unions. */

export type LandingPlatform = 'android' | 'windows' | 'desktop';
export type LandingDesktopChrome = 'windows' | 'mac';
export type LandingHeroBlend = 'multiply';

export interface LandingImageBase {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface LandingPhotoImage extends LandingImageBase {
  kind: 'photo';
}

export interface LandingPhoneImage extends LandingImageBase {
  kind: 'phone';
}

export interface LandingCoverImage extends LandingImageBase {
  kind: 'cover';
}

export interface LandingPanelImage extends LandingImageBase {
  kind: 'panel';
}

export interface LandingDesktopImage extends LandingImageBase {
  kind: 'desktop';
}

/** Discriminated image union — switch on `kind`. */
export type LandingImage =
  | LandingPhotoImage
  | LandingPhoneImage
  | LandingCoverImage
  | LandingPanelImage
  | LandingDesktopImage;

export interface LandingIcon {
  svg: string;
  webp?: string;
  webpSmall?: string;
}

export interface PlayStoreAction {
  kind: 'play-store';
  label: string;
  shortLabel: string;
  href: string;
}

export interface WindowsReleaseAction {
  kind: 'windows-release';
  label: string;
  shortLabel: string;
  testBuildSlug: string;
}

export interface EmailAction {
  kind: 'email';
  label: string;
  shortLabel: string;
  href: string;
}

/** Discriminated action union — switch on `kind`. */
export type LandingAction =
  | PlayStoreAction
  | WindowsReleaseAction
  | EmailAction;

export interface LandingHero {
  eyebrow: string;
  headline: readonly string[];
  lead: string;
  meta: readonly string[];
  image: LandingPhotoImage | LandingDesktopImage;
  desktop?: LandingDesktopChrome;
  blend?: LandingHeroBlend;
}

export interface LandingFeatureCard {
  title: string;
  description: string;
  image:
    | LandingPhoneImage
    | LandingDesktopImage
    | LandingPanelImage
    | LandingCoverImage;
  inDevelopment?: boolean;
  fullScreen?: boolean;
}

export interface LandingFeaturesSection {
  heading: readonly string[];
  intro: string;
  cards: readonly LandingFeatureCard[];
}

export interface LandingExtraFeaturesSection {
  type: 'features';
  heading: readonly string[];
  intro?: string;
  items: readonly LandingFeatureCard[];
}

export interface LandingGalleryItem {
  title: string;
  description?: string;
  image: LandingPhoneImage;
  inDevelopment?: boolean;
}

export interface LandingGallerySection {
  type: 'gallery';
  size?: 'small';
  heading: readonly string[];
  intro?: string;
  items: readonly LandingGalleryItem[];
}

export interface LandingListItem {
  title: string;
  description: string;
  inDevelopment?: boolean;
}

export interface LandingListSection {
  type: 'list';
  heading: readonly string[];
  intro?: string;
  items: readonly LandingListItem[];
}

/** Discriminated extra-section union — switch on `type`. */
export type LandingExtraSection =
  | LandingExtraFeaturesSection
  | LandingGallerySection
  | LandingListSection;

export interface LandingStepItem {
  title: string;
  description: string;
}

export interface LandingStepsSection {
  heading: readonly string[];
  intro: string;
  items: readonly LandingStepItem[];
}

export interface LandingTourTab {
  label: string;
  caption: string;
  image: LandingPhoneImage | LandingDesktopImage | LandingPanelImage;
}

export interface LandingTourSection {
  heading: readonly string[];
  intro: string;
  tabs: readonly LandingTourTab[];
}

export interface LandingTrustSection {
  heading: string;
  body: string;
  badges: readonly string[];
}

export interface LandingClosingSection {
  heading: string;
  note: string;
}

export interface LandingLegalLinks {
  privacy: string;
  terms: string;
}

export interface AppLanding {
  slug: string;
  name: string;
  line: string;
  cardStatus: string;
  icon: LandingIcon;
  accent: string;
  wall: string;
  platform: LandingPlatform;
  action: LandingAction;
  hero: LandingHero;
  homeCardImage?: LandingPhotoImage;
  features: LandingFeaturesSection;
  extra: readonly LandingExtraSection[];
  steps?: LandingStepsSection;
  tour: LandingTourSection;
  trust: LandingTrustSection;
  closing: LandingClosingSection;
  legal: LandingLegalLinks | null;
}

export interface ResolvedWindowsRelease {
  url: string;
  version: string;
  size: string;
  date: string;
}
