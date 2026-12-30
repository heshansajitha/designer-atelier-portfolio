export type ColorMode = "light" | "dark";

export type SocialKey = "dribbble" | "behance" | "figma" | "github" | "linkedin" | "x" | "instagram";

export type EmblemName =
  | "nodes"
  | "bezier"
  | "calipers"
  | "tokens"
  | "flow"
  | "type"
  | "cursor"
  | "layers";

export type Swatch = { name: string; hex: string; on: string; pantone?: string };

export type TypographyPairing = {
  heading: string;
  body: string;
  headingStack?: "serif" | "sans" | "mono";
  bodyStack?: "serif" | "sans" | "mono";
};

export type ShippedProject = {
  url: string;
  slug?: string;
  customTitle?: string;
  customSummary?: string;
  client?: string;
  year?: string;
  role?: string;
  impactMetric?: string;
  palette?: Swatch[];
  typographyPairing?: TypographyPairing;
  categories?: WorkCategory[];
  featured?: boolean;
};

export type WorkCategory = "Product UX" | "Brand Identity" | "Design Systems" | "Redesigns";

export type BrandSpecimen = {
  title: string;
  kind: "Logo" | "Identity" | "Poster" | "Packaging" | "Icon System" | "Typography";
  year: string;
  client: string;
  image: string;
  width: number;
  height: number;
  note: string;
  swatches: Swatch[];
};

export type PortfolioConfig = {
  identity: {
    fullName: string;
    studioName: string;
    discipline: string;
    manifesto: { lead: string; accent: string; tail: string };
    positioning: string;
    city: string;
    timezone: string;
    availability: { open: boolean; label: string };
    portrait: string;
    email: string;
    bookingUrl: string;
    cvMode: "web" | "file";
    cvFile: string;
  };
  social: Record<SocialKey, string>;
  sections: {
    enableJournal: boolean;
    enableBrandArchive: boolean;
    enablePlayground: boolean;
    enableProcess: boolean;
    enableResumePrint: boolean;
  };
  experience: { period: string; role: string; studio: string; scope: string; highlights: string[] }[];
  education: { period: string; title: string; place: string }[];
  clients: { name: string; sector: string }[];
  about: string[];
  principles: { title: string; body: string }[];
  capabilities: { group: string; items: { label: string; emblem: EmblemName }[] }[];
  process: { step: string; title: string; summary: string; deliverables: string[]; duration: string }[];
  uses: { group: string; items: { name: string; note: string }[] }[];
  shippedProjects: ShippedProject[];
  brandArchive: BrandSpecimen[];
  testimonials: { quote: string; name: string; title: string }[];
  inquiry: {
    provider: "mailto" | "web3forms" | "formspree";
    web3formsKey: string;
    formspreeId: string;
    whatsappNumber: string;
    scopes: string[];
    timelines: string[];
    budgets: string[];
  };
};

export type Palette = {
  canvas: string;
  mat: string;
  raised: string;
  ink: string;
  soft: string;
  muted: string;
  line: string;
  link: string;
  signal: string;
  signalInk: string;
};

export type ThemeConfig = {
  activePreset: string;
  presets: Record<string, { label: string; light: Palette; dark: Palette }>;
  defaultMode: ColorMode;
  allowModeSwitch: boolean;
  geometry: { radius: string; pillRadius: string; hairline: string };
};

export type SeoConfig = {
  siteUrl: string;
  siteName: string;
  titleTemplate: string;
  defaultTitle: string;
  description: string;
  locale: string;
  xHandle: string;
  ogImage: string;
  keywords: string[];
  knowsAbout: string[];
  llmsNote: string;
};
