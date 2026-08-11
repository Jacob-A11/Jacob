import { useload } from "./hooks/useload";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Eye,
  Github,
  Globe,
  HeartPulse,
  Layers3,
  LayoutGrid,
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
  photo: "/assets/images/Gilbert-Judkins.webp",
  publicGoods: "/assets/images/public-goods.webp",
  publicGoods2: "/assets/images/public-goods-2.webp",
  publicGoods3: "/assets/images/public-goods-3.webp",
  loopReturns: "/assets/images/loop-returns.webp",
  loopReturns2: "/assets/images/loop-returns-2.webp",
  loopReturns3: "/assets/images/loop-returns-3.webp",
  asurint: "/assets/images/asurint.webp",
  asurint2: "/assets/images/asurint-2.webp",
  asurint3: "/assets/images/asurint-3.webp",
  enthought: "/assets/images/enthought.webp",
  enthought2: "/assets/images/enthought-2.webp",
  enthought3: "/assets/images/enthought-3.webp",
  rebolt: "/assets/images/rebolt.webp",
  rebolt2: "/assets/images/rebolt-2.webp",
  rebolt3: "/assets/images/rebolt-3.webp",
  navify: "/assets/images/navify.webp",
  navify2: "/assets/images/navify-2.webp",
  navify3: "/assets/images/navify-3.webp",
  takecost: "/assets/images/takecost.webp",
  takecost2: "/assets/images/takecost-2.webp",
  takecost3: "/assets/images/takecost-3.webp",
  totallyTotes: "/assets/images/totally-totes.webp",
  totallyTotes2: "/assets/images/totally-totes-2.webp",
  totallyTotes3: "/assets/images/totally-totes-3.webp",
};

