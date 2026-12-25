// All copy and data for the site lives here, so text can be edited
// without touching layout or animation code.

export const company = {
  name: "Visionary AI Technologies",
  url: "https://www.visionaryaitechnologies.com",
  phone: "+91 9916333339",
  phoneHref: "tel:+919916333339",
  email: "support@visionaryaitechnologies.com",
  whatsapp: "https://wa.me/919916333339",
  social: {
    linkedin: "https://www.linkedin.com/company/visionary-ai-technologies/",
    instagram: "https://www.instagram.com/visionaryaitechnologies/",
    x: "https://x.com/bvr6030",
    facebook: "https://www.facebook.com/profile.php?id=61564355138705",
  },
  description:
    "Visionary AI Technologies is a product engineering studio based in India. We design, build and maintain mobile apps, web platforms, and AI and data systems for clients worldwide.",
} as const;

export const nav = [
  { label: "Services", href: "/service/" },
  { label: "Work", href: "/project/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

export type ServiceIcon =
  | "mobile"
  | "web"
  | "game"
  | "avai"
  | "chat"
  | "analytics"
  | "engineering"
  | "blockchain"
  | "arvr"
  | "pdf";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  detail: string;
};

export type ServiceGroup = {
  name: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    name: "Apps and platforms",
    services: [
      {
        slug: "mobile-apps",
        title: "Mobile app development",
        icon: "mobile",
        summary: "Custom iOS and Android apps that pair clean design with dependable engineering.",
        detail:
          "Our apps are built around the people who use them. They scale as you grow and behave consistently across every platform, so the experience drives engagement and meets your business objectives.",
      },
      {
        slug: "web-apps",
        title: "Web app development",
        icon: "web",
        summary: "High-performance web applications shaped around how your business runs.",
        detail:
          "Responsive, secure and scalable, with intuitive interfaces. A web app from us strengthens your digital presence and makes day-to-day operations more efficient.",
      },
      {
        slug: "games",
        title: "Game development",
        icon: "game",
        summary: "Immersive, engaging games for a range of platforms.",
        detail:
          "Our developers and designers take your idea from concept to release, combining modern graphics with gameplay that feels smooth from the first tap.",
      },
    ],
  },
  {
    name: "AI and data",
    services: [
      {
        slug: "audio-visual-ai",
        title: "Audio and visual AI",
        icon: "avai",
        summary: "Domain-specific AI for audio, video and vision applications.",
        detail:
          "Large language models are advancing quickly, and the audio-visual AI shift is only beginning. We build solutions tuned to your field so you can put that progress to work.",
      },
      {
        slug: "chatbots",
        title: "Chatbot development",
        icon: "chat",
        summary: "AI chatbots that understand a question and answer it with human-like precision.",
        detail:
          "We design chatbots that improve customer engagement and take routine work off your team, so business operations run with less friction.",
      },
      {
        slug: "data-analytics",
        title: "Data analytics",
        icon: "analytics",
        summary: "Analytics and business intelligence that turn raw data into decisions.",
        detail:
          "We help you identify trends, uncover hidden patterns and base decisions on evidence rather than instinct.",
      },
      {
        slug: "data-engineering",
        title: "Data engineering",
        icon: "engineering",
        summary: "Custom pipelines for everything from infrastructure logs to sales records.",
        detail:
          "Data is the new gold, and we are good at mining it. We design data engineering solutions that surface the insight behind smarter decision-making.",
      },
    ],
  },
  {
    name: "Emerging technology",
    services: [
      {
        slug: "blockchain",
        title: "Blockchain development",
        icon: "blockchain",
        summary: "Blockchain applications that add security, transparency and efficiency.",
        detail:
          "We apply blockchain across a wide range of use cases to rework business processes where trust and traceability matter.",
      },
      {
        slug: "ar-vr",
        title: "AR and VR",
        icon: "arvr",
        summary: "Augmented and virtual reality experiences people can step into.",
        detail:
          "We create immersive, interactive AR and VR experiences that change how users interact with digital content.",
      },
    ],
  },
  {
    name: "Our product",
    services: [
      {
        slug: "pdfutils",
        title: "PDFUtils",
        icon: "pdf",
        summary: "An on-premise toolkit for editing, converting, manipulating and securing PDFs.",
        detail:
          "PDFUtils combines AI capabilities with customizable workflows and runs entirely on your own infrastructure, which removes the risk of third-party data leaks.",
      },
    ],
  },
];

