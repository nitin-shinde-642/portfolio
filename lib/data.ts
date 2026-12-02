// lib/data.ts - Single source of truth for all portfolio content

export const profile = {
  name: "Nitin Shinde",
  title:
    "Senior Web Architect & Full-Stack Developer (WordPress, Laravel & Next.js)",
  shortRole: "Senior Web Architect & Full-Stack Developer",
  location: "Pune, Maharashtra, India",
  email: "shindenitin642@gmail.com",
  phone: "+91 76209 14878",
  status: "Available for immediate joining",
  yearsOfExperience: "4.5+",
  projectsDelivered: "30+",
  applicationsMaintained: "10+",
  heroHeading: "Building Reliable, Scalable, and Efficient Web Applications.",
  heroSubtitle:
    "4.5+ years owning corporate websites, high-traffic e-commerce platforms, and custom web applications across WordPress, WooCommerce, Laravel, React.js, and Next.js.",
  typewriterItems: [
    "WordPress & WooCommerce Architect",
    "Laravel & Next.js Developer",
    "MarTech & Cloud Ops Specialist",
  ],
  siteUrl: "https://nitin-shinde-portfolio.vercel.app",
  resumeUrl: "/Nitin_Shinde.pdf",
  github: "https://github.com/nitin-shinde-642",
  linkedin: "https://www.linkedin.com/in/nitin642/",
  contactAvailability:
    "Open to full-time Senior Web Architect & Full-Stack Developer roles in Pune, Maharashtra, or remote positions.",
} as const;

export const aboutContent = {
  story: [
    "Results-driven Senior Web Architect & Full-Stack Developer with 4.5+ years of experience owning corporate websites, high-traffic e-commerce platforms, and custom web applications across WordPress, WooCommerce, Laravel, React.js, and Next.js.",
    "Proven track record of delivering 30+ client projects and partnering directly with marketing teams on Technical SEO, Core Web Vitals, GA4/GTM tracking, and CRM/MarTech workflows (Salesforce, Oracle Eloqua).",
    "Experienced in managing zero-downtime Linux and AWS production infrastructure with rapid incident recovery, server hardening, and zero-data-loss remediation.",
  ],
  facts: {
    location: "Pune, Maharashtra, India",
    education:
      "Bachelor of Vocational (Software Development), Savitribai Phule Pune University",
    languages: ["Marathi (Native)", "Hindi (Spoken)", "English (Professional)"],
    award: "Emerging Leader Award — SiGa Systems Pvt. Ltd.",
  },
  built: [
    "Licensing & checkout",
    "E-commerce platforms",
    "Corporate & blog platforms",
    "Multilingual lead-gen sites",
    "MarTech & CRM plugins",
  ],
} as const;

export const stats = [
  { value: 4.5, suffix: "+", label: "Years Experience" },
  { value: 30, suffix: "+", label: "Client Projects" },
  { value: 10, suffix: "+", label: "Live Sites Maintained" },
] as const;