const certificationImages = {
  nextjs: "/assets/certifications/nextjs.webp",
  python: "/assets/certifications/python.webp",
  react: "/assets/certifications/react.webp",
  node: "/assets/certifications/node.webp",
  aws: "/assets/certifications/aws-data-engineer.webp",
  // contentful: "/assets/certifications/contentful.webp",
  wordpress: "/assets/certifications/wordpress.webp",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

// const services = [
//   {
//     title: "SaaS Development",
//     description:
//       "Subscription products, dashboards, admin systems, and API-connected platforms built for long-term scale.",
//     icon: Rocket,
//   },
//   {
//     title: "Headless Website Development",
//     description:
//       "Modern content and marketing websites with strong CMS structure, clean rendering, and SEO-aware delivery.",
//     icon: Globe,
//   },
//   {
//     title: "eCommerce Engineering",
//     description:
//       "Storefronts, ordering flows, payments, delivery logic, and commerce experiences designed around usability and conversion.",
//     icon: ShoppingBag,
//   },
//   {
//     title: "Backend and API Development",
//     description:
//       "Backend services, integrations, and production-minded API delivery across modern stacks.",
//     icon: Server,
//   },
//   {
//     title: "Performance and SEO Optimization",
//     description:
//       "Core Web Vitals, metadata strategy, rendering choices, and technical improvements that support discoverability and speed.",
//     icon: Zap,
//   },
//   {
//     title: "AI-Powered Features",
//     description:
//       "Practical AI product features for workflow assistance, search, automation, and smarter customer experiences.",
//     icon: BrainCircuit,
//   },
// ];

const whatIDo = [
  {
    title: "Full-Stack Product Development",
    body:
      "I build modern applications that connect polished frontend systems with dependable backend architecture, with a strong focus on product quality, maintainability, and long-term usability.",
  },
  {
    title: "SaaS Platform Delivery",
    body:
      "I develop subscription-based products, dashboards, and operational tools with authentication, billing, analytics, and workflow support built for real business use.",
  },
  {
    title: "Headless Architecture and Commerce Systems",
    body:
      "I design and build headless systems using WordPress, Sanity, and Contentful, connecting frontend experiences with commerce flows for product discovery, checkout, payment, and operational workflows while keeping performance high.",
  },
  {
    title: "AI and Search Features",
    body:
      "I build practical AI-powered experiences for search, workflow assistance, automation, and smarter product interactions using modern LLM integrations and structured data systems.",
  },
];

const projects = [
  {
    title: "Asurint",
    live: "https://asurint.com/",
    image: images.asurint,
    images: [images.asurint, images.asurint2, images.asurint3],
    categories: ["Enterprise", "SaaS"],
    problem:
      "The site needed to explain a broad compliance-heavy screening platform without overwhelming users or weakening technical SEO and performance.",
    changed:
      "I strengthened information architecture, improved CTA structure, supported clearer content delivery, and pushed the experience toward better accessibility and frontend performance.",
    stack: ["Next.js", "React", "Sanity", "GSAP", "Tailwind CSS", "Salesforce CRM", "Vercel"],
    outcome:
      "The platform read more clearly, supported stronger discoverability, and presented a technically complex product in a more convincing and usable way.",
    summary: "Enterprise platform work focused on clearer product communication, stronger structure, and performance-minded delivery.",
    accent: "from-sky-400/30 via-cyan-300/8 to-slate-950/90",
    imagePosition: "center top",
    galleryFit: "contain",
  },
  {
    title: "Enthought",
    live: "https://www.enthought.com/",
    image: images.enthought,
    images: [images.enthought, images.enthought2, images.enthought3],
    categories: ["Enterprise", "B2B", "AI"],
    problem:
      "The product story needed a better bridge between marketing pages and deeper technical documentation for R&D-oriented buyers.",
    changed:
      "I supported a cleaner marketing-to-docs journey, stronger metadata structure, and better performance-minded content delivery.",
    stack: ["Next.js", "FastAPI", "Sanity", "MDX", "Analytics", "SEO"],
    outcome:
      "The experience became easier to navigate and more coherent for technical decision-makers evaluating the platform.",
    summary: "A more connected content journey with stronger structure, metadata, and performance-aware delivery.",
    accent: "from-cyan-300/25 via-blue-400/10 to-slate-950/90",
    imagePosition: "center top",
    galleryFit: "contain",
  },
  {
    title: "Public Goods",
    live: "https://www.publicgoods.com/",
    image: images.publicGoods,
    images: [images.publicGoods, images.publicGoods2, images.publicGoods3],
    categories: ["eCommerce"],
    problem:
      "The storefront needed to preserve a minimalist premium brand feel while still supporting product discovery and shopping clarity at scale.",
    changed:
      "I refined layout rhythm, category flow, and browsing clarity so the experience stayed visually clean while improving how shoppers moved through the catalog.",
    stack: ["React", "Next.js", "Frontend Architecture", "Brand Systems", "Commerce UX"],
    outcome:
      "The experience better balanced brand polish with usability and supported a cleaner path through products.",
    summary: "Minimalist commerce UX refined through better category flow, browsing clarity, and stronger brand-to-usability alignment.",
    accent: "from-amber-100/20 via-stone-200/10 to-zinc-950/95",
    imagePosition: "center top",
    galleryFit: "contain",
  },
  {
  title: "TakeCost",
  live: "https://takecost.com/",
  image: images.takecost,
  images: [images.takecost, images.takecost2, images.takecost3],
  categories: ["SaaS", "B2B", "AI"],
  problem:
    "Construction takeoff and estimating workflows can be slow, fragmented, and overly dependent on desktop-first tools that create friction for contractors and estimators.",
  changed:
    "The product experience centers on a browser-first workflow with faster drawing review, automatic scaling, estimate generation, proposal output, and AI-assisted takeoff support.",
  stack: ["Cloud App", "Takeoff Workflows", "Estimate Builder", "Proposal Builder", "AutoScale", "AutoTake AI"],
  outcome:
    "The platform presents a clearer path from drawing upload to measurement, estimate creation, and proposal delivery for contractors and preconstruction teams.",
  summary:
    "Construction SaaS positioned around faster takeoffs, cleaner estimating workflows, and AI-assisted bidding efficiency.",
  accent: "from-sky-300/20 via-blue-400/10 to-slate-950/95",
  imagePosition: "center top",
  galleryFit: "contain",
  },
  {
    title: "Totally Totes Moving Boxes",
    live: "https://www.totallytotesmovingboxesdfw.com/",
    image: images.totallyTotes,
    images: [images.totallyTotes, images.totallyTotes2, images.totallyTotes3],
    categories: ["eCommerce"],
    problem:
      "The ordering experience needed to feel more trustworthy and easier to complete for a real delivery-based moving-box rental workflow.",
    changed:
      "I improved flow clarity around service selection, location-aware ordering, and checkout behavior so the product felt more polished and conversion-focused.",
    stack: ["WordPress", "MySQL", "Stripe", "Google Maps"],
    outcome:
      "The site supported a clearer path to purchase and presented the business as a more reliable and modern service experience.",
    summary: "A local commerce flow refined through better service clarity, checkout structure, and operational usability.",
    accent: "from-emerald-300/20 via-teal-300/10 to-[#032b2b]/95",
    imagePosition: "center top",
    galleryFit: "contain",
  },
  {
    title: "Rebolt",
    live: "https://www.rebolt.ai/",
    image: images.rebolt,
    images: [images.rebolt, images.rebolt2, images.rebolt3],
    categories: ["AI", "SaaS", "B2B"],
    problem:
      "The product needed a clearer and more credible way to present AI capabilities so it felt like a real business tool rather than a vague concept.",
    changed:
      "I helped sharpen product hierarchy, use-case framing, and overall platform presentation so the experience felt more grounded and enterprise-ready.",
    stack: ["React", "Next.js", "Tailwind CSS", "Vercel", "PWA", "Sentry", "Python"],
    outcome:
      "The site communicated value more directly and made the product easier to evaluate as a serious SaaS offering.",
    summary: "AI product positioning improved through better hierarchy, clearer use cases, and stronger product credibility.",
    accent: "from-sky-300/20 via-indigo-400/10 to-zinc-950/95",
    imagePosition: "center top",
    galleryFit: "contain",
  },
  {
    title: "navify by Roche",
    live: "https://navify.roche.com/",
    image: images.navify,
    images: [images.navify, images.navify2, images.navify3],
    categories: ["Healthcare", "Enterprise", "SaaS", "B2B"],
    problem:
      "The platform needed clearer navigation and hierarchy across multiple digital healthcare solutions and product areas.",
    changed:
      "I supported a more unified experience by simplifying structure, improving discoverability, and helping the system feel easier to understand across solution categories.",
    stack: ["React", "Next.js", "FastAPI", "Accessibility", "Enterprise UX"],
    outcome:
      "The platform presented a more coherent product story and reduced friction in how users explored the solution ecosystem.",
    summary: "Healthcare platform UX strengthened through cleaner navigation, stronger structure, and more unified discovery paths.",
    accent: "from-emerald-300/20 via-cyan-300/10 to-slate-950/95",
    imagePosition: "center top",
    galleryFit: "contain",
  },
  {
    title: "Loop Returns",
    live: "https://www.loopreturns.com/",
    image: images.loopReturns,
    images: [images.loopReturns, images.loopReturns2, images.loopReturns3],
    categories: ["SaaS", "B2B", "eCommerce"],
    problem:
      "Returns and post-purchase operations are inherently complex, and the product needed to feel intuitive and commercially valuable rather than heavy or overly technical.",
    changed:
      "I helped reframe the experience around clearer workflows, stronger feature grouping, and a more adoption-friendly product story for ecommerce brands.",
    stack: ["React", "Next.js", "AWS", "Vercel", "eCommerce UX"],
    outcome:
      "The platform became easier to evaluate and felt more approachable despite the operational depth of the product.",
    summary: "A complex operational product translated into a clearer SaaS experience with stronger workflow communication.",
    accent: "from-blue-300/20 via-cyan-300/10 to-slate-950/95",
    imagePosition: "center top",
    galleryFit: "contain",
  },
];

const showcaseProjectTitles = ["Public Goods", "Asurint", "Rebolt", "navify by Roche", "Loop Returns", "TakeCost"];

const employmentHistory = [
  {
    company: "BlueWave Technologies",
    role: "Senior Software Engineer",
    period: "Mar 2023 — Aug 2025",
    body:
      "Led the development of modern eCommerce and SaaS-oriented platforms using Next.js, Python, and API-first architecture. Built scalable systems that unified product, content, and operational workflows across platforms such as WordPress, Sanity.io, and Shopify.",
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
  { name: "React", category: "Frontend Systems", icon: SiReact },
  { name: "Next.js", category: "Frontend Systems", icon: SiNextdotjs },
  { name: "JavaScript", category: "Frontend Systems", icon: SiJavascript },
  { name: "TypeScript", category: "Frontend Systems", icon: SiTypescript },

  { name: "Node.js", category: "Backend and APIs", icon: SiNodedotjs },
  { name: "Python", category: "Backend and APIs", icon: SiPython },
  { name: "Django", category: "Backend and APIs", icon: SiDjango },
  { name: "FastAPI", category: "Backend and APIs", icon: SiFastapi },
  { name: "REST API", category: "Backend and APIs", icon: SiSwagger },
  { name: "Supabase", category: "Backend and APIs", icon: SiSupabase },
  { name: "Redis", category: "Backend and APIs", icon: SiRedis },
  { name: "GraphQL", category: "Backend and APIs", icon: SiGraphql },
  { name: "PostgreSQL", category: "Backend and APIs", icon: SiPostgresql },

  { name: "Docker", category: "Platform and Delivery", icon: SiDocker },
  { name: "AWS", category: "Platform and Delivery", icon: Cloud },
  { name: "Vercel", category: "Platform and Delivery", icon: SiVercel },

  { name: "Stripe", category: "Commerce and Content", icon: SiStripe },
  { name: "WordPress", category: "Commerce and Content", icon: SiWordpress },
  { name: "Sanity", category: "Commerce and Content", icon: SiSanity },

  { name: "OpenAI", category: "AI and Search", icon: SiOpenai },
  { name: "Cursor", category: "AI and Search", icon: Wrench },
  { name: "RAG", category: "AI and Search", icon: BrainCircuit },
  { name: "Vector Search", category: "AI and Search", icon: Database },
  { name: "LLM Integration", category: "AI and Search", icon: Workflow },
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
  },
  {
    title: "Python Developer Certification",
    issuer: "CancanIT",
    image: certificationImages.python,
  },
  {
    title: "Front-end Development with React",
    issuer: "IBM / Coursera",
    image: certificationImages.react,
  },
  {
    title: "Node.js Services Developer",
    issuer: "OpenJS",
    image: certificationImages.node,
  },
  // {
  //   title: "Contentful Verified Skill",
  //   issuer: "Contentful",
  //   image: certificationImages.contentful,
  // },
  {
    title: "Developer Certification in WordPress",
    issuer: "CancanIT",
    image: certificationImages.wordpress,
  },
];


const projectCategoryIcons = {
  All: LayoutGrid,
  Enterprise: BriefcaseBusiness,
  SaaS: Layers3,
  B2B: Workflow,
  AI: BrainCircuit,
  eCommerce: ShoppingBag,
  Healthcare: HeartPulse,
};

function ProjectCategoryIcon({ category, className = "h-3.5 w-3.5" }) {
  const Icon = projectCategoryIcons[category] || LayoutGrid;
  return <Icon className={className} aria-hidden="true" />;
}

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
              <div className={`text-sm font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>Gilbert Judkins</div>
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
              Gilbert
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
          <a href="https://github.com/Gilbert-J11" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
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
              <img src={images.photo} alt="Portrait of Gilbert Judkins" className="h-full w-full object-cover" loading="eager" />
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
            description="I'm a software engineer focused on building modern digital products that combine thoughtful user experience with scalable backend systems. My work spans SaaS platforms, commerce experiences, headless content systems, and AI-powered product features that improve search, automation, and operational efficiency."
            light={!isDark}
          />
          <p className={`max-w-xl text-sm leading-8 ${isDark ? "text-white/68" : "text-zinc-600"}`}>
            My approach combines product thinking, performance awareness, and maintainable engineering practices. I care about building systems that are fast, reliable, and practical to evolve over time, whether that means shaping clean APIs, improving delivery workflows, or integrating AI in ways that solve real business problems.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={`rounded-[26px] border p-5 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f6f6f4]"}`}>
              <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className={`font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>API-first systems</h3>
              <p className={`mt-2 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>Clean architecture across frontend, backend, payments, content, data flows, and operational workflows.</p>
            </div>
            <div className={`rounded-[26px] border p-5 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-[#f6f6f4]"}`}>
              <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
                <Database className="h-5 w-5" />
              </div>
              <h3 className={`font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>Scalable delivery</h3>
              <p className={`mt-2 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>Backend services, caching, infrastructure, and deployment decisions built for stable production growth.</p>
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

function ProjectShowcaseCard({ project, layout, onOpen }) {
  return (
    <article
      className={`${layout.wrapper} group relative isolate overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-[0_30px_100px_rgba(0,0,0,0.48)] transition duration-500 hover:-translate-y-3 hover:rotate-0 hover:shadow-[0_45px_120px_rgba(0,0,0,0.58)] ${layout.height}`}
    >
      <img
        src={project.image}
        alt={`${project.title} cover`}
        className="absolute inset-0 block h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        style={{ objectPosition: project.imagePosition || "center top" }}
        loading="lazy"
        decoding="async"
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${project.accent}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,5,9,0.12)_0%,rgba(4,5,9,0.24)_34%,rgba(4,5,9,0.88)_100%)]" />

      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.categories.slice(0, 2).map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-white/80 backdrop-blur-sm">
                <ProjectCategoryIcon category={tag} className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm transition hover:bg-black/40"
          >
            Live
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="space-y-3">
          <div className="max-w-[92%]">
            <h3 className="text-2xl font-semibold text-white sm:text-[1.75rem]">{project.title}</h3>
            <p className="mt-3 max-w-[28rem] text-sm leading-7 text-white/70">{project.summary}</p>
          </div>
          <div className="flex items-center justify-between gap-4 text-[12px] uppercase tracking-[0.18em] text-white/52">
            <span>{project.images.length} visuals</span>
            <span className="text-white/68">View details</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="pointer-events-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:scale-105 hover:bg-black/40"
          aria-label={`View details for ${project.title}`}
        >
          <Eye className="h-5 w-5" />
        </button>
      </div>
    </article>
  );
}

