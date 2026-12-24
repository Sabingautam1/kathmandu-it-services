// Single source of truth for site content.
// Imported by the React app (via Vite) AND served by the Express API,
// so services, options and contact details never drift apart.
//
// Everything here is plain data – edit freely.

export const company = {
  name: "Kathmandu IT Services",
  tagline:
    "Web & mobile apps, database systems, SEO and digital marketing for businesses that want to grow.",
  email: "admin@kathmanduservices.com.np", // main contact email (Nepal head office)
  phone: "+977 9861586015",
  whatsapp: "9779861586015", // international format, digits only – used for wa.me links
  location: "Suryabinayak, Kathmandu", // short version for the top bar
  offices: [
    {
      code: "NP",
      label: "Nepal Office (Head Office)",
      address: "Suryabinayak, Kathmandu, Nepal",
      email: "admin@kathmanduservices.com.np",
    },
    {
      code: "AU",
      label: "Australia Office",
      address: "Sydney, Australia",
      email: "admin@kathmanduservices.com.au",
    },
  ],
  hours: "Mon – Fri, 9:00am – 5:30pm",
  // Add profile URLs to show icons in the footer, e.g. linkedin: "https://linkedin.com/company/…"
  social: {
    linkedin: "",
    facebook: "",
    github: "",
  },
};