export const marqueeItems = [
  { name: "WordPress" },
  { name: "WooCommerce" },
  { name: "Laravel" },
  { name: "Next.js" },
  { name: "React" },
  { name: "PHP 8+" },
  { name: "TypeScript" },
  { name: "Tailwind CSS" },
  { name: "Sanity CMS" },
  { name: "Stripe" },
  { name: "CleverBridge" },
  { name: "Salesforce" },
  { name: "Oracle Eloqua" },
  { name: "AWS EC2" },
  { name: "MySQL" },
  { name: "Docker" },
];

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: string[];
  span?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "cms",
    label: "CMS & E-Commerce",
    description:
      "Custom WordPress plugins & themes, WooCommerce, and headless CMS platforms.",
    span: "col-span-1",
    skills: [
      "WordPress (Custom Plugins & Themes)",
      "WooCommerce",
      "Elementor Pro",
      "Polylang Pro",
      "Sanity CMS",
      "MemberPress",
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description:
      "Robust PHP architectures, RESTful APIs, webhooks, and authentication.",
    span: "col-span-1",
    skills: [
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Symfony",
      "Slim",
      "OOP",
      "MVC Architecture",
      "RESTful APIs",
      "Webhooks",
      "JWT Auth",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Web",
    description:
      "Modern React/Next.js interfaces, TypeScript, and responsive styling.",
    span: "col-span-1",
    skills: [
      "React.js",
      "Next.js",
      "Inertia.js",
      "TypeScript",
      "JavaScript",
      "jQuery",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "martech",
    label: "MarTech, CRM & SEO",
    description:
      "Conversion tracking, CRM automation, payment gateways, and Technical SEO.",
    span: "col-span-1",
    skills: [
      "Google Analytics 4 (GA4)",
      "Google Tag Manager (GTM)",
      "Oracle Eloqua",
      "Salesforce (SFDC)",
      "CleverBridge",
      "Stripe",
      "Technical SEO",
      "Core Web Vitals",
      "Schema Markup",
      "301 Redirects",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    description:
      "Relational and NoSQL databases, schema design, and query optimization.",
    span: "col-span-1",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Relational Schema Design",
      "Query Optimization",
    ],
  },
  {
    id: "cloud",
    label: "Cloud, Hosting & Ops",
    description:
      "Zero-downtime Linux/AWS infrastructure, CI/CD, and security hardening.",
    span: "col-span-1",
    skills: [
      "Ubuntu Linux",
      "AWS (EC2, S3, Lambda)",
      "NGINX",
      "Apache",
      "cPanel",
      "Docker",
      "CI/CD",
      "DNS & SSL",
      "Staging & Site Migrations",
      "Server Hardening",
      "Malware Remediation",
      "Git",
      "Postman",
    ],
  },
];

export const experience = [
  {
    id: "siga-systems",
    role: "Senior Software Developer",
    company: "SiGa Systems Pvt. Ltd.",
    location: "Pune, India",
    startDate: "Dec 2021",
    endDate: "Jun 2026",
    bullets: [
      "Architected and delivered 30+ onshore and offshore web applications and maintained 10+ live production sites across diverse business domains using PHP, WordPress, WooCommerce, Laravel, React.js, and Next.js.",
      "Partnered directly with marketing and cross-functional teams to execute high-converting corporate websites, multilingual builds, and Technical SEO implementations (Core Web Vitals, schema markup, 301 redirects, and mobile speed optimization).",
      "Implemented end-to-end MarTech and CRM lead-gen workflows, integrating Google Analytics 4 (GA4), Google Tag Manager (GTM), Oracle Eloqua, Salesforce (SFDC), and payment/licensing APIs (CleverBridge, Stripe).",
      "Owned full production infrastructure and zero-downtime operations across Ubuntu Linux, AWS (EC2, S3), NGINX, Apache, and cPanel, managing DNS, SSL, staging environments, site migrations, and server hardening.",
      "Diagnosed critical live production incidents under tight deadlines, minimizing downtime through proactive monitoring and recovering compromised PHP/WordPress applications with zero data loss.",
      'Conducted technical knowledge-sharing sessions across engineering teams and earned the "Emerging Leader" award for technical ownership and delivery excellence.',
    ],
    impactSummary:
      "30+ web applications delivered | 10+ live sites maintained | Emerging Leader Award",
  },
];

export interface Project {
  id: string;
  number: string;
  title: string;
  linkLabel: string;
  linkUrl: string;
  summary: string;
  bullets: string[];
  tags: string[];
  featured: boolean;
  diagramType: string;
  flowNodes: string[];
}

export const projects: Project[] = [
  {
    id: "ultraedit-licensing-checkout",
    number: "01",
    title: "UltraEdit Licensing & Checkout Platform",
    linkLabel: "ultraedit.com",
    linkUrl: "https://www.ultraedit.com",
    summary:
      "Automated software licensing, subscription, and checkout system for UltraEdit with CleverBridge REST APIs.",
    bullets: [
      "Engineered an automated software licensing, subscription, and checkout system for UltraEdit, integrating CleverBridge REST APIs for real-time dynamic pricing, coupon validation, renewals, and refund processing.",
      "Built webhook-driven synchronization workflows between PHP/WordPress and CleverBridge to automate license generation, validation, and customer account management.",
      "Developed administrative dashboards and relational database workflows for tracking active licenses, subscriptions, and customer records with zero-downtime reliability.",
    ],
    tags: [
      "PHP",
      "WordPress",
      "MySQL",
      "CleverBridge REST API",
      "Webhooks",
      "JavaScript",
    ],
    featured: true,
    diagramType: "licensing",
    flowNodes: [
      "Checkout",
      "CleverBridge API",
      "Webhooks",
      "License Sync",
    ],
  },
  {
    id: "froala-ecommerce-checkout",
    number: "02",
    title: "Froala E-Commerce & Checkout Platform",
    linkLabel: "cart.froala.com",
    linkUrl: "https://cart.froala.com",
    summary:
      "Independent WooCommerce e-commerce store with Stripe checkout and automated Salesforce (SFDC) license provisioning.",
    bullets: [
      "Engineered and customized an independent WooCommerce e-commerce store, implementing custom PHP business logic, tailored checkout flows, and product/pricing customizations per client requirements.",
      "Integrated and configured the Stripe payment gateway to handle secure software purchases, payment validation, and order lifecycle processing.",
      "Collaborated directly with Salesforce (SFDC) developers to architect and implement an automated Stripe-to-SFDC integration pipeline for downstream software license generation and customer provisioning.",
    ],
    tags: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "Stripe Payment Gateway",
      "MySQL",
      "Salesforce (SFDC)",
    ],
    featured: true,
    diagramType: "ecommerce",
    flowNodes: [
      "WooCommerce",
      "Stripe",
      "SFDC Pipeline",
      "License Provisioning",
    ],
  },
  {
    id: "the-cozm-corporate-platform",
    number: "03",
    title: "The Cozm — Corporate Web & Blog Platform",
    linkLabel: "thecozm.com",
    linkUrl: "https://thecozm.com",
    summary:
      "High-performance corporate website and dynamic publishing platform built with Next.js and Sanity CMS.",
    bullets: [
      "Architected and delivered a high-performance corporate website and dynamic publishing platform using Next.js and Sanity CMS, enabling marketing teams to manage pages, case studies, and blog content independently.",
      "Engineered structured content schemas, server-side rendering (SSR/SSG), and clean routing to achieve fast mobile load times, strong Core Web Vitals, and search-engine visibility.",
      "Integrated analytics and conversion tracking workflows to measure user engagement and lead-generation performance across marketing campaigns.",
    ],
    tags: [
      "Next.js",
      "React",
      "Sanity CMS",
      "Tailwind CSS",
      "Technical SEO",
      "Core Web Vitals",
    ],
    featured: true,
    diagramType: "corporate",
    flowNodes: [
      "Sanity CMS",
      "Next.js SSR/SSG",
      "Core Web Vitals",
      "Analytics",
    ],
  },
  {
    id: "the-golden-portugal",
    number: "04",
    title: "The Golden Portugal — Multilingual Marketing & Lead-Gen Website",
    linkLabel: "thegoldenportugal.com",
    linkUrl: "https://thegoldenportugal.com",
    summary:
      "Custom multilingual corporate marketing website with GA4/GTM conversion tracking and Technical SEO.",
    bullets: [
      "Built and optimized a custom multilingual corporate marketing website using WordPress, Elementor Pro, and Polylang Pro with full performance tuning and mobile responsiveness.",
      "Implemented end-to-end conversion tracking using Google Analytics 4 (GA4) and Google Tag Manager (GTM) to capture form submissions, campaign attribution, and funnel drop-offs.",
      "Configured caching, schema markup, SSL/DNS management, and on-page SEO best practices to maximize organic visibility and page speed.",
    ],
    tags: [
      "WordPress",
      "Elementor Pro",
      "Polylang Pro",
      "GA4",
      "Google Tag Manager (GTM)",
      "Technical SEO",
    ],
    featured: false,
    diagramType: "multilingual",
    flowNodes: [
      "Polylang Pro",
      "Elementor Pro",
      "GTM / GA4",
      "Technical SEO",
    ],
  },
  {
    id: "eloqua-forms-plugin",
    number: "05",
    title: "Eloqua Forms Plugin (Deployed across multiple sites)",
    linkLabel: "Reference: idera.com",
    linkUrl: "https://www.idera.com",
    summary:
      "Reusable WordPress plugin integrating marketing lead-generation forms with Oracle Eloqua CRM across corporate web properties.",
    bullets: [
      "Engineered a reusable WordPress plugin integrating marketing lead-generation forms with Oracle Eloqua CRM workflows across multiple corporate web properties (live reference shown on idera.com).",
      "Built custom server-side validation, spam prevention, and extensible WordPress Actions/Filters to support diverse campaign landing pages without code duplication.",
      "Designed custom MySQL tables and an administrative reporting interface to manage form submissions and prevent data loss across client websites.",
    ],
    tags: [
      "PHP",
      "WordPress",
      "MySQL",
      "JavaScript",
      "jQuery",
      "Oracle Eloqua API",
    ],
    featured: false,
    diagramType: "eloqua",
    flowNodes: [
      "Landing Form",
      "WP Actions/Filters",
      "MySQL Log",
      "Oracle Eloqua API",
    ],
  },
];
