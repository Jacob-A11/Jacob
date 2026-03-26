import { useload } from "./hooks/useload";
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  BrainCircuit,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Github,
  Globe,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MonitorSmartphone,
  Moon,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Workflow,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import {
  SiApacheairflow,
  SiBigcommerce,
  SiContentful,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiSanity,
  SiScikitlearn,
  SiStripe,
  SiSupabase,
  SiSwagger,
  SiTensorflow,
  SiTypescript,
  SiVuedotjs,
  SiVercel,
  SiWordpress,
} from "react-icons/si";

const images = {
  photo: "/assets/images/jacob-portrait.webp",
  publicGoods: "/assets/images/public-goods.webp",
  loopReturns: "/assets/images/loop-returns.webp",
  asurint: "/assets/images/asurint.webp",
  enthought: "/assets/images/enthought.webp",
  rebolt: "/assets/images/rebolt.webp",
  navify: "/assets/images/navify.webp",
  totallyTotes: "/assets/images/totally-totes.webp",
};

const certificationImages = {
  nextjs: "/assets/certifications/nextjs.webp",
  python: "/assets/certifications/python.webp",
  react: "/assets/certifications/react.webp",
  node: "/assets/certifications/node.webp",
  aws: "/assets/certifications/aws-data-engineer.webp",
  contentful: "/assets/certifications/contentful.webp",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const services = [
  {
    title: "SaaS Development",
    description:
      "Subscription products, dashboards, admin systems, and API-connected platforms built for long-term scale.",
    icon: Rocket,
  },
  {
    title: "Headless Website Development",
    description:
      "Modern content and marketing websites with strong CMS structure, clean rendering, and SEO-aware delivery.",
    icon: Globe,
  },
  {
    title: "eCommerce Engineering",
    description:
      "Storefronts, ordering flows, payments, delivery logic, and commerce experiences designed around usability and conversion.",
    icon: ShoppingBag,
  },
  {
    title: "Backend and API Development",
    description:
      "Backend services, integrations, and production-minded API delivery across modern stacks.",
    icon: Server,
  },
  {
    title: "Performance and SEO Optimization",
    description:
      "Core Web Vitals, metadata strategy, rendering choices, and technical improvements that support discoverability and speed.",
    icon: Zap,
  },
  {
    title: "AI-Powered Features",
    description:
      "Practical AI product features for workflow assistance, search, automation, and smarter customer experiences.",
    icon: BrainCircuit,
  },
];

const whatIDo = [
  {
    title: "Full-Stack Product Development",
    body:
      "I build modern applications that connect clean frontend systems with reliable backend architecture, with an emphasis on product quality and maintainability.",
  },
  {
    title: "SaaS Platform Delivery",
    body:
      "I develop subscription-based systems, dashboards, and operational tools with authentication, billing, analytics, and workflow support.",
  },
  {
    title: "Headless Content Architecture",
    body:
      "I work with structured content systems like Sanity, Contentful, and WordPress to support fast frontend delivery and flexible editorial workflows.",
  },
  {
    title: "Commerce and Checkout Systems",
    body:
      "I build commerce experiences that connect product discovery, content, ordering, payment, and operational workflows without sacrificing performance.",
  },
];

const projects = [
  {
    title: "Asurint",
    live: "https://asurint.com/",
    image: images.asurint,
    images: [images.asurint],
    categories: ["Enterprise", "SaaS"],
    problem:
      "The site needed to explain a broad compliance-heavy screening platform without overwhelming users or weakening technical SEO and performance.",
    changed:
      "I strengthened information architecture, improved CTA structure, supported clearer content delivery, and pushed the experience toward better accessibility and frontend performance.",
    stack: ["Next.js", "React", "Sanity", "GSAP", "Tailwind CSS", "Salesforce CRM", "Vercel"],
    outcome:
      "The platform read more clearly, supported stronger discoverability, and presented a technically complex product in a more convincing and usable way.",
    summary: "Enterprise platform work focused on clearer product communication, stronger structure, and performance-minded delivery.",
  },
  {
    title: "Enthought",
    live: "https://www.enthought.com/",
    image: images.enthought,
    images: [images.enthought],
    categories: ["Enterprise", "B2B", "AI"],
    problem:
      "The product story needed a better bridge between marketing pages and deeper technical documentation for R&D-oriented buyers.",
    changed:
      "I supported a cleaner marketing-to-docs journey, stronger metadata structure, and better performance-minded content delivery.",
    stack: ["Next.js", "FastAPI", "Sanity", "MDX", "Analytics", "SEO"],
    outcome:
      "The experience became easier to navigate and more coherent for technical decision-makers evaluating the platform.",
    summary: "A more connected content journey with stronger structure, metadata, and performance-aware delivery.",
  },
  {
    title: "Public Goods",
    live: "https://www.publicgoods.com/",
    image: images.publicGoods,
    images: [images.publicGoods],
    categories: ["eCommerce"],
    problem:
      "The storefront needed to preserve a minimalist premium brand feel while still supporting product discovery and shopping clarity at scale.",
    changed:
      "I refined layout rhythm, category flow, and browsing clarity so the experience stayed visually clean while improving how shoppers moved through the catalog.",
    stack: ["React", "Next.js", "Frontend Architecture", "Brand Systems", "Commerce UX"],
    outcome:
      "The experience better balanced brand polish with usability and supported a cleaner path through products.",
    summary: "Minimalist commerce UX refined through better category flow, browsing clarity, and stronger brand-to-usability alignment.",
  },
  {
    title: "Totally Totes Moving Boxes",
    live: "https://www.totallytotesmovingboxesdfw.com/",
    image: images.totallyTotes,
    images: [images.totallyTotes],
    categories: ["eCommerce"],
    problem:
      "The ordering experience needed to feel more trustworthy and easier to complete for a real delivery-based moving-box rental workflow.",
    changed:
      "I improved flow clarity around service selection, location-aware ordering, and checkout behavior so the product felt more polished and conversion-focused.",
    stack: ["WordPress", "MySQL", "Stripe", "Google Maps"],
    outcome:
      "The site supported a clearer path to purchase and presented the business as a more reliable and modern service experience.",
    summary: "A local commerce flow refined through better service clarity, checkout structure, and operational usability.",
  },
  {
    title: "Rebolt",
    live: "https://www.rebolt.ai/",
    image: images.rebolt,
    images: [images.rebolt],
    categories: ["AI", "SaaS", "B2B"],
    problem:
      "The product needed a clearer and more credible way to present AI capabilities so it felt like a real business tool rather than a vague concept.",
    changed:
      "I helped sharpen product hierarchy, use-case framing, and overall platform presentation so the experience felt more grounded and enterprise-ready.",
    stack: ["React", "Next.js", "Tailwind CSS", "Vercel", "PWA", "Sentry", "Python"],
    outcome:
      "The site communicated value more directly and made the product easier to evaluate as a serious SaaS offering.",
    summary: "AI product positioning improved through better hierarchy, clearer use cases, and stronger product credibility.",
  },
  {
    title: "navify by Roche",
    live: "https://navify.roche.com/",
    image: images.navify,
    images: [images.navify],
    categories: ["Healthcare", "Enterprise", "SaaS", "B2B"],
    problem:
      "The platform needed clearer navigation and hierarchy across multiple digital healthcare solutions and product areas.",
    changed:
      "I supported a more unified experience by simplifying structure, improving discoverability, and helping the system feel easier to understand across solution categories.",
    stack: ["React", "Next.js", "FastAPI", "Accessibility", "Enterprise UX"],
    outcome:
      "The platform presented a more coherent product story and reduced friction in how users explored the solution ecosystem.",
    summary: "Healthcare platform UX strengthened through cleaner navigation, stronger structure, and more unified discovery paths.",
  },
  {
    title: "Loop Returns",
    live: "https://www.loopreturns.com/",
    image: images.loopReturns,
    images: [images.loopReturns],
    categories: ["SaaS", "B2B", "eCommerce"],
    problem:
      "Returns and post-purchase operations are inherently complex, and the product needed to feel intuitive and commercially valuable rather than heavy or overly technical.",
    changed:
      "I helped reframe the experience around clearer workflows, stronger feature grouping, and a more adoption-friendly product story for ecommerce brands.",
    stack: ["React", "Next.js", "AWS", "Vercel", "eCommerce UX"],
    outcome:
      "The platform became easier to evaluate and felt more approachable despite the operational depth of the product.",
    summary: "A complex operational product translated into a clearer SaaS experience with stronger workflow communication.",
  },
];

const employmentHistory = [
  {
    company: "BlueWave Technologies",
    role: "Senior Software Engineer",
    period: "Mar 2023 — Aug 2025",
    body:
      "Led the development of modern eCommerce and SaaS-oriented platforms using Next.js, Python, and API-first architecture. Built scalable systems that unified product, content, and operational workflows across platforms such as BigCommerce, Sanity.io, and Shopify.",
  },
  {
    company: "Innovexa Software Solutions",
    role: "Software Engineer",
    period: "Mar 2021 — Feb 2023",
    body:
      "Developed full-stack eCommerce websites and digital platforms using Python, React, and Node.js, integrating headless CMS solutions, payment flows, backend automation, and order management functionality.",
  },
];

const educationHistory = [
  {
    school: "Long Island University, Brooklyn Campus",
    degree: "B.S. in Computer Science",
    period: "2017 — 2021",
    body: "Built a strong foundation in software engineering, computer science fundamentals, and applied development practices.",
  },
];

const principles = [
  {
    title: "Product thinking",
    text: "I focus on systems that improve operations, support business goals, and feel intuitive for real users.",
    icon: MonitorSmartphone,
  },
  {
    title: "Clean architecture",
    text: "I design maintainable, API-first solutions with scalable frontend and backend boundaries.",
    icon: Layers3,
  },
  {
    title: "Reliable delivery",
    text: "I care about performance, production readiness, and shipping work that stays stable as products grow.",
    icon: ShieldCheck,
  },
];

const skills = [
  { name: "JavaScript", category: "Frontend Systems", icon: SiJavascript },
  { name: "React", category: "Frontend Systems", icon: SiReact },
  { name: "Next.js", category: "Frontend Systems", icon: SiNextdotjs },
  { name: "TypeScript", category: "Frontend Systems", icon: SiTypescript },
  { name: "Vue", category: "Frontend Systems", icon: SiVuedotjs },
  { name: "Python", category: "Backend and APIs", icon: SiPython },
  { name: "Node.js", category: "Backend and APIs", icon: SiNodedotjs },
  { name: "Django", category: "Backend and APIs", icon: SiDjango },
  { name: "FastAPI", category: "Backend and APIs", icon: SiFastapi },
  { name: "Laravel", category: "Backend and APIs", icon: SiLaravel },
  { name: "Flask", category: "Backend and APIs", icon: SiFlask },
  { name: "REST", category: "Backend and APIs", icon: SiSwagger },
  { name: "RESTful API", category: "Backend and APIs", icon: SiSwagger },
  { name: "GraphQL", category: "Backend and APIs", icon: SiGraphql },
  { name: "Supabase", category: "Platform and Delivery", icon: SiSupabase },
  { name: "Redis", category: "Platform and Delivery", icon: SiRedis },
  { name: "Docker", category: "Platform and Delivery", icon: SiDocker },
  { name: "AWS", category: "Platform and Delivery", icon: Cloud },
  { name: "Lambda", category: "Platform and Delivery", icon: Zap },
  { name: "CI/CD", category: "Platform and Delivery", icon: SiGithubactions },
  { name: "Git", category: "Platform and Delivery", icon: SiGit },
  { name: "Vercel", category: "Platform and Delivery", icon: SiVercel },
  { name: "Airflow", category: "Platform and Delivery", icon: SiApacheairflow },
  { name: "PostgreSQL", category: "Platform and Delivery", icon: SiPostgresql },
  { name: "MongoDB", category: "Platform and Delivery", icon: SiMongodb },
  { name: "Stripe", category: "Commerce and Content", icon: SiStripe },
  { name: "Sanity", category: "Commerce and Content", icon: SiSanity },
  { name: "Contentful", category: "Commerce and Content", icon: SiContentful },
  { name: "WordPress", category: "Commerce and Content", icon: SiWordpress },
  { name: "BigCommerce", category: "Commerce and Content", icon: SiBigcommerce },
  { name: "TensorFlow", category: "AI and Search", icon: SiTensorflow },
  { name: "PyTorch Lightning", category: "AI and Search", icon: SiPytorch },
  { name: "Scikit-learn", category: "AI and Search", icon: SiScikitlearn },
  { name: "OpenAI", category: "AI and Search", icon: SiOpenai },
  { name: "Search Systems", category: "AI and Search", icon: Search },
];

const capabilityCategories = [
  {
    title: "Frontend Systems",
    icon: MonitorSmartphone,
    description: "Modern UI architecture focused on performance, clarity, and reusable component systems.",
  },
  {
    title: "Backend and APIs",
    icon: Server,
    description: "Service design and integration work built around strong boundaries and reliable data flow.",
  },
  {
    title: "Platform and Delivery",
    icon: Database,
    description: "Infrastructure-aware tooling choices for maintainability, speed, and production readiness.",
  },
  {
    title: "Commerce and Content",
    icon: ShoppingBag,
    description: "Practical systems for storefronts, payments, editorial workflows, and product operations.",
  },
  {
    title: "AI and Search",
    icon: BrainCircuit,
    description: "Applied AI features that improve usability, automation, and product intelligence.",
  },
];

const certifications = [
  {
    title: "Modern Web Development in Next.js",
    issuer: "Certificate Course in Next.js",
    image: certificationImages.nextjs,
    description: "Validates practical experience building modern web applications with Next.js, including routing and production-ready delivery.",
  },
  {
    title: "Python Developer Certification",
    issuer: "CancanIT",
    image: certificationImages.python,
    description: "Validates core Python development skills for backend services, automation, and practical software systems.",
  },
  {
    title: "Front-end Development with React",
    issuer: "IBM / Coursera",
    image: certificationImages.react,
    description: "Covers component-based UI development, stateful interfaces, and frontend architecture with React.",
  },
  {
    title: "Node.js Services Developer",
    issuer: "OpenJS",
    image: certificationImages.node,
    description: "Supports backend API development, service design, and production-oriented JavaScript server workflows.",
  },
  {
    title: "AWS Certified Data Engineer – Associate",
    issuer: "AWS",
    image: certificationImages.aws,
    description: "Demonstrates practical cloud data engineering skills around pipelines, storage, and scalable AWS delivery.",
  },
  {
    title: "Contentful Verified Skill",
    issuer: "Contentful",
    image: certificationImages.contentful,
    description: "Confirms practical experience with structured content modeling and content operations in Contentful.",
  },
];

function filterProjects(list, category) {
  if (category === "All") return list;
  return list.filter((item) => item.categories.includes(category));
}

function filterSkills(list, category) {
  if (category === "All") return list;
  return list.filter((item) => item.category === category);
}

function runSmokeTests() {
  console.assert(filterProjects(projects, "All").length === projects.length, "All projects filter failed");
  console.assert(filterProjects(projects, "AI").some((p) => p.title === "Rebolt"), "AI project filter failed");
  console.assert(filterSkills(skills, "Frontend Systems").some((s) => s.name === "React"), "Frontend Systems filter failed");
  console.assert(filterSkills(skills, "All").length === skills.length, "All skills filter failed");
  console.assert(skills.find((s) => s.name === "AWS")?.icon === Cloud, "AWS icon fallback failed");
  console.assert(capabilityCategories.length === 5, "Capability categories count mismatch");
}

function upsertMeta(attribute, key, content) {
  if (typeof document === "undefined") return;
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (typeof document === "undefined") return;
  let node = document.head.querySelector(`link[rel="${rel}"]`);
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", rel);
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
}

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={{ hidden: fadeUp.hidden, visible: fadeUp.visible }}
    >
      {children}
    </motion.div>
  );
}