export const allServices: Service[] = serviceGroups.flatMap((g) => g.services);

export type Project = {
  slug: string;
  name: string;
  kind: "web" | "app";
  summary: string;
  image: string;
  width: number;
  height: number;
  url?: string;
  host?: string;
};

export const projects: Project[] = [
  {
    slug: "partex",
    name: "PartEx",
    kind: "app",
    summary:
      "A B2B e-commerce marketplace for auto components, built to become the most reliable place for parts buyers to shop online.",
    image: "/work/partex.webp",
    width: 800,
    height: 764,
  },
  {
    slug: "ocxee",
    name: "OCXEE",
    kind: "web",
    summary:
      "A global platform that supports students through their international study journey, from test prep and counselling to accommodation and student finance.",
    image: "/work/ocxee.webp",
    width: 1020,
    height: 766,
    url: "https://www.ocxee.com",
    host: "ocxee.com",
  },
  {
    slug: "glowsy",
    name: "Glowsy",
    kind: "app",
    summary:
      "Aesthetic-care software that connects patients with doctors for consultations and appointments.",
    image: "/work/glowsy.webp",
    width: 800,
    height: 772,
  },
  {
    slug: "leaderbridge",
    name: "Leaderbridge",
    kind: "web",
    summary:
      "A platform where leaders and professionals across industries collaborate, share knowledge and work through problems together.",
    image: "/work/leaderbridge.webp",
    width: 1020,
    height: 766,
    url: "https://www.leaderbridge.com",
    host: "leaderbridge.com",
  },
  {
    slug: "find-a-driver",
    name: "Find A Driver",
    kind: "app",
    summary:
      "A booking app for rides and courier jobs. Customers set a pickup and drop point, offer a fare and find a driver.",
    image: "/work/find-a-driver.webp",
    width: 699,
    height: 667,
  },
  {
    slug: "gigzio",
    name: "Gigzio",
    kind: "web",
    summary:
      "A job search platform that connects job seekers with employers, designed to keep the search simple on any device.",
    image: "/work/gigzio.webp",
    width: 1020,
    height: 766,
    url: "http://www.gigzio.com",
    host: "gigzio.com",
  },
  {
    slug: "fe-finance",
    name: "FE Finance",
    kind: "web",
    summary:
      "A responsive platform for FE Finance that presents tailored financial services and helps clients reach the right resources quickly.",
    image: "/work/fe-finance.webp",
    width: 1020,
    height: 766,
    url: "https://www.fe-finance.de",
    host: "fe-finance.de",
  },
  {
    slug: "artisan-express",
    name: "Artisan Express",
    kind: "app",
    summary:
      "A marketplace app with a broad product catalogue, timed deals and secure payments.",
    image: "/work/artisan-express.webp",
    width: 800,
    height: 718,
  },
  {
    slug: "fe-group",
    name: "FE Group",
    kind: "web",
    summary:
      "A corporate website for FE Group that reflects the company's professional approach across finance and consultancy.",
    image: "/work/fe-group.webp",
    width: 1020,
    height: 766,
    url: "https://www.fe.group",
    host: "fe.group",
  },
  {
    slug: "house-of-deliverance",
    name: "House of Deliverance",
    kind: "app",
    summary:
      "A song book app for the House of Deliverance community, with searchable lyrics in more than one language.",
    image: "/work/house-of-deliverance.webp",
    width: 800,
    height: 675,
  },
  {
    slug: "vtalkz",
    name: "VTalkz",
    kind: "web",
    summary:
      "A responsive website for VTalkz, a platform that helps businesses run customer conversations at scale.",
    image: "/work/vtalkz.webp",
    width: 1020,
    height: 766,
    url: "https://www.vtalkz.com",
    host: "vtalkz.com",
  },
];