function ProjectCatalogCard({ project, index, onOpen }) {
  return (
    <article className="group relative isolate overflow-hidden rounded-[30px] border border-white/10 bg-[#050507] shadow-[0_20px_80px_rgba(0,0,0,0.34)] transition duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_32px_90px_rgba(0,0,0,0.42)] [transform:translateZ(0)]">
      <div className="relative aspect-[1.18/1] overflow-hidden bg-[#050507] leading-none">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="absolute inset-0 block h-full w-full object-cover object-top"
          style={{ objectPosition: project.imagePosition || "center top" }}
          loading="lazy"
          decoding="async"
        />
        <div className={`absolute inset-0 bg-gradient-to-b ${project.accent}`} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,10,0.08)_0%,rgba(3,5,10,0.14)_46%,rgba(3,5,10,0.78)_100%)]" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {project.categories.slice(0, 2).map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-white/75 backdrop-blur-sm">
                <ProjectCategoryIcon category={tag} className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white/80 opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100 hover:scale-105"
            aria-label={`View details for ${project.title}`}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative space-y-5 bg-[#050507] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/68">{project.summary}</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/56">
            0{index + 1}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-4">
          <div className="text-[12px] uppercase tracking-[0.18em] text-white/46">{project.images.length} images</div>
          <div className="flex items-center gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/80 transition hover:bg-white/[0.08]"
            >
              Live
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 transition hover:translate-x-0.5"
            >
              Details
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}


