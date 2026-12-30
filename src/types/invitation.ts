export type InterestIcon = 'code' | 'conversation' | 'music' | 'beer';

export type DestinationIllustration = 'lunch' | 'drinks';

export interface ImageAsset {
  /** Path relative to /public. Example: "images/destinations/lunch/mesa.svg" */
  src: string;
  alt: string;
}

export interface InterestItem {
  id: string;
  icon: InterestIcon;
  title: string;
  note: string;
}

export interface StopEstablishment {
  name: string;
  location: string;
  provisional: boolean;
  provisionalLabel: string;
  /** Optional Google Maps link for the exact place. */
  mapsUrl?: string;
}

export interface StopMoreInfo {
  label: string;
  content: string;
}

export interface RouteStopConfig {
  id: DestinationIllustration;
  number: number;
  kicker: string;
  time: string;
  activity: string;
  title: string;
  description: string;
  illustration: DestinationIllustration;
  illustrationAlt: string;
  photos: ImageAsset[];
  establishment: StopEstablishment;
  moreInfo?: StopMoreInfo;
  /** Handwritten caption shown next to the map vignette on desktop. */
  mapCaption: string;
}

export interface TicketField {
  id: string;
  label: string;
  value: string;
}

export interface FeatureFlags {
  music: boolean;
  floatingPetals: boolean;
  parallax: boolean;
  scrollProgress: boolean;
  optionalStopInfo: boolean;
}

export interface AnimationConfig {
  daisyBloomDuration: number;
  daisyStagger: number;
  revealDuration: number;
  revealDistance: number;
  routeSpring: {
    stiffness: number;
    damping: number;
    mass: number;
  };
  petals: {
    ambientMobile: number;
    ambientDesktop: number;
    celebration: number;
  };
}

export interface WelcomeContent {
  eyebrow: string;
  title: string;
  emphasis: string;
  subtitle: string;
  cta: string;
  musicNote: string;
  musicPlayingNote: string;
  handwrittenNote: string;
  metaLeft: string;
  metaRight: string;
}

export interface IntroContent {
  label: string;
  title: string;
  emphasis: string;
  paragraphs: string[];
  /** Exact phrase inside the last paragraph to highlight. */
  highlight?: string;
  handwrittenNote: string;
  stampTop: string;
  stampBottom: string;
  stampCenter: string;
  scrollHint: string;
}

export interface AboutContent {
  label: string;
  title: string;
  emphasis: string;
  lead: string;
  body: string;
  interestsTitle: string;
  interests: InterestItem[];
  quote: string;
  quoteEmphasis: string;
  quoteNote: string;
  photoCaption: string;
  photoNote: string;
  scrollHint: string;
}

export interface WhyContent {
  label: string;
  title: string;
  emphasis: string;
  paragraphs: string[];
  /** Exact phrase inside the last paragraph to highlight. */
  highlight?: string;
  handwrittenNote: string;
}

export interface AdventureContent {
  label: string;
  title: string;
  emphasis: string;
  subtitle: string;
  handwrittenNote: string;
  scrollCue: string;
  /** Small label over destination photos while they are placeholders. Leave empty to hide it. */
  photoBadgeLabel: string;
  /** Label of the external link shown on each stop that has a mapsUrl. */
  mapsLinkLabel: string;
  startLabel: string;
  startNote: string;
  endLabel: string;
  endNote: string;
  stops: RouteStopConfig[];
  closingMessage: string;
  closingNote: string;
}

export interface TicketContent {
  label: string;
  title: string;
  emphasis: string;
  handwrittenNote: string;
  brand: string;
  documentTitle: string;
  documentSubtitle: string;
  fields: TicketField[];
  numberLabel: string;
  numberValue: string;
  stubEyebrow: string;
  stubTitle: string;
  stubNote: string;
  stampTop: string;
  stampBottom: string;
  stampCenter: string;
  finePrint: string;
}

export interface FinalContent {
  label: string;
  intro: string;
  question: string;
  emphasis: string;
  secondary: string;
  yesLabel: string;
  noLabel: string;
  note: string;
  signature: string;
}

export interface AcceptedContent {
  eyebrow: string;
  title: string;
  body: string;
  ticketCaption: string;
  whatsappCta: string;
  whatsappHint: string;
  signature: string;
}

export interface DeclinedContent {
  eyebrow: string;
  title: string;
  body: string;
  signature: string;
}

export interface InvitationConfig {
  meta: {
    title: string;
    description: string;
    brand: string;
    edition: string;
  };
  recipient: {
    name: string;
    /** Full name; shown only in the final question. */
    fullName: string;
  };
  creator: {
    name: string;
  };
  profile: {
    photo: ImageAsset;
  };
  whatsapp: {
    /** International format, digits only (e.g. "5215512345678"). Leave empty to let WhatsApp choose the contact. */
    phoneNumber: string;
    message: string;
  };
  audio: {
    /** Path relative to /public. Leave empty to hide the music player. */
    src: string;
    title: string;
    initialVolume: number;
  };
  features: FeatureFlags;
  animations: AnimationConfig;
  welcome: WelcomeContent;
  intro: IntroContent;
  about: AboutContent;
  why: WhyContent;
  adventure: AdventureContent;
  ticket: TicketContent;
  final: FinalContent;
  accepted: AcceptedContent;
  declined: DeclinedContent;
  footer: {
    note: string;
  };
}
