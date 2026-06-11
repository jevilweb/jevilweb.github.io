/**
 * Portfolio Data — Single Source of Truth
 *
 * Edit this file to update the entire portfolio website.
 * No content is hardcoded inside components.
 *
 * NOTE: Items marked with `placeholder: true` use dummy data —
 * replace them with real content when available.
 */

export type IconName = string;

export interface SocialLink {
  name: string;
  icon: IconName;
  url: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Project {
  id: number;
  featured: boolean;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  category?: string;
  placeholder?: boolean;
}

export interface Service {
  title: string;
  icon: IconName;
  description?: string;
}

export interface EducationItem {
  degree: string;
  university: string;
  year: string;
  placeholder?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  placeholder?: boolean;
}

export interface Testimonial {
  name: string;
  company: string;
  image: string;
  review: string;
  placeholder?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const portfolioData = {
  profile: {
    name: "Jevil Patel",
    role: "Senior PHP | WordPress | Laravel | React Developer",
    tagline: "Building scalable web applications and digital experiences.",
    image: "/images/profile.jpg",
    email: "mycontacts.jevil@gmail.com",
    phone: "+91 8153916787",
    location: "Surat, Gujarat, India",
    availability: "Available For Freelance Work",
    resumeUrl: "/resume/Jevil-Patel.pdf",
    bio: "Senior Software Engineer with 7+ years of experience in WordPress, PHP, Laravel, React, JavaScript, MySQL, WooCommerce and enterprise web applications. I help businesses transform ideas into scalable, performant digital products.",
  },

  stats: [
    { value: "7+", label: "Years Experience" },
    { value: "100+", label: "Projects Delivered" },
    { value: "20+", label: "Clients Served" },
    { value: "5+", label: "Team Members Led" },
  ],

  socialLinks: [
    { name: "LinkedIn", icon: "Linkedin", url: "https://linkedin.com/in/dummy" },
    { name: "GitHub", icon: "Github", url: "https://github.com/dummy" },
    { name: "Instagram", icon: "Instagram", url: "https://instagram.com/dummy" },
    { name: "WhatsApp", icon: "MessageCircle", url: "https://wa.me/918153916787" },
  ] as SocialLink[],

  skills: [
    { category: "Backend", items: ["PHP", "Laravel", "CodeIgniter", "MySQL", "Node.js"] },
    { category: "Frontend", items: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind"] },
    { category: "CMS", items: ["WordPress", "WooCommerce", "Elementor", "Shopify"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Figma", "Jira"] },
  ] as SkillGroup[],

  techStack: [
    "PHP", "Laravel", "WordPress", "WooCommerce", "React", "TypeScript",
    "JavaScript", "MySQL", "Tailwind", "Node.js", "Docker", "AWS",
  ],

  experience: [
    {
      company: "Powerweave Software Services Pvt Ltd",
      role: "Senior Software Engineer",
      period: "2021 - Present",
      description: "Enterprise WordPress and Laravel development. Architected scalable platforms serving 1M+ monthly users.",
    },
    {
      company: "Narola Infotech Solutions LLP",
      role: "Assistant Technical Leader",
      period: "2020 - 2021",
      description: "Team management and project delivery across 12+ concurrent client projects.",
    },
    {
      company: "Narola Infotech Solutions LLP",
      role: "Senior Software Engineer",
      period: "2019 - 2020",
      description: "Custom PHP and WordPress development for international clients.",
    },
    {
      company: "3Star Infotech",
      role: "Senior Software Engineer",
      period: "2016 - 2019",
      description: "Full-stack web application development and team mentorship.",
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 1, featured: true, category: "Enterprise",
      title: "Enterprise WordPress Platform",
      description: "Large scale multi-site WordPress solution with custom plugins, headless API and CDN-first architecture.",
      image: "/projects/project1.jpg",
      technologies: ["WordPress", "PHP", "MySQL", "Redis"],
      githubUrl: "#", liveUrl: "#", placeholder: true,
    },
    {
      id: 2, featured: true, category: "SaaS",
      title: "Laravel CRM System",
      description: "Custom CRM with role-based access, real-time dashboards and automated workflows.",
      image: "/projects/project2.jpg",
      technologies: ["Laravel", "React", "MySQL", "WebSockets"],
      githubUrl: "#", liveUrl: "#", placeholder: true,
    },
    {
      id: 3, featured: true, category: "E-commerce",
      title: "WooCommerce Store",
      description: "High performance ecommerce solution with custom checkout and subscription billing.",
      image: "/projects/project3.jpg",
      technologies: ["WooCommerce", "WordPress", "Stripe"],
      githubUrl: "#", liveUrl: "#", placeholder: true,
    },
    {
      id: 4, featured: false, category: "SaaS",
      title: "Realtime Analytics Dashboard",
      description: "Data-rich dashboard with charting, filters and exports.",
      image: "/projects/project4.jpg",
      technologies: ["React", "TypeScript", "Node.js"],
      githubUrl: "#", liveUrl: "#", placeholder: true,
    },
    {
      id: 5, featured: false, category: "Enterprise",
      title: "Headless CMS Migration",
      description: "Migrated a legacy monolith to a headless WordPress + React stack.",
      image: "/projects/project5.jpg",
      technologies: ["WordPress", "React", "GraphQL"],
      githubUrl: "#", liveUrl: "#", placeholder: true,
    },
    {
      id: 6, featured: false, category: "E-commerce",
      title: "Multi-vendor Marketplace",
      description: "B2B marketplace with vendor onboarding and payouts.",
      image: "/projects/project6.jpg",
      technologies: ["Laravel", "Vue", "MySQL"],
      githubUrl: "#", liveUrl: "#", placeholder: true,
    },
  ] as Project[],

  services: [
    { title: "WordPress Development", icon: "Globe", description: "Custom themes, plugins and enterprise WordPress builds." },
    { title: "WooCommerce Development", icon: "ShoppingCart", description: "High-converting stores and custom checkout flows." },
    { title: "Laravel Development", icon: "Code", description: "Scalable APIs, SaaS platforms and admin systems." },
    { title: "React Development", icon: "Monitor", description: "Modern, responsive web apps with great UX." },
    { title: "API Integration", icon: "Database", description: "Third-party integrations and headless backends." },
    { title: "Performance Optimization", icon: "Zap", description: "Core Web Vitals, caching and database tuning." },
  ] as Service[],

  education: [
    { degree: "Master Of Science (IT & CA)", university: "Veer Narmad South Gujarat University", year: "2019", placeholder: true },
    { degree: "Bachelor Of Computer Application", university: "Veer Narmad South Gujarat University", year: "2016", placeholder: true },
  ] as EducationItem[],

  certifications: [
    { title: "Laravel Certified Developer", issuer: "Laravel", year: "2024", placeholder: true },
    { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services", year: "2023", placeholder: true },
    { title: "WordPress Advanced Development", issuer: "WP Engine", year: "2022", placeholder: true },
  ] as Certification[],

  achievements: [
    "7+ Years Engineering Experience",
    "100+ Projects Successfully Delivered",
    "Led Cross-functional Teams of 5+",
    "Architected Enterprise-grade Platforms",
    "Mentored 15+ Junior Developers",
  ],

  testimonials: [
    {
      name: "Sarah Mitchell", company: "Northwind Studio",
      image: "/clients/client1.jpg",
      review: "Outstanding developer and problem solver. Jevil delivered a complex Laravel platform ahead of schedule and exceeded every expectation.",
      placeholder: true,
    },
    {
      name: "David Kim", company: "Brightline Commerce",
      image: "/clients/client2.jpg",
      review: "Top-tier WordPress and WooCommerce expertise. Our store performance improved dramatically after his optimization work.",
      placeholder: true,
    },
    {
      name: "Priya Shah", company: "Lumen Labs",
      image: "/clients/client3.jpg",
      review: "Pragmatic, communicative and technically sharp. I would hire Jevil again without hesitation.",
      placeholder: true,
    },
  ] as Testimonial[],

  gallery: [
    "/gallery/img1.jpg", "/gallery/img2.jpg", "/gallery/img3.jpg",
    "/gallery/img4.jpg", "/gallery/img5.jpg", "/gallery/img6.jpg",
  ],

  openSource: [
    { name: "wp-headless-toolkit", description: "Helpers for headless WordPress + React projects.", url: "#", stars: "240", placeholder: true },
    { name: "laravel-quickstart", description: "Opinionated Laravel SaaS starter.", url: "#", stars: "180", placeholder: true },
  ],

  aiJourney: [
    { title: "Building with the OpenAI API", description: "Integrating GPT-4 class models into Laravel apps.", date: "2025" },
    { title: "RAG for Internal Tools", description: "Embedding search across company docs.", date: "2025" },
    { title: "Prompt Engineering in Production", description: "Patterns for reliable LLM outputs.", date: "2024" },
  ],

  blog: [
    { title: "Scaling WordPress for 1M+ Users", excerpt: "Architecture patterns, caching layers and pitfalls.", date: "Coming soon", placeholder: true },
    { title: "Laravel + React: A Pragmatic Stack", excerpt: "How I ship SaaS faster with this combo.", date: "Coming soon", placeholder: true },
    { title: "From Developer to Tech Lead", excerpt: "Lessons from leading engineering teams.", date: "Coming soon", placeholder: true },
  ],

  faq: [
    { question: "What technologies do you specialize in?", answer: "I specialize in PHP, WordPress, WooCommerce, Laravel, React and TypeScript. I also work across MySQL, Node.js and AWS." },
    { question: "Are you available for freelance projects?", answer: "Yes — I take on a limited number of freelance and contract projects each quarter. Get in touch via the contact form." },
    { question: "Do you work with international clients?", answer: "Absolutely. I have worked with clients across the US, UK, Europe and Australia across multiple time zones." },
    { question: "How do you handle project communication?", answer: "I default to async updates with weekly sync calls, plus shared dashboards for milestones and deliverables." },
    { question: "Do you provide ongoing maintenance?", answer: "Yes, I offer retainer plans for performance monitoring, security and feature work." },
  ] as FAQItem[],

  clientLogos: [
    { name: "Acme Corp", placeholder: true },
    { name: "Globex", placeholder: true },
    { name: "Initech", placeholder: true },
    { name: "Umbrella", placeholder: true },
    { name: "Stark Industries", placeholder: true },
    { name: "Wayne Enterprises", placeholder: true },
  ],

  seo: {
    title: "Jevil Patel — Senior PHP, WordPress, Laravel & React Developer",
    description: "Portfolio of Jevil Patel — Senior Software Engineer with 7+ years building scalable WordPress, Laravel and React applications.",
    url: "/",
    image: "/og-image.jpg",
  },
};

export type PortfolioData = typeof portfolioData;