function WorkSection({ activeProjectCategory, setActiveProjectCategory, filteredProjects, projectCategories, onOpenProject }) {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleProjects = useMemo(
    () => (showAllProjects ? filteredProjects : filteredProjects.slice(0, 3)),
    [filteredProjects, showAllProjects]
  );

  const canToggleProjects = filteredProjects.length > 3;

  const handleCategoryClick = (category) => {
    setActiveProjectCategory(category);
    setShowAllProjects(false);
  };

  const handleToggleProjects = () => {
    setShowAllProjects((current) => !current);
  };

  return (
    <section id="work" className="relative overflow-hidden bg-[#050507] py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.12),transparent_26%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)", backgroundSize: "26px 26px" }} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionTitle
            light={false}
            eyebrow="Selected Work"
            title="Portfolio"
          />
        </Reveal>

        <Reveal delay={0.04} className="mt-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-3">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${activeProjectCategory === category ? "bg-white text-zinc-950" : "border border-white/10 bg-white/6 text-white/72 hover:bg-white/10"}`}
                >
                  <ProjectCategoryIcon category={category} className="h-3.5 w-3.5" />
                  {category}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-start xl:justify-end">
              <div className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/46">
                {filteredProjects.length} project{filteredProjects.length > 1 ? "s" : ""}
              </div>
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={`catalog-layout-${activeProjectCategory}-${showAllProjects ? 'expanded' : 'collapsed'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14"
          >
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <ProjectCatalogCard key={project.title} project={project} index={index} onOpen={onOpenProject} />
              ))}
            </div>

            {canToggleProjects ? (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={handleToggleProjects}
                  className="inline-flex min-w-[168px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:-translate-y-0.5"
                >
                  {showAllProjects ? "View Less" : "View More"}
                </button>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// function ServicesSection({ isDark }) {
//   return (
//     <section className={`${isDark ? "bg-[#0a0a0d]" : "bg-[#f4f4f2]"} py-24`}>
//       <div className="mx-auto max-w-7xl px-5 sm:px-6">
//         <Reveal>
//           <SectionTitle eyebrow="Services" title="What I can build for your business" description="From headless websites to SaaS platforms and API-backed workflows, I build systems that are modern, scalable, and ready for real production use." light={!isDark} />
//         </Reveal>
//         <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
//           {services.map((item, index) => {
//             const Icon = item.icon;
//             return (
//               <Reveal delay={index * 0.04} key={item.title}>
//                 <div className={`h-full rounded-[28px] border p-6 shadow-[0_16px_60px_rgba(15,23,42,0.06)] transition-transform duration-300 hover:-translate-y-1 ${isDark ? "border-white/10 bg-white/6" : "border-black/10 bg-white"}`}>
//                   <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}>
//                     <Icon className="h-5 w-5" />
//                   </div>
//                   <h3 className={`text-base font-semibold ${isDark ? "text-white" : "text-zinc-950"}`}>{item.title}</h3>
//                   <p className={`mt-3 text-sm leading-7 ${isDark ? "text-white/65" : "text-zinc-600"}`}>{item.description}</p>
//                 </div>
//               </Reveal>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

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

function CertificationCard({ certification, isDark }) {
  return (
    <article
      className={`group relative w-[272px] shrink-0 overflow-hidden rounded-[28px] border p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition duration-300 sm:w-[308px] ${
        isDark ? "border-white/10 bg-white/[0.05] hover:bg-white/[0.07]" : "border-black/10 bg-white hover:bg-zinc-50"
      }`}
      data-cert-card
    >
      <div className={`overflow-hidden rounded-[22px] border ${isDark ? "border-white/10 bg-white" : "border-black/8 bg-zinc-50"}`}>
        <img
          src={certification.image}
          alt={`${certification.title} badge`}
          className="h-[180px] w-full object-contain bg-white p-4 transition duration-500 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="mt-4 space-y-2">
        <div className={`min-h-[3rem] text-sm font-semibold leading-6 sm:text-[15px] ${isDark ? "text-white" : "text-zinc-950"}`}>{certification.title}</div>
        <div className={`text-xs font-medium uppercase tracking-[0.18em] ${isDark ? "text-white/45" : "text-zinc-500"}`}>{certification.issuer}</div>
      </div>
    </article>
  );
}

function CertificationsSection({ isDark }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const resizeTimeoutRef = useRef(null);
  const autoFrameRef = useRef(null);
  const manualFrameRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchDeltaRef = useRef(0);
  const strideRef = useRef(0);
  const cycleWidthRef = useRef(0);
  const currentXRef = useRef(0);
  const pauseRef = useRef(false);
  const manualAnimatingRef = useRef(false);
  const [showControls, setShowControls] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const loopedCertifications = useMemo(() => [...certifications, ...certifications, ...certifications], []);
  const originalCount = certifications.length;

  const modulo = (value, divisor) => ((value % divisor) + divisor) % divisor;

  const getNormalizedOffset = (position = currentXRef.current) => {
    const cycleWidth = cycleWidthRef.current;
    if (!cycleWidth) return 0;
    return modulo(-position - cycleWidth, cycleWidth);
  };

  const normalizeX = (position) => {
    const cycleWidth = cycleWidthRef.current;
    if (!cycleWidth) return position;

    let nextPosition = position;
    while (nextPosition <= -cycleWidth * 2) nextPosition += cycleWidth;
    while (nextPosition > -cycleWidth) nextPosition -= cycleWidth;
    return nextPosition;
  };

  const updateActiveCertification = (position = currentXRef.current) => {
    const stride = strideRef.current;
    if (!stride || !originalCount) return;

    const nextIndex = Math.round(getNormalizedOffset(position) / stride) % originalCount;
    setActiveIndex(nextIndex);
  };

  const applyTrackPosition = (position) => {
    const track = trackRef.current;
    if (!track) return;

    const nextPosition = normalizeX(position);
    currentXRef.current = nextPosition;
    track.style.transform = `translate3d(${nextPosition}px, 0, 0)`;
    updateActiveCertification(nextPosition);
  };

  const stopAutoFlow = () => {
    if (autoFrameRef.current) {
      window.cancelAnimationFrame(autoFrameRef.current);
      autoFrameRef.current = null;
    }
  };

  const stopManualAnimation = () => {
    if (manualFrameRef.current) {
      window.cancelAnimationFrame(manualFrameRef.current);
      manualFrameRef.current = null;
    }
    manualAnimatingRef.current = false;
  };

  const startAutoFlow = () => {
    const track = trackRef.current;
    if (!track || !strideRef.current || !cycleWidthRef.current || autoFrameRef.current) return;

    const speed = 22;
    let previousTimestamp = null;

    const tick = (timestamp) => {
      if (previousTimestamp == null) previousTimestamp = timestamp;
      const deltaSeconds = (timestamp - previousTimestamp) / 1000;
      previousTimestamp = timestamp;

      if (!pauseRef.current && !manualAnimatingRef.current) {
        applyTrackPosition(currentXRef.current - speed * deltaSeconds);
      }

      autoFrameRef.current = window.requestAnimationFrame(tick);
    };

    autoFrameRef.current = window.requestAnimationFrame(tick);
  };

  const animateTrackTo = (targetPosition) => {
    stopManualAnimation();
    manualAnimatingRef.current = true;

    const startPosition = currentXRef.current;
    const duration = 420;
    let startTimestamp = null;
    const easeOut = (value) => 1 - Math.pow(1 - value, 3);

    const step = (timestamp) => {
      if (startTimestamp == null) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = easeOut(progress);

      applyTrackPosition(startPosition + (targetPosition - startPosition) * eased);

      if (progress < 1) {
        manualFrameRef.current = window.requestAnimationFrame(step);
      } else {
        manualFrameRef.current = null;
        manualAnimatingRef.current = false;
        applyTrackPosition(targetPosition);
      }
    };

    manualFrameRef.current = window.requestAnimationFrame(step);
  };

  const jumpToIndex = (targetIndex) => {
    const stride = strideRef.current;
    const cycleWidth = cycleWidthRef.current;
    if (!stride || !cycleWidth || !originalCount) return;

    const normalizedIndex = modulo(targetIndex, originalCount);
    const basePosition = -cycleWidth - normalizedIndex * stride;
    const candidates = [basePosition - cycleWidth, basePosition, basePosition + cycleWidth];
    const closestPosition = candidates.reduce((closest, candidate) => {
      return Math.abs(candidate - currentXRef.current) < Math.abs(closest - currentXRef.current) ? candidate : closest;
    }, candidates[0]);

    animateTrackTo(closestPosition);
  };

  const nudgeCertificationTrack = (direction) => {
    const stride = strideRef.current;
    if (!stride || !originalCount) return;

    const currentIndex = Math.round(getNormalizedOffset() / stride) % originalCount;
    const targetIndex = modulo(currentIndex + direction, originalCount);
    jumpToIndex(targetIndex);
  };

  const measureTrack = () => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.querySelectorAll("[data-cert-card]");
    if (cards.length < 2) return;

    const firstCard = cards[0];
    const secondCard = cards[1];
    const nextStride = secondCard
      ? secondCard.offsetLeft - firstCard.offsetLeft
      : firstCard.offsetWidth + 20;

    if (!nextStride) return;

    const previousCycleWidth = cycleWidthRef.current;
    const previousOffset = previousCycleWidth ? getNormalizedOffset() : 0;

    strideRef.current = nextStride;
    cycleWidthRef.current = nextStride * originalCount;

    const nextPosition = -cycleWidthRef.current - previousOffset;
    applyTrackPosition(nextPosition);
  };

  useEffect(() => {
    pauseRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    measureTrack();

    const handleResize = () => {
      if (resizeTimeoutRef.current) window.clearTimeout(resizeTimeoutRef.current);
      resizeTimeoutRef.current = window.setTimeout(() => {
        measureTrack();
      }, 80);
    };

    window.addEventListener("resize", handleResize);

    if (typeof ResizeObserver !== "undefined" && viewportRef.current) {
      const observer = new ResizeObserver(() => handleResize());
      observer.observe(viewportRef.current);
      viewportRef.current._certObserver = observer;
    }

    startAutoFlow();

    return () => {
      stopAutoFlow();
      stopManualAnimation();
      if (resizeTimeoutRef.current) window.clearTimeout(resizeTimeoutRef.current);
      window.removeEventListener("resize", handleResize);
      if (viewportRef.current?._certObserver) {
        viewportRef.current._certObserver.disconnect();
        delete viewportRef.current._certObserver;
      }
    };
  }, []);

  const pauseCarousel = () => {
    setShowControls(true);
    setIsPaused(true);
  };

  const resumeCarousel = () => {
    setShowControls(false);
    setIsPaused(false);
  };

  const handleBlurWithin = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    resumeCarousel();
  };

  const handleTouchStart = (event) => {
    if (!event.touches?.length) return;
    pauseCarousel();
    touchStartXRef.current = event.touches[0].clientX;
    touchDeltaRef.current = 0;
  };

  const handleTouchMove = (event) => {
    if (!event.touches?.length || touchStartXRef.current == null) return;
    touchDeltaRef.current = event.touches[0].clientX - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current == null) return;

    const delta = touchDeltaRef.current;
    touchStartXRef.current = null;
    touchDeltaRef.current = 0;

    if (Math.abs(delta) > 40) {
      nudgeCertificationTrack(delta < 0 ? 1 : -1);
    }

    resumeCarousel();
  };

  const edgeFadeClass = isDark
    ? "from-[#09090c] via-[#09090c]/88 to-transparent"
    : "from-white via-white/88 to-transparent";

  return (
    <section id="certifications" className={`${isDark ? "border-y border-white/8 bg-white/[0.03]" : "border-y border-black/5 bg-white"} py-24`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionTitle eyebrow="Certifications" title="Professional Certifications" light={!isDark} />
        </Reveal>

        <div
          className="relative mt-14"
          onMouseEnter={pauseCarousel}
          onMouseLeave={resumeCarousel}
          onFocusCapture={pauseCarousel}
          onBlurCapture={handleBlurWithin}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className={`pointer-events-none absolute inset-y-0 left-0 z-[2] hidden w-20 bg-gradient-to-r sm:block ${edgeFadeClass}`} />
          <div className={`pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-20 bg-gradient-to-l sm:block ${edgeFadeClass}`} />

          <motion.div
            animate={{ opacity: showControls ? 1 : 0, scale: showControls ? 1 : 0.94, x: showControls ? 0 : -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-3 top-1/2 z-[3] hidden -translate-y-1/2 sm:block"
          >
            <button
              type="button"
              onClick={() => nudgeCertificationTrack(-1)}
              className={`pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/16 bg-black/58 text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-black/72 ${showControls ? "" : "pointer-events-none", isDark ? "text-white": "text-zinc-950"}`}
              aria-label="Show previous certification"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div
            animate={{ opacity: showControls ? 1 : 0, scale: showControls ? 1 : 0.94, x: showControls ? 0 : 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-3 top-1/2 z-[3] hidden -translate-y-1/2 sm:block"
          >
            <button
              type="button"
              onClick={() => nudgeCertificationTrack(1)}
              className={`pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/16 bg-black/58 text-white shadow-[0_14px_34px_rgba(0,0,0,0.34)] backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-black/72 ${showControls ? "" : "pointer-events-none", isDark ? "text-white": "text-zinc-950"}`}
              aria-label="Show next certification"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>

          <div ref={viewportRef} className="overflow-hidden px-0 pb-2 pt-2 sm:px-8">
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-5 will-change-transform"
              style={{ transform: "translate3d(0,0,0)" }}
            >
              {loopedCertifications.map((certification, index) => (
                <CertificationCard
                  key={`${certification.title}-${index}`}
                  certification={certification}
                  isDark={isDark}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => nudgeCertificationTrack(-1)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition sm:hidden ${isDark ? "border-white/10 bg-white/[0.06] text-white" : "border-black/10 bg-black/[0.04] text-zinc-950"}`}
              aria-label="Show previous certification"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 backdrop-blur-md ${isDark ? "border-white/10 bg-white/[0.06]" : "border-black/10 bg-black/[0.04]"}`}>
              {certifications.map((certification, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={certification.title}
                    type="button"
                    onClick={() => jumpToIndex(index)}
                    className={`rounded-full transition ${
                      isActive
                        ? isDark
                          ? "h-2.5 w-2.5 bg-white sm:h-3 sm:w-3"
                          : "h-2.5 w-2.5 bg-zinc-950 sm:h-3 sm:w-3"
                        : isDark
                        ? "h-2 w-2 bg-white/35 hover:bg-white/55"
                        : "h-2 w-2 bg-zinc-400/45 hover:bg-zinc-500/75"
                    }`}
                    aria-label={`Show ${certification.title}`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => nudgeCertificationTrack(1)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition sm:hidden ${isDark ? "border-white/10 bg-white/[0.06] text-white" : "border-black/10 bg-black/[0.04] text-zinc-950"}`}
              aria-label="Show next certification"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ isDark }) {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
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
              alt="Gilbert Judkins portrait"
              className="h-14 w-14 rounded-2xl object-cover"
            />
            <div>
              <div
                className={`text-base font-semibold ${
                  isDark ? "text-white" : "text-zinc-950"
                }`}
              >
                Gilbert Judkins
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

          <div className="flex flex-col gap-5 lg:items-end">
            <div className="flex w-full flex-col gap-4 lg:items-end">
              <div className="flex w-full items-center justify-between gap-3 lg:w-auto lg:min-w">
                <nav className="flex flex-wrap items-center gap-3">
                  {navLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`group relative text-sm font-medium transition ${
                        isDark ? "text-white/72 hover:text-white" : "text-zinc-700 hover:text-zinc-950"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-0 -bottom-1 h-px origin-left scale-x-100 transition duration-300 ${
                          isDark ? "bg-white/40 group-hover:bg-white" : "bg-zinc-400 group-hover:bg-zinc-950"
                        }`}
                      />
                    </a>
                  ))}
                </nav>

                <a
                  href="#top"
                  aria-label="Back to top"
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center transition ${
                    isDark ? "text-white/68 hover:text-white" : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  <ArrowUpToLine className="h-5 w-5" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/Gilbert-J11"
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
            </div>

            <div
              className={`text-sm ${
                isDark ? "text-white/45" : "text-zinc-500"
              }`}
            >
              © {new Date().getFullYear()} Gilbert Judkins. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


function ProjectModal({ project, imageIndex, setImageIndex, onClose, isDark }) {
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        setImageIndex((current) => (current + 1) % project.images.length);
      }
      if (event.key === "ArrowLeft") {
        setImageIndex((current) => (current - 1 + project.images.length) % project.images.length);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [project, onClose, setImageIndex]);

  useEffect(() => {
    if (!project) return undefined;
    if (isCarouselPaused || project.images.length <= 1) return undefined;

    const interval = window.setInterval(() => {
      setImageIndex((current) => (current + 1) % project.images.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [project, isCarouselPaused, setImageIndex]);

  useEffect(() => {
    if (!project) {
      setIsCarouselPaused(false);
    }
  }, [project]);

  const showPreviousImage = () => {
    if (!project) return;
    setImageIndex((current) => (current - 1 + project.images.length) % project.images.length);
  };

  const showNextImage = () => {
    if (!project) return;
    setImageIndex((current) => (current + 1) % project.images.length);
  };

  const carouselControlButton =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-black/45 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:bg-black/60";

  const renderCarouselControls = (mobile = false) => (
    <>
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 right-0 z-[2] ${mobile ? "opacity-100" : "opacity-0 transition duration-300 group-hover/carousel:opacity-100 group-focus-within/carousel:opacity-100"}`}
      >
        <div className="flex h-full items-center justify-between px-3 sm:px-4">
          <button
            type="button"
            onClick={showPreviousImage}
            className={`pointer-events-auto ${carouselControlButton}`}
            aria-label={`Show previous ${project.title} image`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={showNextImage}
            className={`pointer-events-auto ${carouselControlButton}`}
            aria-label={`Show next ${project.title} image`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-4 z-[2] flex justify-center px-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/42 px-3 py-2 backdrop-blur-md">
          {project.images.map((item, index) => {
            const isActive = imageIndex === index;
            return (
              <button
                key={`${project.title}-indicator-${index}`}
                type="button"
                onClick={() => setImageIndex(index)}
                className={`rounded-full transition ${isActive ? "h-2.5 w-2.5 bg-white" : "h-2 w-2 bg-white/35 hover:bg-white/55"}`}
                aria-label={`Show ${project.title} image ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </>
  );

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-black/82 px-4 py-6 backdrop-blur-md sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative mx-auto my-3 w-full max-w-[1460px]"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-[4] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white shadow-lg backdrop-blur-md transition hover:bg-black/40"
              aria-label="Close project detail"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#050608] shadow-[0_40px_130px_rgba(0,0,0,0.6)]">
              <div className="absolute inset-0">
                <img
                  src={project.images[imageIndex]}
                  alt={`${project.title} backdrop ${imageIndex + 1}`}
                  className="h-full w-full scale-110 object-cover opacity-[0.18] blur-3xl"
                  style={{ objectPosition: project.imagePosition || "center top" }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_28%),linear-gradient(135deg,rgba(10,12,18,0.68),rgba(5,6,10,0.95))]" />
              </div>

              <div className="relative p-4 sm:p-6 lg:p-6">
                <div className="mb-5 hidden flex-wrap items-center justify-between gap-3 lg:flex">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
                      Project Detail
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
                      {String(imageIndex + 1).padStart(2, "0")} / {String(project.images.length).padStart(2, "0")}
                    </span>
                  </div>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white transition hover:bg-white/[0.1]"
                  >
                    Visit live project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="hidden lg:grid lg:grid-cols-[minmax(0,1.24fr)_minmax(360px,0.76fr)] lg:items-stretch lg:gap-6">
                  <div
                    className="group/carousel relative min-h-[640px] overflow-hidden rounded-[30px] border border-white/10 bg-black shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    onMouseEnter={() => setIsCarouselPaused(true)}
                    onMouseLeave={() => setIsCarouselPaused(false)}
                    onFocusCapture={() => setIsCarouselPaused(true)}
                    onBlurCapture={() => setIsCarouselPaused(false)}
                  >
                    <img
                      src={project.images[imageIndex]}
                      alt={`${project.title} detail ${imageIndex + 1}`}
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: project.imagePosition || "center top" }}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,9,0.02)_0%,rgba(2,4,9,0.08)_52%,rgba(2,4,9,0.2)_100%)]" />
                    {renderCarouselControls(false)}
                  </div>

                  <div className="flex min-h-[640px] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,12,18,0.64),rgba(5,7,12,0.88))] p-7 text-white shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/40">Featured project</div>
                        <h3 className="mt-4 text-[2.2rem] font-semibold leading-[1.02] tracking-tight text-white">{project.title}</h3>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                        <ProjectCategoryIcon category={project.categories[0]} className="h-3 w-3" />
                        {project.categories[0]}
                      </div>
                    </div>

                    <p className="mt-6 text-[15px] leading-8 text-white/70">{project.summary}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.categories.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/72">
                          <ProjectCategoryIcon category={tag} className="h-3 w-3" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex-1 space-y-7 overflow-y-auto pr-1">
                      <div className="border-t border-white/8 pt-5 first:border-t-0 first:pt-0">
                        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">Challenge</div>
                        <p className="mt-3 text-sm leading-8 text-white/68">{project.problem}</p>
                      </div>
                      <div className="border-t border-white/8 pt-5">
                        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">What changed</div>
                        <p className="mt-3 text-sm leading-8 text-white/68">{project.changed}</p>
                      </div>
                      <div className="border-t border-white/8 pt-5">
                        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">Outcome</div>
                        <p className="mt-3 text-sm leading-8 text-white/68">{project.outcome}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 lg:hidden">
                  <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,10,16,0.96),rgba(6,8,12,0.98))] shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
                    <div
                      className="group/carousel relative h-[380px] overflow-hidden border-b border-white/10 bg-black sm:h-[440px]"
                      onMouseEnter={() => setIsCarouselPaused(true)}
                      onMouseLeave={() => setIsCarouselPaused(false)}
                      onFocusCapture={() => setIsCarouselPaused(true)}
                      onBlurCapture={() => setIsCarouselPaused(false)}
                    >
                      <img
                        src={project.images[imageIndex]}
                        alt={`${project.title} mobile detail ${imageIndex + 1}`}
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ objectPosition: project.imagePosition || "center top" }}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,14,0.05)_0%,rgba(6,8,14,0.12)_54%,rgba(6,8,14,0.32)_100%)]" />
                      {renderCarouselControls(true)}
                    </div>

                    <div className="space-y-6 p-5 text-white">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/40">Project Detail</div>
                          <h3 className="mt-3 text-[1.95rem] font-semibold leading-[1.03] tracking-tight text-white">{project.title}</h3>
                        </div>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.05] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/88"
                        >
                          Live
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/64">
                          {String(imageIndex + 1).padStart(2, "0")} / {String(project.images.length).padStart(2, "0")}
                        </div>
                        <div className="flex flex-wrap justify-end gap-2">
                          {project.categories.map((tag) => (
                            <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/72">
                              <ProjectCategoryIcon category={tag} className="h-3 w-3" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="text-[15px] leading-8 text-white/78">{project.summary}</p>

                      <div className="space-y-6 border-t border-white/8 pt-5">
                        <div>
                          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">Challenge</div>
                          <p className="mt-3 text-sm leading-8 text-white/68">{project.problem}</p>
                        </div>
                        <div>
                          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">What changed</div>
                          <p className="mt-3 text-sm leading-8 text-white/68">{project.changed}</p>
                        </div>
                        <div>
                          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/38">Outcome</div>
                          <p className="mt-3 text-sm leading-8 text-white/68">{project.outcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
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
    document.title = "Gilbert Judkins | Senior Software Engineer Portfolio";
    const description = "Senior Software Engineer portfolio focused on SaaS, headless commerce, backend systems, frontend architecture, and AI-powered product work.";
    const url = "https://Gilbert-portfolio.site";
    const ogImage = images.photo;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", document.title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:site_name", "Gilbert Judkins Portfolio");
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
      name: "Gilbert Judkins",
      jobTitle: "Senior Software Engineer",
      url,
      sameAs: ["https://github.com/Gilbert-J11"],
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
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${isDark ? "bg-[#070709] text-white" : "bg-[#f4f4f2] text-zinc-950"}`}>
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
        <WorkSection activeProjectCategory={activeProjectCategory} setActiveProjectCategory={setActiveProjectCategory} filteredProjects={filteredProjects} projectCategories={projectCategories} onOpenProject={openProject} />
        <ExperienceSection isDark={isDark} />
        <SkillsSection isDark={isDark} activeSkillCategory={activeSkillCategory} setActiveSkillCategory={setActiveSkillCategory} filteredSkills={filteredSkills} />
        <CertificationsSection isDark={isDark} />
      </main>

      <Footer isDark={isDark} />  

      <ProjectModal project={selectedProject} imageIndex={modalImageIndex} setImageIndex={setModalImageIndex} onClose={() => setSelectedProject(null)} isDark={isDark} />
    </div>
  );
}
