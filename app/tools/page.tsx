import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "AI Tools & Tech Stack 2026 | SpiritZone Ltd",
  description:
    "Discover the cutting-edge 2026 AI tools and technology stack SpiritZone uses — from ChatGPT and Claude AI to Ahrefs, SEMrush, and advanced automation platforms.",
};

const toolCategories = [
  {
    name: "AI & Content Generation",
    color: "text-purple-400",
    tools: [
      {
        name: "ChatGPT Enterprise",
        description:
          "Advanced AI content generation, strategy planning, and campaign ideation at scale.",
      },
      {
        name: "Claude AI",
        description:
          "Deep analysis, long-form content creation, and intelligent marketing research.",
      },
      {
        name: "Jasper AI",
        description:
          "AI copywriting for ads, emails, landing pages, and social media at scale.",
      },
      {
        name: "MidJourney",
        description:
          "AI-generated visuals for campaigns, social media, and brand assets.",
      },
      {
        name: "Runway ML",
        description:
          "AI video generation and editing for marketing content and ads.",
      },
      {
        name: "HeyGen",
        description:
          "AI avatar video creation for personalized marketing and explainer content.",
      },
    ],
  },
  {
    name: "SEO & Analytics",
    color: "text-blue-400",
    tools: [
      {
        name: "Ahrefs",
        description:
          "Comprehensive backlink analysis, keyword research, and competitive SEO intelligence.",
      },
      {
        name: "SEMrush",
        description:
          "All-in-one SEO toolkit for audits, rank tracking, and market analysis.",
      },
      {
        name: "Surfer SEO",
        description:
          "AI-powered on-page optimization and content scoring for top rankings.",
      },
      {
        name: "Google Search Console",
        description:
          "Direct search performance data, indexing status, and technical SEO monitoring.",
      },
      {
        name: "Google Analytics 4",
        description:
          "Advanced event-based analytics with AI insights and predictive metrics.",
      },
      {
        name: "Screaming Frog",
        description:
          "Technical SEO crawling for site audits, broken links, and structure analysis.",
      },
    ],
  },
  {
    name: "Paid Advertising",
    color: "text-green-400",
    tools: [
      {
        name: "Google Ads AI",
        description:
          "AI-powered search, display, and Performance Max campaigns with smart bidding.",
      },
      {
        name: "Meta Ads Manager",
        description:
          "Advanced Facebook and Instagram advertising with AI audience targeting.",
      },
      {
        name: "TikTok Ads Manager",
        description:
          "Short-form video ad campaigns targeting Gen Z and millennial audiences.",
      },
      {
        name: "LinkedIn Campaign Manager",
        description:
          "B2B advertising targeting professionals by industry, title, and company.",
      },
    ],
  },
  {
    name: "Design & Creative",
    color: "text-pink-400",
    tools: [
      {
        name: "Figma",
        description:
          "Collaborative UI/UX design for websites, apps, and marketing materials.",
      },
      {
        name: "Canva Pro",
        description:
          "Quick visual design for social media, presentations, and brand assets.",
      },
      {
        name: "Adobe Creative Suite",
        description:
          "Professional-grade design with Photoshop, Illustrator, and Premiere Pro.",
      },
      {
        name: "Framer",
        description:
          "Interactive website design and prototyping with production-ready code.",
      },
    ],
  },
  {
    name: "Web Development",
    color: "text-cyan-400",
    tools: [
      {
        name: "Next.js",
        description:
          "React framework for fast, SEO-optimized websites with server-side rendering.",
      },
      {
        name: "React",
        description:
          "Component-based UI library for building dynamic, interactive web applications.",
      },
      {
        name: "Vercel",
        description:
          "Edge deployment platform for instant global delivery and zero-downtime deploys.",
      },
      {
        name: "Tailwind CSS",
        description:
          "Utility-first CSS framework for rapid, consistent, responsive design.",
      },
      {
        name: "Supabase",
        description:
          "Open-source backend with real-time database, auth, and serverless functions.",
      },
      {
        name: "Shopify / WooCommerce",
        description:
          "E-commerce platforms for online stores, payments, and product management.",
      },
    ],
  },
  {
    name: "Automation & CRM",
    color: "text-yellow-400",
    tools: [
      {
        name: "HubSpot",
        description:
          "All-in-one CRM with marketing automation, sales pipeline, and analytics.",
      },
      {
        name: "Zapier",
        description:
          "Workflow automation connecting 5,000+ apps for seamless marketing operations.",
      },
      {
        name: "Make.com",
        description:
          "Advanced visual automation for complex multi-step marketing workflows.",
      },
      {
        name: "Mailchimp",
        description:
          "Email marketing automation with AI-powered send time optimization.",
      },
      {
        name: "ActiveCampaign",
        description:
          "Advanced email sequences, CRM, and customer experience automation.",
      },
      {
        name: "Notion",
        description:
          "Project management and documentation for seamless client collaboration.",
      },
    ],
  },
];

export default function Tools() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-purple/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-accent-purple">
            Our Tech Stack
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            2026 AI-Powered Toolkit
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            We use the most advanced tools in the industry to deliver
            exceptional results. Here&apos;s the technology powering your growth.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {toolCategories.map((cat) => (
              <span
                key={cat.name}
                className={`rounded-full border border-card-border bg-card-bg px-3 py-1 text-xs font-medium ${cat.color}`}
              >
                {cat.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Tool Categories */}
      {toolCategories.map((category) => (
        <section
          key={category.name}
          className="mx-auto max-w-6xl px-6 pb-16"
        >
          <h2 className={`text-2xl font-bold ${category.color}`}>
            {category.name}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.tools.map((tool, i) => (
              <AnimatedCard
                key={tool.name}
                delay={i * 0.06}
                className="p-0 overflow-hidden"
              >
                <div className={`h-0.5 w-full bg-gradient-to-r ${category.color === "text-purple-400" ? "from-purple-500 to-violet-400" : category.color === "text-blue-400" ? "from-blue-500 to-cyan-400" : category.color === "text-green-400" ? "from-green-500 to-emerald-400" : category.color === "text-pink-400" ? "from-pink-500 to-rose-400" : category.color === "text-cyan-400" ? "from-cyan-500 to-teal-400" : "from-yellow-500 to-amber-400"}`} />
                <div className="p-5">
                  <h3 className="font-semibold">{tool.name}</h3>
                  <p className="mt-2 text-sm text-muted">{tool.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Want to See These Tools in Action?
          </h2>
          <p className="mt-3 text-muted">
            Let us show you how our tech stack can accelerate your marketing
            results.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-gradient-to-r from-accent to-accent-purple px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            Book a Demo
          </a>
        </div>
      </section>
    </>
  );
}
