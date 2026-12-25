/**
 * =============================================================================
 * KIJARA — Editable Site Content Configuration
 * -----------------------------------------------------------------------------
 * Single source of truth for KIJARA copy, categories, workshop highlights,
 * divisions, contact details, and social media links.
 * =============================================================================
 */

export type DivisionSlug = "technology" | "tech-services" | "experiences";

export interface PlannedOffering {
  title: string;
  description: string;
  status: "Coming Soon" | "In Planning";
}

export interface DivisionContent {
  slug: DivisionSlug;
  code: string;
  name: string;
  shortName: string;
  href: string;
  category: string;
  pillar: string;
  statusLabel: string;
  instagramHandle: string;
  instagramUrl: string;
  tagline: string;
  summary: string;
  description: string;
  visionNote: string;
  heroImage: string;
  focusAreas: PlannedOffering[];
  collaborationPrompts: string[];
}

export const SITE_CONTENT = {
  brandName: "KIJARA",
  officialTitle: "KIJARA — THE OFFICIAL ECOSYSTEM",
  tagline: "LEARN • BUILD • TRAVEL • GROW",
  finalStatement: "ONE IDENTITY. THREE DIVISIONS. A VISION TO GROW.",
  heroEyebrow: "WELCOME TO KIJARA",
  heroSupportText:
    "Empowering you with knowledge, skills and opportunities to learn, build and explore a better future.",

  about: {
    eyebrow: "ABOUT KIJARA",
    headingLine1: "YOUR ECOSYSTEM FOR",
    headingLine2: "LEARNING & GROWTH",
    description:
      "KIJARA is an evolving ecosystem connecting technology, digital services and meaningful experiences. We bring together opportunities to learn, develop ideas, explore possibilities and grow.",
    features: [
      {
        title: "LEARNING",
        description: "Knowledge and skill development.",
        icon: "book" as const,
      },
      {
        title: "INNOVATION",
        description: "Ideas and digital possibilities.",
        icon: "lightbulb" as const,
      },
      {
        title: "CREATIVITY",
        description: "Build and explore new ideas.",
        icon: "sparkles" as const,
      },
      {
        title: "EXPLORATION",
        description: "Discover new opportunities.",
        icon: "compass" as const,
      },
    ],
  },

  goldenCta: {
    heading: "LET'S GROW TOGETHER",
    description:
      "Discover the KIJARA ecosystem and follow our journey as we develop new opportunities across technology, digital services and experiences.",
    buttonLabel: "GET IN TOUCH",
  },

  categories: [
    {
      code: "01",
      title: "TECHNOLOGY",
      description: "Innovate & Learn",
      division: "KIJARA Technology",
      href: "/technology",
      icon: "cpu" as const,
    },
    {
      code: "02",
      title: "PRODUCTS & SERVICES",
      description: "Solutions for You",
      division: "KIJARA Tech Services",
      href: "/tech-services",
      icon: "package" as const,
    },
    {
      code: "03",
      title: "DIGITAL MARKETING",
      description: "Grow Your Brand",
      division: "KIJARA Tech Services",
      href: "/tech-services#marketing",
      icon: "trending" as const,
    },
    {
      code: "04",
      title: "TRAVELS",
      description: "Explore the World",
      division: "KIJARA Experiences",
      href: "/experiences",
      icon: "plane" as const,
    },
  ],

  firstWorkshop: {
    eyebrow: "KIJARA TECHNOLOGY PRESENTS",
    heading: "OUR FIRST WORKSHOP",
    title: "AI FUNDAMENTALS",
    subtitle: "DISCOVER THE POWER OF ARTIFICIAL INTELLIGENCE",
    posterImage: "/images/ai-fundamentals-poster.jpg", // Drop the exact uploaded poster here when provided
    highlights: [
      "90-minute workshop",
      "Beginner-friendly",
      "Introduction to Artificial Intelligence",
      "Types and applications of AI",
      "Popular AI tools",
      "Introduction to prompting",
      "Creating your first AI-powered portfolio",
      "Hands-on portfolio activity",
      "Certificate of participation",
    ],
    comingNext: {
      eyebrow: "COMING NEXT",
      title: "PROMPT ENGINEERING — GO BEYOND BASICS!",
      label: "Future Learning Opportunity",
      description:
        "A follow-up workshop planned to dive deeper into structured prompting, workflows, and practical AI problem-solving. Details will be announced once ready.",
    },
  },

  roadmap: [
    {
      phase: "Phase 01",
      status: "Active Now",
      title: "Brand & Ecosystem Foundation",
      description:
        "Establishing the central KIJARA identity, official divisions, social channels, and early community conversations.",
    },
    {
      phase: "Phase 02",
      status: "Coming Soon",
      title: "Inaugural Workshop & Offerings",
      description:
        "Introducing our first beginner-friendly workshop, AI Fundamentals, along with initial agency and experience pilots.",
    },
    {
      phase: "Phase 03",
      status: "Future Direction",
      title: "Expanded Ecosystem",
      description:
        "Growing thoughtfully across education, digital services, products, and curated travel experiences over the long term.",
    },
  ],

  contact: {
    heading: "LET'S CONNECT.",
    description: "Have a question, an idea or an enquiry? Connect with KIJARA.",
    email: "kijara.official@gmail.com",
    emailHref: "mailto:kijara.official@gmail.com",
    phone: "+91 93441 56611",
    phoneHref: "tel:+919344156611",
    whatsappUrl: "https://wa.me/919344156611",
    location: "India (Studio location to be announced)",
  },

  searchIndex: [
    { title: "Home", description: "KIJARA — The Official Ecosystem", href: "/", category: "Page" },
    { title: "About KIJARA", description: "Ecosystem vision, learning & growth", href: "/about", category: "Page" },
    { title: "Our Ecosystem", description: "Three divisions & phased roadmap", href: "/ecosystem", category: "Page" },
    { title: "KIJARA Technology", description: "Education, workshops & @kijara.technology", href: "/technology", category: "Division 01" },
    { title: "AI Fundamentals Workshop", description: "Our first beginner-friendly 90-minute AI workshop", href: "/#workshop", category: "Workshop" },
    { title: "Prompt Engineering (Coming Next)", description: "Future learning opportunity — go beyond basics", href: "/technology#prompt-engineering", category: "Upcoming" },
    { title: "KIJARA Tech Services", description: "Products, agency & digital marketing (@kijara.techservices)", href: "/tech-services", category: "Division 02" },
    { title: "KIJARA Experiences", description: "Events & curated trips (@kijara.experiences)", href: "/experiences", category: "Division 03" },
    { title: "Blog & Insights", description: "Articles and ecosystem stories — Coming Soon", href: "/blog", category: "Resources" },
    { title: "Contact Us", description: "kijara.official@gmail.com · +91 93441 56611", href: "/contact", category: "Contact" },
  ],
};

