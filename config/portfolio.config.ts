import type { PortfolioConfig } from "./types";

export const portfolioConfig: PortfolioConfig = {
  identity: {
    fullName: "Nadeesha Perera",
    studioName: "Perera Atelier",
    discipline: "Product & Brand Designer",
    manifesto: {
      lead: "Interfaces that",
      accent: "explain themselves,",
      tail: "identities that hold up in print.",
    },
    positioning:
      "I design fintech and commerce products and the brand systems around them, from first interview to shipped build.",
    city: "Colombo",
    timezone: "Asia/Colombo",
    availability: { open: true, label: "Booking projects from next month" },
    portrait: "/images/avatar.jpg",
    email: "hello@example.com",
    bookingUrl: "",
    cvMode: "web",
    cvFile: "",
  },
  social: {
    dribbble: "https://dribbble.com/",
    behance: "https://www.behance.net/",
    figma: "https://www.figma.com/community",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    x: "",
    instagram: "https://www.instagram.com/",
  },
  sections: {
    enableJournal: true,
    enableBrandArchive: true,
    enablePlayground: true,
    enableProcess: true,
    enableResumePrint: true,
  },
  experience: [
    {
      period: "2023 — Now",
      role: "Independent Product & Brand Designer",
      studio: "Perera Atelier",
      scope: "Product redesigns, design systems and identities for fintech, retail and food teams.",
      highlights: [
        "Led the payout dashboard redesign from interviews to handoff",
        "Shipped a shared token library consumed by four applications",
      ],
    },
    {
      period: "2020 — 2023",
      role: "Senior Product Designer",
      studio: "Northwind Commerce",
      scope: "Owned checkout, account and merchant tooling across web and mobile.",
      highlights: [
        "Cut checkout from five screens to three",
        "Set up the accessibility review used in every release",
      ],
    },
    {
      period: "2017 — 2020",
      role: "Visual Designer",
      studio: "Studio Kalaya",
      scope: "Identity, packaging and editorial work for independent brands.",
      highlights: ["Built bilingual Sinhala and Latin type systems", "Art directed print production"],
    },
  ],
  education: [
    { period: "2013 — 2017", title: "BDes, Visual Communication", place: "University of Moratuwa" },
  ],
  clients: [
    { name: "Ledgerline", sector: "Fintech" },
    { name: "Harbor Goods", sector: "Commerce" },
    { name: "Fieldnote", sector: "SaaS" },
    { name: "Monsoon Tea Co.", sector: "Food & Drink" },
    { name: "Kalaya Press", sector: "Publishing" },
    { name: "Tidewater Clinic", sector: "Health" },
  ],
  about: [
    "I started in print, where a misaligned rule is permanent. That habit of checking the last millimetre came with me into product design.",
    "Today I work with small teams that need one person to hold research, interface and identity together. I prototype early, write the edge cases down and stay through implementation.",
  ],
  principles: [
    {
      title: "Hierarchy before decoration",
      body: "If a screen only reads correctly with colour, the structure is not finished.",
    },
    {
      title: "Name the trade-off",
      body: "Every decision costs something. I write down what we gave up and why.",
    },
    {
      title: "Accessible is the baseline",
      body: "Contrast, focus order and target size are checked while designing, not after.",
    },
    {
      title: "Design the handoff",
      body: "Tokens, states and copy ship with the file so engineers never have to guess.",
    },
  ],
  capabilities: [
    {
      group: "Product & UX Strategy",
      items: [
        { label: "Research interviews", emblem: "cursor" },
        { label: "Journey mapping", emblem: "flow" },
        { label: "Information architecture", emblem: "layers" },
        { label: "Usability testing", emblem: "calipers" },
      ],
    },
    {
      group: "Interface & Design Systems",
      items: [
        { label: "Figma libraries", emblem: "nodes" },
        { label: "Design tokens", emblem: "tokens" },
        { label: "Responsive grids", emblem: "calipers" },
        { label: "Component states", emblem: "layers" },
      ],
    },
    {
      group: "Brand & Typography",
      items: [
        { label: "Identity systems", emblem: "bezier" },
        { label: "Bilingual type", emblem: "type" },
        { label: "Packaging", emblem: "layers" },
        { label: "Icon drawing", emblem: "bezier" },
      ],
    },
    {
      group: "Prototyping & Handoff",
      items: [
        { label: "Motion prototypes", emblem: "flow" },
        { label: "HTML & CSS", emblem: "nodes" },
        { label: "Accessibility specs", emblem: "cursor" },
        { label: "Release QA", emblem: "calipers" },
      ],
    },
  ],
  process: [
    {
      step: "01",
      title: "Discover",
      summary: "Interviews, analytics and support tickets become a shared problem statement.",
      deliverables: ["Research digest", "Journey map", "Success measures"],
      duration: "1–2 weeks",
    },
    {
      step: "02",
      title: "Structure",
      summary: "Flows and content models are settled in grey before any visual polish.",
      deliverables: ["Task flows", "Annotated wireframes", "Content inventory"],
      duration: "1–2 weeks",
    },
    {
      step: "03",
      title: "Craft",
      summary: "Visual language, components and prototypes are tested with real content.",
      deliverables: ["Hi-fi screens", "Token library", "Clickable prototype"],
      duration: "2–4 weeks",
    },
    {
      step: "04",
      title: "Ship",
      summary: "I pair with engineering, review builds and measure against the baseline.",
      deliverables: ["Handoff specs", "QA notes", "Post-launch review"],
      duration: "Ongoing",
    },
  ],
  uses: [
    {
      group: "Hardware",
      items: [
        { name: "MacBook Pro 14", note: "Primary design machine" },
        { name: "27-inch 5K display", note: "Calibrated monthly to D65, 120 nits, gamma 2.2" },
        { name: "Colorimeter", note: "Display profiling before print proofs" },
        { name: "Budget Android phone", note: "Every mobile flow is checked on it" },
      ],
    },
    {
      group: "Software",
      items: [
        { name: "Figma", note: "Interface, libraries and prototypes" },
        { name: "Illustrator", note: "Marks, packaging dielines" },
        { name: "Glyphs", note: "Lettering adjustments" },
        { name: "VS Code", note: "Token exports and front-end prototypes" },
      ],
    },
    {
      group: "Plugins",
      items: [
        { name: "Stark", note: "Contrast and vision simulation" },
        { name: "Tokens Studio", note: "Token sync to repositories" },
      ],
    },
    {
      group: "Type Library",
      items: [
        { name: "Instrument Serif", note: "Editorial display" },
        { name: "Plus Jakarta Sans", note: "Interface and prose" },
        { name: "JetBrains Mono", note: "Specs and data" },
        { name: "Noto Sans Sinhala", note: "Sinhala script fallback" },
      ],
    },
  ],
  shippedProjects: [
    {
      url: "https://example.com",
      slug: "tidewater-booking",
      customTitle: "Tidewater Clinic Booking",
      customSummary: "A three-step appointment flow that reads clearly on small screens.",
      client: "Tidewater Clinic",
      year: "2024",
      role: "Product Designer",
      impactMetric: "Three steps, no account required",
      categories: ["Product UX"],
      featured: false,
      typographyPairing: { heading: "Instrument Serif", body: "Plus Jakarta Sans", headingStack: "serif" },
      palette: [
        { name: "Tide", hex: "#0F4C5C", on: "#FFFFFF" },
        { name: "Sand", hex: "#EFE6D8", on: "#141413" },
      ],
    },
  ],
  brandArchive: [
    {
      title: "Monsoon Tea Packaging",
      kind: "Packaging",
      year: "2024",
      client: "Monsoon Tea Co.",
      image: "/images/brand-photo-packaging.jpg",
      width: 1024,
      height: 1024,
      note: "Arch motif and a single amber band carry the range across boxes and tins.",
      swatches: [
        { name: "Char", hex: "#22211F", on: "#FFFFFF", pantone: "Black 7 C" },
        { name: "Amber", hex: "#E9B11A", on: "#141413", pantone: "7408 C" },
        { name: "Cream", hex: "#EDE6D6", on: "#141413", pantone: "9183 C" },
      ],
    },
    {
      title: "Monsoon Identity Plate",
      kind: "Identity",
      year: "2024",
      client: "Monsoon Tea Co.",
      image: "/images/brand-system-1.jpg",
      width: 1200,
      height: 900,
      note: "Primary mark, construction grid and colour ratios on one sheet.",
      swatches: [
        { name: "Monsoon Green", hex: "#1F4D3A", on: "#FFFFFF", pantone: "3435 C" },
        { name: "Saffron", hex: "#E8A317", on: "#141413", pantone: "7549 C" },
        { name: "Paper", hex: "#F1EBDD", on: "#141413", pantone: "9043 C" },
      ],
    },
    {
      title: "Fieldnote Type Specimen",
      kind: "Typography",
      year: "2023",
      client: "Fieldnote",
      image: "/images/brand-system-2.jpg",
      width: 1280,
      height: 720,
      note: "A serif and grotesk pairing with a documented modular scale.",
      swatches: [
        { name: "Ink", hex: "#141413", on: "#FFFFFF", pantone: "Black 6 C" },
        { name: "Cobalt", hex: "#1D4ED8", on: "#FFFFFF", pantone: "2728 C" },
      ],
    },
    {
      title: "Kalaya Season Poster",
      kind: "Poster",
      year: "2023",
      client: "Kalaya Press",
      image: "/images/brand-poster.jpg",
      width: 960,
      height: 1200,
      note: "Bilingual lettering on a six-column poster grid.",
      swatches: [
        { name: "Vermilion", hex: "#C2410C", on: "#FFFFFF", pantone: "1665 C" },
        { name: "Bone", hex: "#F3EEE3", on: "#141413", pantone: "9224 C" },
      ],
    },
    {
      title: "Harbor Goods Wayfinding Icons",
      kind: "Icon System",
      year: "2022",
      client: "Harbor Goods",
      image: "/images/brand-icons.jpg",
      width: 1200,
      height: 900,
      note: "Sixteen glyphs drawn on a 24-unit grid with a consistent 2-unit stroke.",
      swatches: [
        { name: "Harbor Navy", hex: "#13293D", on: "#FFFFFF", pantone: "534 C" },
        { name: "Foam", hex: "#E7EEF0", on: "#13293D", pantone: "649 C" },
      ],
    },
    {
      title: "Ledgerline Wordmark",
      kind: "Logo",
      year: "2024",
      client: "Ledgerline",
      image: "/images/brand-wordmark.jpg",
      width: 1280,
      height: 800,
      note: "Ruled ledger lines form the descender of the mark.",
      swatches: [
        { name: "Vault", hex: "#0B3B2E", on: "#FFFFFF", pantone: "3302 C" },
        { name: "Mint", hex: "#BFE8D4", on: "#0B3B2E", pantone: "566 C" },
      ],
    },
  ],
  testimonials: [
    {
      quote:
        "She documented the edge cases we had been arguing about for months, then designed each one.",
      name: "Sample Client",
      title: "Head of Product, Ledgerline",
    },
  ],
  inquiry: {
    provider: "mailto",
    web3formsKey: "",
    formspreeId: "",
    whatsappNumber: "",
    scopes: ["Product Redesign", "0-to-1 MVP UI", "Brand Identity", "Design System Audit"],
    timelines: ["2–4 weeks", "1–3 months", "3+ months"],
    budgets: ["Under $5k", "$5k–$15k", "$15k–$40k", "$40k+"],
  },
};
