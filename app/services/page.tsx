import type { Metadata } from "next";
import Link from "next/link";
import {
  Search, Bot, DollarSign, Smartphone, Code, BarChart3,
  PenTool, Mail, Target, MapPin, Video, LineChart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Digital Marketing Services | SEO, PPC, AI Marketing | SpiritZone Ltd",
  description:
    "Full-service digital marketing agency offering SEO optimization, AI marketing, PPC advertising, social media, web development, email marketing, and more.",
};

const services: { icon: LucideIcon; gradient: string; title: string; description: string; features: string[] }[] = [
  {
    icon: Search,
    gradient: "from-blue-500 to-cyan-400",
    title: "SEO Optimization",
    description:
      "Dominate search results with our data-driven SEO approach. We analyze your market, optimize your content, and build authority to drive sustainable organic growth.",
    features: [
      "Technical SEO audits",
      "Keyword research & strategy",
      "On-page optimization",
      "Link building campaigns",
      "Core Web Vitals optimization",
    ],
  },
  { icon: Bot, gradient: "from-violet-500 to-purple-400", title: "AI Marketing", description: "Harness the power of artificial intelligence to automate campaigns, personalize customer experiences, and maximize your marketing ROI.", features: ["AI-powered ad targeting", "Predictive analytics", "Automated email sequences", "Smart content generation", "Chatbot development"] },
  { icon: DollarSign, gradient: "from-yellow-500 to-orange-400", title: "PPC & Google Ads", description: "Maximize your advertising ROI with AI-optimized paid campaigns across Google Search, Display, Shopping, and Performance Max.", features: ["Google Ads management", "Performance Max campaigns", "Smart bidding strategies", "Ad copy optimization", "Conversion tracking setup"] },
  { icon: Smartphone, gradient: "from-pink-500 to-rose-400", title: "Social Media Marketing", description: "Build engaged communities and drive conversions with strategic social media campaigns across all major platforms.", features: ["Instagram & TikTok strategy", "Facebook & LinkedIn campaigns", "Community management", "Influencer partnerships", "Social commerce setup"] },
  { icon: Code, gradient: "from-emerald-500 to-teal-400", title: "Web Development", description: "Modern, high-performance websites designed to convert. We build with the latest technology for speed, accessibility, and results.", features: ["Next.js & React development", "E-commerce solutions", "Performance optimization", "Mobile-first design", "CMS integration"] },
  { icon: BarChart3, gradient: "from-orange-500 to-amber-400", title: "Brand Strategy", description: "Position your brand for success with strategic planning that differentiates you from competitors and resonates with your audience.", features: ["Brand positioning", "Competitive analysis", "Visual identity design", "Messaging framework", "Market research"] },
  { icon: PenTool, gradient: "from-teal-500 to-green-400", title: "Content Marketing", description: "Engage your audience with high-quality content that drives traffic, builds trust, and converts readers into customers.", features: ["Blog & article writing", "AI-assisted content creation", "Video production", "Content calendars", "Thought leadership"] },
  { icon: Mail, gradient: "from-indigo-500 to-blue-400", title: "Email Marketing", description: "Drive repeat purchases and nurture leads with automated email campaigns powered by AI personalization and segmentation.", features: ["Automated sequences", "Newsletter campaigns", "Cart abandonment flows", "A/B testing", "List segmentation"] },
  { icon: Target, gradient: "from-red-500 to-rose-400", title: "Meta & TikTok Ads", description: "Reach billions of users with targeted advertising on Facebook, Instagram, and TikTok with AI-optimized creative and audiences.", features: ["Meta Ads management", "TikTok ad campaigns", "Retargeting strategies", "Lookalike audiences", "Creative testing"] },
  { icon: MapPin, gradient: "from-sky-500 to-blue-400", title: "Local SEO", description: "Dominate your local market with Google Maps optimization, local citations, and location-based marketing strategies.", features: ["Google Business Profile", "Local citation building", "Review management", "Local keyword targeting", "Map pack optimization"] },
  { icon: Video, gradient: "from-fuchsia-500 to-pink-400", title: "Video Marketing", description: "Create compelling video content that captivates audiences — from AI-generated videos to professional productions for YouTube, TikTok, and ads.", features: ["AI video generation", "YouTube strategy", "Short-form content", "Video SEO", "Ad creative production"] },
  { icon: LineChart, gradient: "from-cyan-500 to-blue-400", title: "Analytics & Reporting", description: "Make data-driven decisions with comprehensive analytics, custom dashboards, and regular performance reporting.", features: ["GA4 setup & configuration", "Custom dashboards", "Conversion tracking", "Monthly reports", "ROI analysis"] },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We analyze your business, competitors, and market to understand where the biggest opportunities lie.",
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "We build a custom marketing plan powered by AI insights, with clear KPIs and a realistic timeline.",
  },
  {
    step: "03",
    title: "Execute",
    description:
      "Our team implements the strategy using our full toolkit of AI-powered tools and proven methods.",
  },
  {
    step: "04",
    title: "Optimize",
    description:
      "We continuously monitor, test, and optimize every campaign to maximize performance and ROI.",
  },
];

export default function Services() {
  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <ScrollReveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Our Services
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            12 Services. One Goal: Your Growth.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Full-stack digital marketing powered by AI. From SEO and paid ads to
            content, email, and web development — we cover everything.
          </p>
        </ScrollReveal>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
            <AnimatedCard
              key={service.title}
              delay={i * 0.08}
              className="p-0 overflow-hidden"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${service.gradient}`} />
              <div className="p-8">
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient} shadow-lg`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="mt-4 text-xl font-semibold">{service.title}</h2>
              <p className="mt-3 text-sm text-muted">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <span className="text-accent">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              </div>
            </AnimatedCard>
            );
          })}
        </div>
      </section>

      {/* Our Process */}
      <section className="border-y border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Our Process
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            A proven 4-step methodology that delivers consistent results across
            every project.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-xl font-bold text-accent">
                  {step.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="text-2xl font-bold md:text-3xl">
          Not Sure Which Service You Need?
        </h2>
        <p className="mt-3 text-muted">
          Let&apos;s talk about your goals and build a custom strategy for your
          business.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
        >
          Book a Free Consultation
        </Link>
      </section>
    </>
  );
}