export const DIVISIONS: DivisionContent[] = [
  {
    slug: "technology",
    code: "01",
    name: "KIJARA Technology",
    shortName: "Technology",
    href: "/technology",
    category: "Education & Workshops",
    pillar: "LEARN",
    statusLabel: "First Workshop Soon",
    instagramHandle: "@kijara.technology",
    instagramUrl: "https://www.instagram.com/kijara.technology/",
    tagline: "Technology learning, educational initiatives and practical workshops.",
    summary:
      "Technology learning, educational initiatives and practical workshops.",
    description:
      "KIJARA Technology is focused on practical education and modern workshops that help beginners and builders understand AI, digital tools, and foundational technology skills.",
    visionNote:
      "Schedules, venues, fees, and registration links will be shared officially once confirmed. Follow @kijara.technology for updates.",
    heroImage: "/images/technology.svg",
    focusAreas: [
      {
        title: "AI Fundamentals Workshop",
        description:
          "Our first 90-minute beginner-friendly workshop introducing AI concepts, tools, prompting, and a hands-on portfolio activity.",
        status: "Coming Soon",
      },
      {
        title: "Prompt Engineering — Go Beyond Basics!",
        description:
          "Our planned follow-up learning session exploring structured prompting and deeper practical AI workflows.",
        status: "Coming Soon",
      },
      {
        title: "Technology Skill Programs",
        description:
          "Future short-format educational initiatives focused on accessible, real-world digital literacy and building.",
        status: "In Planning",
      },
      {
        title: "Learning Resources & Guides",
        description:
          "Curated beginner-friendly notes, references, and starter activities to support ongoing learning.",
        status: "In Planning",
      },
    ],
    collaborationPrompts: [
      "Educators & speakers exploring future workshop collaborations",
      "Colleges & student communities interested in hosting sessions",
      "Learners seeking updates when AI Fundamentals opens",
    ],
  },
  {
    slug: "tech-services",
    code: "02",
    name: "KIJARA Tech Services",
    shortName: "Tech Services",
    href: "/tech-services",
    category: "Products, Agency & Digital Marketing",
    pillar: "BUILD",
    statusLabel: "Coming Soon",
    instagramHandle: "@kijara.techservices",
    instagramUrl: "https://www.instagram.com/kijara.techservices/",
    tagline: "Technology products, digital agency direction and digital marketing solutions.",
    summary:
      "Technology products, digital agency direction and digital marketing solutions.",
    description:
      "KIJARA Tech Services shapes our builder and agency arm—combining modern website & software direction, visual branding, digital marketing strategy, and original digital products.",
    visionNote:
      "Formal service packages and products are currently in development. Reach out anytime for early discussions or collaborations.",
    heroImage: "/images/tech-services.jpg",
    focusAreas: [
      {
        title: "Web & Software Solutions",
        description:
          "Responsive websites and practical digital applications crafted for clarity, speed, and longevity.",
        status: "Coming Soon",
      },
      {
        title: "Products & Digital Toolkits",
        description:
          "Original templates, frameworks, and useful digital products planned for creators, students, and founders.",
        status: "In Planning",
      },
      {
        title: "Digital Marketing & Brand Growth",
        description:
          "Thoughtful social media positioning, content planning, and brand communication tailored to modern audiences.",
        status: "In Planning",
      },
      {
        title: "Branding & Creative Direction",
        description:
          "Cohesive visual identities, typography systems, and digital presentations built for trust.",
        status: "Coming Soon",
      },
    ],
    collaborationPrompts: [
      "Businesses exploring upcoming web, design, or digital marketing conversations",
      "Developers, designers & marketers open to collaborating",
      "Founders interested in early digital product ideas",
    ],
  },
  {
    slug: "experiences",
    code: "03",
    name: "KIJARA Experiences",
    shortName: "Experiences",
    href: "/experiences",
    category: "Events & Curated Trips",
    pillar: "TRAVEL & GROW",
    statusLabel: "Coming Soon",
    instagramHandle: "@kijara.experiences",
    instagramUrl: "https://www.instagram.com/kijara.experiences/",
    tagline: "Events, travel and curated experiences.",
    summary: "Events, travel and curated experiences.",
    description:
      "KIJARA Experiences brings people together beyond screens through intentional community events, themed gatherings, and future curated travel experiences.",
    visionNote:
      "No trips or events are currently open for booking. Destinations and dates will be announced only once confirmed.",
    heroImage: "/images/experiences.jpg",
    focusAreas: [
      {
        title: "Community Events & Gatherings",
        description:
          "Thoughtful, small-format meetups and conversations designed around learning, creativity, and genuine connection.",
        status: "Coming Soon",
      },
      {
        title: "Curated Trips & Travel Concepts",
        description:
          "Small-group travel experiences shaped around discovery, atmosphere, and shared memories.",
        status: "In Planning",
      },
      {
        title: "Themed Salons & Collaborations",
        description:
          "Special evenings bringing together technology enthusiasts, creatives, and explorers.",
        status: "In Planning",
      },
      {
        title: "Future Experience Calendar",
        description:
          "A dedicated schedule of confirmed events and trips will be launched as plans finalize.",
        status: "Coming Soon",
      },
    ],
    collaborationPrompts: [
      "Boutique venues, hospitality hosts & travel partners",
      "Community builders, photographers & event curators",
      "Explorers wanting early announcements on Instagram or email",
    ],
  },
];

export function getDivisionBySlug(slug: DivisionSlug): DivisionContent {
  return DIVISIONS.find((d) => d.slug === slug) ?? DIVISIONS[0];
}