export const processSteps = [
  {
    title: "Requirement gathering",
    text: "We gather and analyze requirements with you to pin down what the product has to do, then turn that into a detailed development plan.",
  },
  {
    title: "UI and UX design",
    text: "We design interfaces that are visually clear, intuitive and consistent, so the product is easy for the people who end up using it.",
  },
  {
    title: "Prototype",
    text: "A working preview shows how the product will look and behave. We test how users react to it before committing to code.",
  },
  {
    title: "Development",
    text: "Our engineers build the logic, features and integrations, drawing on the languages, frameworks and third-party APIs the project calls for.",
  },
  {
    title: "Quality assurance",
    text: "Every build goes through a series of automated and manual tests before it is released.",
  },
  {
    title: "Deployment",
    text: "We follow app store guidelines and release best practices, so launch day meets every publishing requirement.",
  },
  {
    title: "Support and maintenance",
    text: "Launch is not the final stage. We stay on after deployment to keep the product stable, current and improving.",
  },
] as const;

export const principles = [
  {
    title: "On time, within budget",
    text: "Our reputation rests on delivering high-quality work on schedule and at the agreed cost.",
  },
  {
    title: "A personal focus on every project",
    text: "Each project gets an approach shaped around the customer, so we arrive at the most effective solution instead of a stock one.",
  },
  {
    title: "Agile, cross-functional teams",
    text: "Self-organizing teams of designers, developers and testers work in short cycles and keep you close to the progress.",
  },
  {
    title: "Relationships that last",
    text: "Reliable delivery is how we have built strong, long-term relationships with the companies we work for.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Visionary AI Technologies is dependable and responsive to client's request. Always easy and convenient to communicate with them for any issues and support. Gladly recommend them to anyone who wants to build ideas into real products.",
    name: "John M.",
    role: "Founder and owner",
  },
  {
    quote:
      "The client appreciates being able to speak in layman terms to Visionary AI Technologies's project manager. Their technical knowledge and suggestions influenced the evolution of the client's vision.",
    name: "Ben Convery",
    role: "President",
  },
  {
    quote:
      "To the teams of Visionary AI Technologies: excellent job done with very smooth and responsive communication! The teams are very knowledgeable and had given us lots of valuable advices.",
    name: "Sarah L.",
    role: "Founder and owner",
  },
  {
    quote:
      "The apps meet high-quality standards and include many robust features. Visionary AI Technologies is clearly invested in the project's success. The team suggests creative ideas, shares detailed progress reports, and always delivers on time.",
    name: "James Orby",
    role: "Founder and owner",
  },
] as const;

export const mobilePlatforms = [
  {
    name: "Android",
    text: "Powerful, user-friendly Android apps tailored to your business and ready for millions of Android users.",
  },
  {
    name: "iOS",
    text: "High-performance iOS applications that feel at home on every Apple device, from iPhone to iPad.",
  },
  {
    name: "React Native",
    text: "One cross-platform codebase for Android and iOS, which shortens development without giving up performance.",
  },
  {
    name: "Flutter",
    text: "Visually rich, fast apps with a consistent experience across Android and iOS.",
  },
  {
    name: "Kotlin",
    text: "Robust, modern Android applications with cleaner code and better performance.",
  },
  {
    name: "Swift",
    text: "Secure, feature-rich iOS applications built with Apple's own language.",
  },
  {
    name: "Ionic",
    text: "Flexible hybrid apps that run on multiple platforms from a single codebase.",
  },
  {
    name: "PhoneGap",
    text: "Cost-effective hybrid apps that run efficiently across platforms.",
  },
] as const;