/** WhatsApp chat link with an optional pre-filled message. */
export const whatsappUrl = (text = "Hi, I'd like to know more about your services.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------------------------------------------------------------
   Core services (used by the contact form + API validation)
---------------------------------------------------------------- */
export const services = [
  {
    slug: "web-applications",
    number: "01",
    icon: "code",
    title: "Web Application Development",
    short: "Web Applications",
    summary:
      "Custom web applications, portals and dashboards engineered around your business processes.",
    description:
      "We design and build secure, scalable web applications using modern frameworks, from internal tools and admin dashboards to customer portals and e-commerce platforms. Every project is responsive, accessible and built for long-term maintainability.",
    features: [
      "Custom web applications & client portals",
      "Admin panels & business dashboards",
      "E-commerce, booking & ordering systems",
      "REST APIs & third-party integrations",
      "Responsive, mobile-first interfaces",
      "Hosting, maintenance & ongoing support",
    ],
    deliverables: ["UI/UX design", "Frontend & backend", "API development", "Testing & QA", "Deployment"],
  },
  {
    slug: "database-systems",
    number: "02",
    icon: "database",
    title: "Database Management Systems",
    short: "Database Systems",
    summary:
      "Robust databases and management systems that keep your data organised, secure and actionable.",
    description:
      "We architect, build and maintain database systems that replace spreadsheets and paperwork with a single, reliable source of truth, complete with reporting, role-based access, automated backups and performance tuning.",
    features: [
      "Database architecture & data modelling",
      "Custom record & management systems",
      "Migration from Excel, Access or legacy systems",
      "Performance tuning & query optimisation",
      "Backups, security & role-based access",
      "Reporting, BI & data analytics",
    ],
    deliverables: ["Schema design", "Data migration", "Admin interface", "Reports & exports", "Backup strategy"],
  },
  {
    slug: "app-development",
    number: "03",
    icon: "smartphone",
    title: "Mobile App Development",
    short: "App Development",
    summary:
      "iOS and Android apps your customers and staff will love to use, connected to your existing systems.",
    description:
      "We design and build fast, intuitive mobile apps for iOS and Android, from customer-facing apps to internal tools for field teams, securely connected to your web application and database so everything stays in sync.",
    features: [
      "iOS & Android apps",
      "Cross-platform development (React Native / Flutter)",
      "UI/UX design & prototyping",
      "Push notifications & offline support",
      "Integration with your web app & APIs",
      "App Store & Google Play publishing",
    ],
    deliverables: ["App design", "iOS & Android builds", "Backend & API", "Store submission", "Updates & support"],
  },
  {
    slug: "seo",
    number: "04",
    icon: "search",
    title: "Search Engine Optimisation (SEO)",
    short: "SEO",
    summary:
      "Get found on Google by the customers who are already searching for what you offer.",
    description:
      "We improve your website's visibility in search results through technical optimisation, helpful content and local SEO, so more of the right people find your business and get in touch. No shortcuts, just sustainable, white-hat practices.",
    features: [
      "SEO audit & keyword research",
      "Technical SEO & site speed",
      "On-page optimisation & content",
      "Local SEO & Google Business Profile",
      "Search Console & analytics setup",
      "Monthly ranking & traffic reports",
    ],
    deliverables: ["SEO audit", "Keyword strategy", "On-page fixes", "Content plan", "Monthly reports"],
  },
  {
    slug: "digital-marketing",
    number: "05",
    icon: "megaphone",
    title: "Digital Marketing",
    short: "Digital Marketing",
    summary:
      "Data-driven campaigns on Google and social media that turn clicks into enquiries and customers.",
    description:
      "We plan, create and manage digital marketing campaigns across Google, Facebook, Instagram and other channels, tracking every result so your budget goes where it performs best.",
    features: [
      "Google Ads (search & display)",
      "Facebook & Instagram advertising",
      "Social media management",
      "Content & email marketing",
      "Conversion tracking & analytics",
      "Landing page optimisation",
    ],
    deliverables: ["Campaign strategy", "Ad creatives", "Audience targeting", "Analytics setup", "Performance reports"],
  },
];

/* ---------------------------------------------------------------
   Capabilities – the detailed breakdown shown on Home / Services
---------------------------------------------------------------- */
export const capabilities = [
  {
    icon: "layout",
    title: "Custom Web Applications",
    text: "Tailor-made applications that automate workflows and fit the way your team works.",
  },
  {
    icon: "database",
    title: "Database Design & Development",
    text: "Normalised, well-indexed databases designed for accuracy, speed and growth.",
  },
  {
    icon: "plug",
    title: "API & System Integration",
    text: "Connect payment gateways, accounting software, CRMs and other platforms you rely on.",
  },
  {
    icon: "refresh",
    title: "Data Migration",
    text: "Move data safely from spreadsheets or legacy systems with validation at every step.",
  },
  {
    icon: "cloud",
    title: "Cloud Hosting & Deployment",
    text: "Secure, monitored hosting with automated backups, SSL and zero-downtime releases.",
  },
  {
    icon: "headset",
    title: "Maintenance & Support",
    text: "Updates, security patches, monitoring and enhancements after go-live.",
  },
];

/* ---------------------------------------------------------------
   Why choose us
---------------------------------------------------------------- */
export const whyUs = [
  {
    icon: "target",
    title: "Built around your business",
    text: "No templates. Every system is designed from your real processes and requirements.",
  },
  {
    icon: "lock",
    title: "Security by design",
    text: "Encrypted data, role-based access, secure authentication and regular backups as standard.",
  },
  {
    icon: "layers",
    title: "Scalable architecture",
    text: "Clean, documented code and solid database design that grows as you do.",
  },
  {
    icon: "eye",
    title: "Transparent process",
    text: "Fixed scope, clear milestones and regular demos, so you always know where things stand.",
  },
];

/* ---------------------------------------------------------------
   Industries & example systems
---------------------------------------------------------------- */
export const solutions = [
  { icon: "package", title: "Inventory & Stock Management", text: "Track stock, suppliers and purchase orders in real time." },
  { icon: "users", title: "CRM & Client Portals", text: "Manage leads, customers and communication in one place." },
  { icon: "calendar", title: "Booking & Appointments", text: "Online scheduling with reminders and staff calendars." },
  { icon: "school", title: "School & Student Management", text: "Admissions, attendance, fees and results, all digital." },
  { icon: "activity", title: "Clinic & Patient Records", text: "Secure patient records, appointments and billing." },
  { icon: "cart", title: "E-commerce & Online Ordering", text: "Sell online with payments, orders and delivery tracking." },
];

export const industries = [
  { icon: "cart", name: "Retail & E-commerce" },
  { icon: "activity", name: "Healthcare" },
  { icon: "school", name: "Education" },
  { icon: "truck", name: "Logistics" },
  { icon: "building", name: "Real Estate" },
  { icon: "coffee", name: "Hospitality" },
  { icon: "landmark", name: "Finance" },
  { icon: "heart", name: "Non-profits" },
];

/* ---------------------------------------------------------------
   Technologies (keys match simple-icons exports, see TechLogos.jsx)
---------------------------------------------------------------- */
export const techStack = [
  { name: "React", icon: "siReact" },
  { name: "Next.js", icon: "siNextdotjs" },
  { name: "TypeScript", icon: "siTypescript" },
  { name: "Node.js", icon: "siNodedotjs" },
  { name: "Express", icon: "siExpress" },
  { name: "PostgreSQL", icon: "siPostgresql" },
  { name: "MySQL", icon: "siMysql" },
  { name: "MongoDB", icon: "siMongodb" },
  { name: "Flutter", icon: "siFlutter" },
  { name: "Redis", icon: "siRedis" },
  { name: "Docker", icon: "siDocker" },
  { name: "Nginx", icon: "siNginx" },
  { name: "Git", icon: "siGit" },
  { name: "Google Analytics", icon: "siGoogleanalytics" },
];

/* ---------------------------------------------------------------
   Process & engagement models
---------------------------------------------------------------- */
export const process = [
  {
    step: "01",
    title: "Discovery",
    text: "We map your workflows, data and goals, and define what success looks like.",
  },
  {
    step: "02",
    title: "Design & Planning",
    text: "Database architecture, UI wireframes and a fixed scope, timeline and quote.",
  },
  {
    step: "03",
    title: "Development",
    text: "Agile sprints with regular demos so you can review progress and give feedback.",
  },
  {
    step: "04",
    title: "Testing & Launch",
    text: "Quality assurance, data migration, team training and a smooth go-live.",
  },
  {
    step: "05",
    title: "Support & Growth",
    text: "Monitoring, maintenance and new features as your business evolves.",
  },
];

export const engagementModels = [
  {
    icon: "clipboard",
    title: "Fixed-Price Project",
    text: "Clearly defined scope, timeline and cost. Ideal for new systems with known requirements.",
    points: ["Agreed scope & milestones", "Predictable budget", "Full handover on completion"],
  },
  {
    icon: "users",
    title: "Dedicated Team",
    text: "A dedicated developer or team working as an extension of your business.",
    points: ["Flexible monthly engagement", "Direct communication", "Scale up or down anytime"],
    featured: true,
  },
  {
    icon: "headset",
    title: "Support & Maintenance",
    text: "Ongoing care for an existing application or database, whoever built it.",
    points: ["Bug fixes & updates", "Security patches & backups", "Priority response"],
  },
];

export const faqs = [
  {
    q: "Can you move our Excel spreadsheets into a proper database?",
    a: "Yes. We clean and migrate existing data from Excel, Access or older systems into a structured database, and build screens and reports on top so your team can use it easily.",
  },
  {
    q: "How long does it take to build a web application?",
    a: "It depends on scope. Smaller systems can take a few weeks, while larger platforms take a few months. You'll get a clear timeline in your proposal before any work starts.",
  },
  {
    q: "Can you work with our existing system or database?",
    a: "Yes. We can extend, integrate with or modernise an existing application or database rather than starting from scratch.",
  },
  {
    q: "Do you build mobile apps for both iOS and Android?",
    a: "Yes. We usually build cross-platform apps that run on both from a single codebase, which keeps costs down. Where it makes sense, we can also build fully native apps.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "SEO is a long-term investment. Technical fixes can help quickly, but meaningful ranking and traffic improvements typically build over three to six months. We report progress every month so you can see what's working.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer ongoing maintenance, hosting, backups and improvements so your system stays secure and up to date.",
  },
  {
    q: "Do you offer a free consultation?",
    a: "Yes. Tell us about your project and we'll come back with a recommended scope, timeline and estimate at no cost.",
  },
];

/* ---------------------------------------------------------------
   Engineering standards & expertise
---------------------------------------------------------------- */
export const standards = [
  { title: "Code reviews", text: "Every change is reviewed before it reaches production." },
  { title: "Automated testing", text: "Unit and integration tests catch problems early." },
  { title: "Secure by default", text: "OWASP best practices, encrypted data and least-privilege access." },
  { title: "Documented & maintainable", text: "Clean, typed, documented code you can hand to any developer." },
];

export const expertise = [
  {
    icon: "layers",
    title: "Architecture & Planning",
    skills: ["System architecture", "Database design", "API design", "Cloud infrastructure", "Security planning"],
  },
  {
    icon: "layout",
    title: "UI/UX Design",
    skills: ["User research", "Wireframes & prototypes", "Responsive layouts", "Accessibility", "Design systems"],
  },
  {
    icon: "code",
    title: "Development & QA",
    skills: ["React & Next.js", "Node.js & Express", "Mobile apps (React Native / Flutter)", "SQL & NoSQL databases", "Automated testing & CI/CD"],
  },
  {
    icon: "trendUp",
    title: "SEO & Digital Marketing",
    skills: ["Technical & local SEO", "Keyword & content strategy", "Google Ads", "Social media advertising", "Analytics & reporting"],
  },
];

/* ---------------------------------------------------------------
   Contact form options (also validated by the API)
---------------------------------------------------------------- */
export const engagementTypes = [
  { value: "new-project", label: "A new project" },
  { value: "existing-system", label: "Improve an existing system" },
  { value: "consultation", label: "Just a consultation" },
];

export const budgetRanges = [
  { value: "", label: "Select a budget (optional)" },
  { value: "under-2k", label: "Under $2,000" },
  { value: "2k-10k", label: "$2,000 – $10,000" },
  { value: "10k-25k", label: "$10,000 – $25,000" },
  { value: "25k-plus", label: "$25,000+" },
  { value: "not-sure", label: "Not sure yet" },
];