function SectionEyebrow({ children, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] shadow-sm backdrop-blur ${
        dark ? "border border-white/10 bg-white/6 text-white/60" : "border border-black/10 bg-white/80 text-black/55"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-white/70" : "bg-black/60"}`} />
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, description, light = true }) {
  return (
    <div className="max-w-2xl space-y-4">
      <SectionEyebrow dark={!light}>{eyebrow}</SectionEyebrow>
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${light ? "text-zinc-950" : "text-white"}`}>{title}</h2>
      {description ? (
        <p className={`max-w-2xl text-sm leading-7 sm:text-base ${light ? "text-zinc-600" : "text-white/65"}`}>{description}</p>
      ) : null}
    </div>
  );
}

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition ${
        isDark ? "border border-white/10 bg-white/6 text-white hover:bg-white/10" : "border border-black/10 bg-white/90 text-zinc-900 hover:bg-white"
      }`}
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {isDark ? "Light mode" : "Dark mode"}
    </button>
  );
}

function Header({ isDark, theme, setTheme, menuOpen, setMenuOpen, onLogoClick }) {
  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0 }}
        transition={{ duration: 0.25 }}
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl ${isDark ? "border-white/6 bg-[#070709]/78" : "border-black/5 bg-[#f4f4f2]/84"}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
          <button type="button" onClick={onLogoClick} className="flex items-center gap-3 text-left">
            <div className={`flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
              JA
            </div>
            <div>
              <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>Jacob Arevalo</div>
              <div className={`text-xs ${isDark ? "text-white/55" : "text-zinc-500"}`}>Senior Software Engineer</div>
            </div>
          </button>

          <div className="hidden items-center gap-3 md:flex">
            <nav className={`mr-2 flex items-center gap-7 text-sm ${isDark ? "text-white/72" : "text-zinc-600"}`}>
              <a href="#about" className="transition hover:text-current">About</a>
              <a href="#work" className="transition hover:text-current">Work</a>
              <a href="#experience" className="transition hover:text-current">Experience</a>
              <a href="#skills" className="transition hover:text-current">Skills</a>
              <a href="#certifications" className="transition hover:text-current">Certifications</a>
              {/* <a href="#contact" className="transition hover:text-current">Collaboration</a> */}
            </nav>
            <ThemeToggle isDark={isDark} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle isDark={isDark} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${isDark ? "border border-white/10 bg-white/6 text-white" : "border border-black/10 bg-white text-zinc-950"}`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className={`ml-auto flex h-full w-[85%] max-w-sm flex-col p-6 ${isDark ? "bg-[#0c0c10] text-white" : "bg-[#f7f7f4] text-zinc-950"}`}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Navigation</div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${isDark ? "border border-white/10 bg-white/6" : "border border-black/10 bg-white"}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-8 flex flex-col gap-4 text-base">
                {[
                  ["About", "#about"],
                  ["Work", "#work"],
                  ["Experience", "#experience"],
                  ["Skills", "#skills"],
                  ["Certifications", "#certifications"],
                  // ["Collaboration", "#contact"],
                ].map(([label, href]) => (
                  <a key={label} href={href} onClick={() => setMenuOpen(false)} className={`rounded-2xl px-4 py-3 ${isDark ? "bg-white/6" : "bg-white"}`}>
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroStat({ label, value, isDark }) {
  return (
    <div className={`rounded-[24px] border p-4 ${isDark ? "border-white/10 bg-white/6" : "border-black/15 bg-white/70"}`}>
      <div className={`text-xs uppercase tracking-[0.25em] ${isDark ? "text-white/55" : "text-zinc-500"}`}>{label}</div>
      <div className={`mt-2 text-lg font-medium leading-8 ${isDark ? "text-white" : "text-zinc-950"}`}>{value}</div>
    </div>
  );
}

function HeroSection({ isDark }) {
  return (
    <section className="mx-auto grid max-w-7xl min-h-[calc(100vh-5rem)] items-center gap-16 px-5 pb-24 pt-14 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:pb-28 lg:pt-20">
      <Reveal className="order-2 space-y-8 lg:order-1">
        <div className="space-y-4">
          <div className={`text-sm font-semibold uppercase tracking-[0.22em] ${isDark ? "text-white/72" : "text-zinc-900"}`} style={{ fontFamily: '"Trebuchet MS", "Segoe UI", sans-serif' }}>
            Hello, <span className="text-[#0ea5a4]">my name is</span>
          </div>
          <div>
            <h1
              className={`${isDark ? "text-[#e2f3ff]" : "text-[#0f172a]"} text-[4.2rem] font-black uppercase leading-none sm:text-[5.4rem] lg:text-[7.2rem]`}
              style={{
                fontFamily: '"Arial Black", "Helvetica Neue", sans-serif',
                letterSpacing: "0.05em",
                textShadow: isDark ? "4px 4px 0 rgba(14,165,164,0.18)" : "4px 4px 0 rgba(14,165,164,0.22)",
              }}
            >
              JACOB
            </h1>
            <div
              className={`mt-3 text-xl sm:text-2xl lg:text-[2.1rem] ${isDark ? "text-[#8fe3d8]" : "text-[#256b63]"}`}
              style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: "italic" }}
            >
              Senior Software Engineer
            </div>
          </div>
          <p className={`max-w-3xl text-base leading-8 sm:text-lg ${isDark ? "text-white/72" : "text-zinc-700"}`}>
            I build high-performance SaaS platforms, headless commerce systems, and modern web applications using React, Next.js, Python, Node.js, Supabase, Redis, Stripe, and AI-powered integrations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a href="#work" className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium shadow-sm transition hover:-translate-y-0.5 ${isDark ? "border-white/10 bg-white/6 text-white" : "border-black/10 bg-white text-zinc-950"}`}>
            Explore selected work
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="https://github.com/Jacob-A11" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <HeroStat label="Focus" value="SaaS, commerce, platform systems" isDark={isDark} />
          <HeroStat label="Strength" value="Architecture with product clarity" isDark={isDark} />
          <HeroStat label="Approach" value="Performance-minded delivery" isDark={isDark} />
        </div>
      </Reveal>

      <Reveal delay={0.08} className="order-1 relative lg:order-2">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className={`absolute left-0 top-10 hidden rounded-full px-4 py-2 text-xs font-medium shadow-xl lg:block ${isDark ? "border border-white/10 bg-white/8 text-white/70" : "border border-black/10 bg-white text-zinc-700"}`}>
          Next.js + Python
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} className={`absolute bottom-14 right-2 hidden rounded-full px-4 py-2 text-xs font-medium shadow-xl lg:block ${isDark ? "border border-[#41c3af]/20 bg-[#41c3af]/10 text-[#9df1e3]" : "border border-black/10 bg-[#d8f2ed] text-zinc-900"}`}>
          Senior-level product delivery
        </motion.div>

        <div className="relative mx-auto max-w-[520px]">
          <div className={`absolute inset-0 scale-95 rounded-full blur-3xl ${isDark ? "bg-gradient-to-br from-cyan-400/12 via-fuchsia-400/10 to-lime-300/12" : "bg-gradient-to-br from-[#43c7b0]/28 via-[#efd29a]/18 to-[#bde7df]/30"}`} />
          <div className={`relative aspect-square overflow-hidden rounded-full border p-4 shadow-[0_30px_120px_rgba(15,23,42,0.16)] ${isDark ? "border-white/10 bg-white/6" : "border-white/60 bg-white"}`}>
            <div className={`h-full w-full overflow-hidden rounded-full ${isDark ? "border border-white/10 bg-black/20" : "border border-black/5"}`}>
              <img src={images.photo} alt="Portrait of Jacob Arevalo" className="h-full w-full object-cover" loading="eager" />
            </div>
          </div>

          <div className={`translate-y-[30px] absolute -left-2 bottom-16 rounded-2xl p-4 shadow-xl backdrop-blur sm:-left-4 ${isDark ? "border border-white/10 bg-[#0d0d11]/90" : "border border-black/10 bg-white/90"}`}>
            <div className="flex items-center gap-3">
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <div>
                <div className={`text-xs uppercase tracking-[0.2em] ${isDark ? "text-white/45" : "text-zinc-500"}`}>Role</div>
                <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>Senior Software Engineer</div>
              </div>
            </div>
          </div>

          <div className={`absolute -right-1 top-10 max-w-[210px] rounded-2xl p-4 shadow-xl backdrop-blur sm:-right-3 sm:top-16 translate-x-[80px] translate-y-[140px] ${isDark ? "border border-white/10 bg-[#0d0d11]/90" : "border border-black/10 bg-white/90"}`}>
            <div className={`text-xs uppercase tracking-[0.2em] ${isDark ? "text-white/45" : "text-zinc-500"}`}>Primary stack</div>
            <div className={`mt-2 text-sm font-semibold leading-6 ${isDark ? "text-white" : "text-zinc-950"}`}>Next.js, Python, Node.js, Supabase, Redis, Stripe</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function AboutSection({ isDark }) {
  return (
    <section id="about" className={`${isDark ? "border-y border-white/8 bg-white/[0.03]" : "border-y border-black/5 bg-white/70"} backdrop-blur`}>
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal className="space-y-6">
          <SectionTitle
            eyebrow="About Me"
            title="Engineering that connects product clarity with strong architecture"
            description="I am a software engineer focused on building modern digital platforms that connect strong user experience with scalable backend structure. My work spans SaaS, eCommerce systems, headless content platforms, and cloud-connected product delivery."
            light={!isDark}
          />
          <p className={`max-w-xl text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>
            My approach combines product thinking, performance optimization, and maintainable engineering decisions. I care about building systems that are fast, reliable, and easier to evolve over time.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={`rounded-[26px] border p-5 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f6f6f4]"}`}>
              <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className={`font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>API-first systems</h3>
              <p className={`mt-2 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>Clean architecture across frontend, backend, payments, content, and operational workflows.</p>
            </div>
            <div className={`rounded-[26px] border p-5 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f6f6f4]"}`}>
              <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                <Database className="h-5 w-5" />
              </div>
              <h3 className={`font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>Scalable delivery</h3>
              <p className={`mt-2 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>Backend services, caching, payments, deployment strategy, and production-minded platform decisions.</p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {whatIDo.map((item, index) => (
            <Reveal delay={index * 0.05} key={item.title}>
              <div className={`group rounded-[28px] border p-6 transition duration-300 ${isDark ? "border-white/10 bg-white/6 hover:bg-white/8" : "border-black/10 bg-[#f8f8f6] hover:border-black/20 hover:bg-white"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className={`text-base font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{item.title}</h3>
                    <p className={`mt-3 max-w-2xl text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>{item.body}</p>
                  </div>
                  <ChevronRight className={`mt-1 h-5 w-5 transition ${isDark ? "text-white/40 group-hover:text-white" : "text-zinc-400 group-hover:translate-x-1 group-hover:text-zinc-900"}`} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }) {
  const reverse = index % 2 === 1;
  return (
    <Reveal delay={index * 0.05}>
      <div className="grid items-center gap-8 rounded-[34px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.32)] backdrop-blur sm:p-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className={`${reverse ? "lg:order-2" : ""} space-y-5`}>
          <div className="flex flex-wrap gap-2">
            {project.categories.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium text-white/70">
                {tag}
              </span>
            ))}
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10">
                Visit
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68">{project.summary}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/42">Problem</div>
              <p className="mt-2 text-sm leading-7 text-white/64">{project.problem}</p>
            </div>
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/42">What I changed</div>
              <p className="mt-2 text-sm leading-7 text-white/64">{project.changed}</p>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/42">Outcome</div>
            <p className="mt-2 text-sm leading-7 text-white/64">{project.outcome}</p>
          </div>

          
        </div>

        <motion.a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -6, rotate: reverse ? -0.5 : 0.5 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className={`${reverse ? "lg:order-1" : ""} relative block`}
        >
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-cyan-400/10 via-fuchsia-400/10 to-lime-300/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-zinc-950 p-3 shadow-2xl">
            <div className="mb-3 flex items-center gap-2 px-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            </div>
            <div className="overflow-hidden rounded-[20px] border border-white/5 bg-white">
              <img src={project.image} alt={`${project.title} preview`} className="h-[240px] w-full object-cover object-top sm:h-[300px] lg:h-[320px]" loading="lazy" decoding="async" />
            </div>
          </div>
        </motion.a>
      </div>
    </Reveal>
  );
}

function WorkSection({ activeProjectCategory, setActiveProjectCategory, filteredProjects, projectCategories }) {
  return (
    <section id="work" className="relative overflow-hidden bg-[#050507] py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.12),transparent_26%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)", backgroundSize: "26px 26px" }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionTitle light={false} eyebrow="Selected Work" title="Portfolio" description="" />
        </Reveal>
        <Reveal delay={0.04} className="mt-8">
          <div className="flex flex-wrap gap-3">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveProjectCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeProjectCategory === category ? "bg-white text-zinc-950" : "border border-white/10 bg-white/6 text-white/72 hover:bg-white/10"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="mt-12 space-y-8">
          {filteredProjects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ isDark }) {
  return (
    <section className={`${isDark ? "bg-[#0a0a0d]" : "bg-[#f4f4f2]"} py-24`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionTitle eyebrow="Services" title="What I can build for your business" description="From headless websites to SaaS platforms and API-backed workflows, I build systems that are modern, scalable, and ready for real production use." light={!isDark} />
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal delay={index * 0.04} key={item.title}>
                <div className={`h-full rounded-[28px] border p-6 shadow-[0_16px_60px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-1 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-white"}`}>
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className={`text-base font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{item.title}</h3>
                  <p className={`mt-3 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({ isDark }) {
  return (
    <section id="experience" className={`${isDark ? "border-y border-white/8 bg-white/[0.03]" : "border-y border-black/5 bg-white"} py-24`}>
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionTitle eyebrow="Experience" title="A practical background across SaaS, commerce, and full-stack delivery" description="My employment history reflects hands-on platform work across architecture, frontend systems, backend integrations, payments, performance, and content-driven experiences." light={!isDark} />
          <div className="mt-8 space-y-4">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} whileHover={{ x: 4 }} className={`rounded-[24px] border p-5 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f8f8f6]"}`}>
                  <div className="flex items-start gap-4">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className={`font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{item.title}</h3>
                      <p className={`mt-2 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        <div className="space-y-10">
          <div>
            <div className={`mb-5 text-sm font-semibold uppercase tracking-[0.2em] ${isDark ? "text-white/48" : "text-zinc-400"}`}>Employment history</div>
            <div className="space-y-6">
              {employmentHistory.map((item, index) => (
                <Reveal delay={index * 0.08} key={item.company}>
                  <div className={`rounded-[30px] border p-6 shadow-sm ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f8f8f6]"}`}>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{item.role}</div>
                        <div className={`mt-1 text-sm ${isDark ? "text-white/55" : "text-zinc-500"}`}>{item.company}</div>
                      </div>
                      <div className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${isDark ? "border border-white/10 bg-black/20 text-white/72" : "border border-black/10 bg-white text-zinc-600"}`}>{item.period}</div>
                    </div>
                    <p className={`mt-4 text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <div className={`mb-5 text-sm font-semibold uppercase tracking-[0.2em] ${isDark ? "text-white/48" : "text-zinc-400"}`}>Education</div>
            <div className="space-y-6">
              {educationHistory.map((item, index) => (
                <Reveal delay={index * 0.08} key={item.school}>
                  <div className={`rounded-[30px] border p-6 shadow-sm ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f8f8f6]"}`}>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{item.degree}</div>
                        <div className={`mt-1 text-sm ${isDark ? "text-white/55" : "text-zinc-500"}`}>{item.school}</div>
                      </div>
                      <div className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${isDark ? "border border-white/10 bg-black/20 text-white/72" : "border border-black/10 bg-white text-zinc-600"}`}>{item.period}</div>
                    </div>
                    <p className={`mt-4 text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillTile({ skill, index, isDark }) {
  const Icon = skill.icon;
  return (
    <Reveal delay={index * 0.02}>
      <motion.div whileHover={{ y: -4 }} className="group flex flex-col items-center gap-3 text-center">
        <div className={`flex h-16 w-16 items-center justify-center rounded-[20px] border shadow-sm transition ${isDark ? "border-white/10 bg-white/6 text-white group-hover:bg-white/10" : "border-black/10 bg-white text-zinc-900 group-hover:bg-zinc-50"}`}>
          <Icon className="h-8 w-8" />
        </div>
        <div className={`text-sm font-medium ${isDark ? "text-white/78" : "text-zinc-700"}`}>{skill.name}</div>
      </motion.div>
    </Reveal>
  );
}

function SkillCategoryDropdown({
    isDark,
    activeSkillCategory,
    setActiveSkillCategory,
  }) {
    const [isOpen, setIsOpen] = useState(false);

    const dropdownOptions = [
      { title: "All", icon: Layers3 },
      ...capabilityCategories,
    ];

    const selectedOption =
      dropdownOptions.find((item) => item.title === activeSkillCategory) ||
      dropdownOptions[0];

    const SelectedIcon = selectedOption.icon;

    return (
      <div className="lg:hidden">
        <div
          className={`rounded-[22px] border backdrop-blur-xl transition ${
            isDark
              ? "border-white/10 bg-white/[0.05] shadow-[0_12px_32px_rgba(0,0,0,0.34)]"
              : "border-black/10 bg-white/70 shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                  isDark ? "bg-white/10 text-white" : "bg-zinc-950 text-white"
                }`}
              >
                <SelectedIcon className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <div
                  className={`truncate text-sm font-semibold ${
                    isDark ? "text-white" : "text-zinc-950"
                  }`}
                >
                  {selectedOption.title}
                </div>
              </div>
            </div>

            <ChevronRight
              className={`h-4 w-4 shrink-0 transition ${
                isOpen ? "rotate-90" : "rotate-0"
              } ${isDark ? "text-white/75" : "text-zinc-500"}`}
            />
          </button>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className={`mx-3 mb-3 rounded-[18px] border backdrop-blur-xl ${
                    isDark
                      ? "border-white/10 bg-white/[0.04]"
                      : "border-black/8 bg-white/80"
                  }`}
                >
                  {dropdownOptions.map((option, index) => {
                    const Icon = option.icon;
                    const active = activeSkillCategory === option.title;

                    return (
                      <button
                        key={option.title}
                        type="button"
                        onClick={() => {
                          setActiveSkillCategory(option.title);
                          setIsOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                          index !== dropdownOptions.length - 1
                            ? isDark
                              ? "border-b border-white/6"
                              : "border-b border-black/6"
                            : ""
                        } ${
                          active
                            ? isDark
                              ? "bg-white/10 text-white"
                              : "bg-zinc-950 text-white"
                            : isDark
                            ? "text-white/82 hover:bg-white/6"
                            : "text-zinc-800 hover:bg-black/[0.03]"
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-white/12 text-white"
                              : isDark
                              ? "bg-white/8 text-white"
                              : "bg-zinc-100 text-zinc-800"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>

                        <span className="text-sm font-medium">{option.title}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  function SkillsSection({
    isDark,
    activeSkillCategory,
    setActiveSkillCategory,
    filteredSkills,
  }) {
    const activeCapability = capabilityCategories.find(
      (item) => item.title === activeSkillCategory
    );

    const activeDescription =
      activeSkillCategory === "All"
        ? "A curated view of the core tools I use across frontend systems, backend APIs, platform delivery, commerce, and AI product work."
        : activeCapability?.description || "";

    return (
      <section
        id="skills"
        className={`${isDark ? "bg-[#0a0a0d]" : "bg-[#f4f4f2]"} py-24`}
      >
        <div className="mx-auto grid max-w-7xl items-start gap-16 px-5 sm:px-6 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionTitle
                eyebrow="Skills"
                title="Technical Capabilities"
                description=""
                light={!isDark}
              />

              <div className="mt-6">
                <SkillCategoryDropdown
                  isDark={isDark}
                  activeSkillCategory={activeSkillCategory}
                  setActiveSkillCategory={setActiveSkillCategory}
                />
              </div>

              <div className="mt-6 hidden space-y-4 lg:block">
                <Reveal delay={0.01}>
                  <button
                    type="button"
                    onClick={() => setActiveSkillCategory("All")}
                    className={`group w-full rounded-[24px] border p-4 text-left transition ${
                      activeSkillCategory === "All"
                        ? isDark
                          ? "border-white/18 bg-white/10"
                          : "border-black/15 bg-white"
                        : isDark
                        ? "border-white/10 bg-white/6 hover:bg-white/8"
                        : "border-black/12 bg-[#fbf8f2] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-4">
                        <div
                          className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                            isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"
                          }`}
                        >
                          <Layers3 className="h-5 w-5" />
                        </div>
                        <div
                          className={`text-base font-semibold ${
                            isDark ? "text-white" : "text-zinc-950"
                          }`}
                        >
                          All
                        </div>
                      </div>
                      <ChevronRight
                        className={`mt-1 h-5 w-5 transition ${
                          activeSkillCategory === "All"
                            ? isDark
                              ? "text-white"
                              : "text-zinc-950"
                            : isDark
                            ? "text-white/45 group-hover:text-white"
                            : "text-zinc-400 group-hover:text-zinc-900"
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>

                {capabilityCategories.map((category, index) => {
                  const Icon = category.icon;
                  const active = activeSkillCategory === category.title;

                  return (
                    <Reveal delay={(index + 1) * 0.03} key={category.title}>
                      <button
                        type="button"
                        onClick={() => setActiveSkillCategory(category.title)}
                        className={`group w-full rounded-[24px] border p-4 text-left transition ${
                          active
                            ? isDark
                              ? "border-white/18 bg-white/10"
                              : "border-black/15 bg-white"
                            : isDark
                            ? "border-white/10 bg-white/6 hover:bg-white/8"
                            : "border-black/12 bg-[#fbf8f2] hover:bg-white"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4">
                            <div
                              className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                                isDark
                                  ? "bg-white text-zinc-950"
                                  : "bg-zinc-950 text-white"
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div
                              className={`text-base font-semibold ${
                                isDark ? "text-white" : "text-zinc-950"
                              }`}
                            >
                              {category.title}
                            </div>
                          </div>
                          <ChevronRight
                            className={`mt-1 h-5 w-5 transition ${
                              active
                                ? isDark
                                  ? "text-white"
                                  : "text-zinc-950"
                                : isDark
                                ? "text-white/45 group-hover:text-white"
                                : "text-zinc-400 group-hover:text-zinc-900"
                            }`}
                          />
                        </div>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div>
            <div
              className={`text-sm leading-8 ${
                isDark ? "text-white/65" : "text-zinc-600"
              }`}
            >
              {activeDescription}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-6 sm:mt-8 sm:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5">
              {filteredSkills.map((skill, index) => (
                <SkillTile
                  key={skill.name}
                  skill={skill}
                  index={index}
                  isDark={isDark}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

function CertificationCard({ certification, index, isDark }) {
  return (
    <Reveal delay={index * 0.04}>
      <div className={`rounded-[28px] border p-5 shadow-[0_16px_50px_rgba(15,23,42,0.06)] ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-white"}`}>
        <div className={`overflow-hidden rounded-[22px] border ${isDark ? "border-white/10 bg-white" : "border-black/8 bg-zinc-50"}`}>
          <img src={certification.image} alt={`${certification.title} badge`} className="h-[220px] w-full object-contain bg-white p-4" loading="lazy" decoding="async" />
        </div>
        <div className="mt-5 space-y-2">
          <div className={`text-base font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{certification.title}</div>
          <div className={`text-sm font-medium ${isDark ? "text-white/55" : "text-zinc-500"}`}>{certification.issuer}</div>
          <p className={`text-sm leading-7 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{certification.description}</p>
        </div>
      </div>
    </Reveal>
  );
}

function CertificationsSection({ isDark }) {
  return (
    <section id="certifications" className={`${isDark ? "border-y border-white/8 bg-white/[0.03]" : "border-y border-black/5 bg-white"} py-24`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionTitle eyebrow="Certifications" title="Professional Certifications" description="" light={!isDark} />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification, index) => (
            <CertificationCard key={certification.title} certification={certification} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}

// function ContactSection() {
//   return (
//     <section id="contact" className="relative overflow-hidden bg-[#050507] py-24 text-white">
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(163,230,53,0.12),transparent_24%)]" />
//       <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
//         <Reveal className="rounded-[34px] border border-white/10 bg-white/[0.04] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur">
//           <SectionEyebrow dark>Let's Work Together</SectionEyebrow>
//           <h2 className="mt-5 text-3xl font-semibold tracking-tight">Let’s build something scalable, modern, and high-impact</h2>
//           <p className="mt-5 max-w-md text-sm leading-8 text-white/65">Whether you need a SaaS platform, a headless website, a custom eCommerce solution, or AI-powered product features, I can help turn your vision into a reliable and high-performing digital product.</p>
//           <div className="mt-8 flex items-center gap-4 rounded-[28px] border border-white/10 bg-black/20 p-4">
//             <img src={images.photo} alt="Jacob Arevalo portrait" className="h-16 w-16 rounded-2xl object-cover" />
//             <div>
//               <div className="text-base font-semibold">Jacob Arevalo</div>
//               <div className="text-sm text-white/60">Senior Software Engineer</div>
//             </div>
//           </div>
//           <div className="mt-8 space-y-3 text-sm text-white/70">
//             {/* <div className="flex items-center gap-3 text-white/75">
//               <Mail className="h-4 w-4" />
//               Available for portfolio and product inquiries
//             </div> */}
//             <a href="https://github.com/Jacob-A11" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-white">
//               <Github className="h-4 w-4" />
//               github.com/Jacob-A11
//             </a>
//             {/* <div className="flex items-center gap-3 text-white/70">
//               <MapPin className="h-4 w-4" />
//               Remote-friendly collaboration
//             </div> */}
//           </div>
//         </Reveal>

//         <Reveal delay={0.08} className="rounded-[34px] border border-white/10 bg-white/[0.04] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur">
//           <div className="grid gap-5 sm:grid-cols-2">
//             <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
//               <div className="text-xs uppercase tracking-[0.2em] text-white/45">Focus areas</div>
//               <div className="mt-4 flex flex-wrap gap-2">
//                 {["SaaS", "Headless Web", "eCommerce", "Payments", "AI Features", "API Systems"].map((tag) => (
//                   <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">{tag}</span>
//                 ))}
//               </div>
//             </div>
//             <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
//               <div className="text-xs uppercase tracking-[0.2em] text-white/45">Core stack</div>
//               <div className="mt-4 space-y-3 text-sm text-white/75">
//                 <div>Next.js / React / TypeScript</div>
//                 <div>Python / Node.js / API delivery</div>
//                 <div>Commerce / CMS / platform integration</div>
//                 <div>Performance / SEO / scalable architecture</div>
//               </div>
//             </div>
//           </div>
//           <div className="mt-5 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
//             <div className="text-xs uppercase tracking-[0.2em] text-white/45">Featured summary</div>
//             <p className="mt-4 text-sm leading-8 text-white/70">I design and develop modern digital platforms where content, commerce, and application logic work together seamlessly. My background includes headless websites, high-performance eCommerce systems, and SaaS products shaped around product clarity and maintainable engineering.</p>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

function Footer({ isDark }) {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Top", href: "#top" },
  ];

  return (
    <footer
      id="contact"
      className={`border-t ${
        isDark
          ? "border-white/10 bg-[#050507] text-white"
          : "border-black/10 bg-white text-zinc-950"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <img
              src={images.photo}
              alt="Jacob Arevalo portrait"
              className="h-14 w-14 rounded-2xl object-cover"
            />
            <div>
              <div
                className={`text-base font-semibold ${
                  isDark ? "text-white" : "text-zinc-950"
                }`}
              >
                Jacob Arevalo
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-white/60" : "text-zinc-500"
                }`}
              >
                Senior Software Engineer
              </div>
              <div
                className={`mt-1 text-sm ${
                  isDark ? "text-white/60" : "text-zinc-500"
                }`}
              >
                Building scalable SaaS, commerce, and platform systems.
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <nav className="flex flex-wrap gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isDark
                      ? "border-white/10 bg-white/6 text-white hover:bg-white/10"
                      : "border-black/10 bg-white text-zinc-950 hover:bg-zinc-50"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/Jacob-A11"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  isDark
                    ? "border-white/10 bg-white/6 text-white hover:bg-white/10"
                    : "border-black/10 bg-zinc-950 text-white hover:bg-zinc-800"
                }`}
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>

              <a
                href="#work"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  isDark
                    ? "border-white/10 bg-white/6 text-white hover:bg-white/10"
                    : "border-black/10 bg-white text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                Selected Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div
              className={`text-sm ${
                isDark ? "text-white/45" : "text-zinc-500"
              }`}
            >
              © {new Date().getFullYear()} Jacob Arevalo. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ProjectModal({ project, imageIndex, setImageIndex, onClose, isDark }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[70] overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className={`relative mx-auto my-6 w-full max-w-6xl rounded-[34px] border p-6 shadow-2xl ${isDark ? "border-white/10 bg-[#0b0b0f] text-white" : "border-black/10 bg-[#f7f7f4] text-zinc-950"}`}
          >
            <button type="button" onClick={onClose} className={`absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full ${isDark ? "border border-white/10 bg-white/6 text-white" : "border border-black/10 bg-white text-zinc-900"}`}>
              <X className="h-4 w-4" />
            </button>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={`block overflow-hidden rounded-[28px] border ${isDark ? "border-white/10 bg-black/20" : "border-black/10 bg-white"}`}>
                  <img src={project.images[imageIndex]} alt={`${project.title} detail ${imageIndex + 1}`} className="h-[320px] w-full object-contain p-4 sm:h-[440px]" />
                </a>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.images.map((item, index) => (
                    <button
                      key={`${project.title}-${index}`}
                      type="button"
                      onClick={() => setImageIndex(index)}
                      className={`overflow-hidden rounded-2xl border p-1 ${imageIndex === index ? (isDark ? "border-white bg-white/10" : "border-zinc-950 bg-white") : isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-white"}`}
                    >
                      <img src={item} alt={`${project.title} thumbnail ${index + 1}`} className="h-16 w-24 object-contain bg-white/80" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6 pt-3">
                <div>
                  <SectionEyebrow dark={isDark}>Project Detail</SectionEyebrow>
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight">{project.title}</h3>
                  <p className={`mt-4 text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{project.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((tag) => (
                    <span key={tag} className={`rounded-full px-3 py-1 text-xs font-medium ${isDark ? "border border-white/10 bg-white/6 text-white/70" : "border border-black/10 bg-white text-zinc-600"}`}>{tag}</span>
                  ))}
                </div>
                <div className="grid gap-5">
                  <div>
                    <div className={`text-[11px] font-medium uppercase tracking-[0.2em] ${isDark ? "text-white/45" : "text-zinc-400"}`}>Challenge</div>
                    <p className={`mt-2 text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{project.problem}</p>
                  </div>
                  <div>
                    <div className={`text-[11px] font-medium uppercase tracking-[0.2em] ${isDark ? "text-white/45" : "text-zinc-400"}`}>Solution</div>
                    <p className={`mt-2 text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{project.changed}</p>
                  </div>
                  <div>
                    <div className={`text-[11px] font-medium uppercase tracking-[0.2em] ${isDark ? "text-white/45" : "text-zinc-400"}`}>Outcome</div>
                    <p className={`mt-2 text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>{project.outcome}</p>
                  </div>
                </div>
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                  Visit project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function PortfolioShowcase() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("portfolio-theme") || "dark";
  });
  const [activeProjectCategory, setActiveProjectCategory] = useState("All");
  const [activeSkillCategory, setActiveSkillCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  const isDark = theme === "dark";
  
  useload();

  useEffect(() => {
    runSmokeTests();
  }, []);

  

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || selectedProject ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen, selectedProject]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = "Jacob Arevalo | Senior Software Engineer Portfolio";
    const description = "Senior Software Engineer portfolio focused on SaaS, headless commerce, backend systems, frontend architecture, and AI-powered product work.";
    const url = "https://jacob-portfolio.site";
    const ogImage = images.photo;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", document.title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:site_name", "Jacob Arevalo Portfolio");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", document.title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);
    upsertMeta("name", "robots", "index,follow");
    upsertMeta("name", "theme-color", isDark ? "#070709" : "#f4f4f2");
    upsertLink("canonical", url);

    const ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Jacob Arevalo",
      jobTitle: "Senior Software Engineer",
      url,
      sameAs: ["https://github.com/Jacob-A11"],
      knowsAbout: ["Next.js", "Python", "Node.js", "React", "SaaS development", "eCommerce development", "API development"],
    };

    let script = document.getElementById("portfolio-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.id = "portfolio-jsonld";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld);
  }, [isDark]);

  const projectCategories = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap((item) => item.categories)))], []);
  const filteredProjects = useMemo(() => filterProjects(projects, activeProjectCategory), [activeProjectCategory]);
  const filteredSkills = useMemo(() => filterSkills(skills, activeSkillCategory), [activeSkillCategory]);

  const openProject = (project) => {
    setSelectedProject(project);
    setModalImageIndex(0);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div id="top" className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${isDark ? "bg-[#070709] text-white" : "bg-[#f4f4f2] text-zinc-950"}`}>
      <div
        className={`pointer-events-none fixed inset-0 -z-10 ${isDark ? "opacity-[0.08]" : "opacity-[0.18]"}`}
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? "rgba(255,255,255,0.24)" : "rgba(15,23,42,0.14)"} 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />
      <div className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] ${isDark ? "bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.12),transparent_34%),radial-gradient(circle_at_top_left,rgba(34,211,238,0.1),transparent_28%)]" : "bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.18),transparent_34%),radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_28%)]"}`} />

      <Header isDark={isDark} theme={theme} setTheme={setTheme} menuOpen={menuOpen} setMenuOpen={setMenuOpen} onLogoClick={scrollToTop} />

      <main className="pt-20">
        <HeroSection isDark={isDark} />
        <AboutSection isDark={isDark} />
        <WorkSection activeProjectCategory={activeProjectCategory} setActiveProjectCategory={setActiveProjectCategory} filteredProjects={filteredProjects} projectCategories={projectCategories} />
        <ServicesSection isDark={isDark} />
        <ExperienceSection isDark={isDark} />
        <SkillsSection isDark={isDark} activeSkillCategory={activeSkillCategory} setActiveSkillCategory={setActiveSkillCategory} filteredSkills={filteredSkills} />
        <CertificationsSection isDark={isDark} />
      </main>

      <Footer isDark={isDark} />

      <ProjectModal project={selectedProject} imageIndex={modalImageIndex} setImageIndex={setModalImageIndex} onClose={() => setSelectedProject(null)} isDark={isDark} />
    </div>
  );
}
