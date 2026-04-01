import type { Metadata } from "next";
import Link from "next/link";
import {
  ShoppingCart, Building2, Heart, Laptop, Utensils, GraduationCap,
  ArrowRight, TrendingUp, Users, DollarSign, Eye, Target, Award,
  BarChart3, Globe, Search, Megaphone, Mail, Palette, Smartphone,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";
import AnimatedCounter from "@/components/AnimatedCounter";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | AI Marketing Results | SpiritZone Ltd",
  description:
    "See real results from our AI-powered marketing campaigns. Case studies showcasing SEO growth, PPC ROI, social media engagement, and digital transformation success stories across e-commerce, SaaS, real estate, and hospitality.",
  keywords: [
    "marketing case studies",
    "SEO results",
    "PPC case study",
    "digital marketing portfolio",
    "AI marketing results",
    "social media ROI",
    "e-commerce marketing",
    "SaaS marketing agency",
  ],
};

const overallStats = [
  { value: "30+", label: "Projects Delivered", icon: Users },
  { value: "3.8x", label: "Average ROI", icon: TrendingUp },
  { value: "$2.4M+", label: "Revenue Generated", icon: DollarSign },
  { value: "94%", label: "Client Retention", icon: Award },
];

const caseStudies = [
  {
    industry: "E-Commerce",
    icon: ShoppingCart,
    gradient: "from-orange-500 to-amber-400",
    accentColor: "text-orange-400",
    accentBg: "bg-orange-500/10 border-orange-500/30 text-orange-400",
    client: "Premium Fashion Brand — EU Market",
    description: "Helped a mid-size fashion retailer grow monthly revenue from €80K to €190K through optimized paid ads and SEO.",
    challenge: "Declining organic traffic (-30% YoY), rising CPAs on Meta Ads, and zero presence on TikTok. The brand was overspending on broad-match Google Ads with a 1.8x ROAS.",
    strategy: [
      "Rebuilt Google Ads with Performance Max + AI-optimized feed",
      "Launched TikTok Shop with influencer seeding strategy",
      "Full SEO overhaul — 200+ product pages optimized with Surfer SEO",
      "Email automation via Klaviyo with AI-personalized sequences",
      "Meta Ads restructured with Advantage+ shopping campaigns",
    ],
    results: [
      { metric: "+137%", label: "Revenue Growth", detail: "€80K → €190K/mo" },
      { metric: "3.4x", label: "Blended ROAS", detail: "Up from 1.8x" },
      { metric: "-38%", label: "Cost Per Acquisition", detail: "€34 → €21" },
      { metric: "+85%", label: "Organic Traffic", detail: "12K → 22K monthly visits" },
    ],
    tools: ["Google Ads", "Meta Ads", "TikTok Ads", "Klaviyo", "Surfer SEO", "GA4"],
    timeline: "6 months",
  },
  {
    industry: "SaaS & Tech",
    icon: Laptop,
    gradient: "from-violet-500 to-purple-400",
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30 text-violet-400",
    client: "B2B Analytics Platform — Series A",
    description: "Helped a B2B SaaS startup grow from 180 to 620 monthly qualified leads in 8 months while reducing CAC.",
    challenge: "The founding team had product-market fit but no scalable acquisition channel. Their CAC was $280 per demo booking — too high for Series A unit economics.",
    strategy: [
      "Built an SEO content engine — 60+ bottom-funnel articles with Claude AI",
      "LinkedIn Ads with AI-segmented audiences (decision-makers, IC buyers)",
      "Google Ads on high-intent SaaS keywords with smart bidding",
      "HubSpot automation — 12-touch nurture sequences with lead scoring",
      "Conversion rate optimization on pricing and demo booking pages",
    ],
    results: [
      { metric: "3.4x", label: "Lead Growth", detail: "180 → 620 MQLs/mo" },
      { metric: "-32%", label: "CAC Reduction", detail: "$280 → $190" },
      { metric: "+45%", label: "Demo Conversion", detail: "Visit-to-demo rate" },
      { metric: "+120%", label: "Organic Growth", detail: "Domain rating 28 → 41" },
    ],
    tools: ["HubSpot", "LinkedIn Ads", "Google Ads", "Claude AI", "Ahrefs", "Surfer SEO"],
    timeline: "8 months",
  },
  {
    industry: "Real Estate",
    icon: Building2,
    gradient: "from-emerald-500 to-teal-400",
    accentColor: "text-emerald-400",
    accentBg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
    client: "Luxury Villa Rentals — Thailand & Turkey",
    description: "Grew two luxury villa rental properties from 35% to 78% average occupancy through booking platform optimization and direct marketing.",
    challenge: "Two newly launched luxury villas with zero online presence, no reviews, and competing against established properties with 500+ reviews on Booking.com and Airbnb.",
    strategy: [
      "Built custom websites (trayasvillas.com, dreamyoceanvilla.com) optimized for direct bookings",
      "Listing optimization across Booking.com, Airbnb, and Agoda with AI-enhanced descriptions",
      "Dynamic pricing strategy integrated with market demand data",
      "Instagram & TikTok content — drone footage, guest experience reels",
      "Google Ads for high-intent 'luxury villa [location]' keywords",
    ],
    results: [
      { metric: "78%", label: "Avg. Occupancy", detail: "Up from 35%" },
      { metric: "+95%", label: "Direct Bookings", detail: "Reduced OTA dependency" },
      { metric: "4.8★", label: "Guest Rating", detail: "Across all platforms" },
      { metric: "+€65K", label: "Annual Revenue", detail: "Per property increase" },
    ],
    tools: ["Booking.com", "Airbnb", "Agoda", "Google Ads", "Instagram", "Next.js"],
    timeline: "12 months",
  },
  {
    industry: "Hospitality",
    icon: Utensils,
    gradient: "from-rose-500 to-pink-400",
    accentColor: "text-rose-400",
    accentBg: "bg-rose-500/10 border-rose-500/30 text-rose-400",
    client: "Restaurant Chain — 8 Locations, Italy",
    description: "Drove a 2x increase in online reservations and built an 8K follower social community for an Italian restaurant group.",
    challenge: "An established restaurant group with 8 locations had minimal digital presence — no Google Business optimization, outdated website, and zero social media strategy.",
    strategy: [
      "Google Business Profile optimization for all 8 locations with local SEO",
      "Instagram & TikTok strategy — food photography, behind-the-scenes, chef content",
      "Meta Ads with geo-targeted campaigns within 15km radius per location",
      "Reservation system integration with automated review request flows",
      "Email marketing for repeat customers — birthday offers, seasonal menus",
    ],
    results: [
      { metric: "2x", label: "Online Reservations", detail: "400 → 820/month" },
      { metric: "8K", label: "Social Followers", detail: "From 800 across platforms" },
      { metric: "Top 3", label: "Local Rankings", detail: "Google Maps — 6 of 8 locations" },
      { metric: "+34%", label: "Repeat Customers", detail: "Via email campaigns" },
    ],
    tools: ["Meta Ads", "Google Business", "Instagram", "TikTok", "Brevo", "Canva"],
    timeline: "9 months",
  },
  {
    industry: "Healthcare",
    icon: Heart,
    gradient: "from-cyan-500 to-blue-400",
    accentColor: "text-cyan-400",
    accentBg: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
    client: "Telehealth Platform — DACH Region",
    description: "Built a patient acquisition engine that generates 1,200+ monthly appointment bookings through SEO and paid media in a regulated market.",
    challenge: "A telehealth startup in Germany needed to build trust and acquire patients in a heavily regulated market where competitors outspent them 10:1 on advertising.",
    strategy: [
      "E-E-A-T content strategy — 120+ medically reviewed articles with doctor bylines",
      "Local SEO across 15 cities with condition-specific landing pages",
      "Google Ads on high-intent health symptom keywords (HIPAA-compliant)",
      "YouTube educational content with doctor-led explainer videos",
      "Automated patient nurture and appointment reminder flows",
    ],
    results: [
      { metric: "1.2K+", label: "Monthly Bookings", detail: "From organic + paid" },
      { metric: "+180%", label: "Organic Visibility", detail: "450+ ranking keywords" },
      { metric: "Top 5", label: "Rankings", detail: "For 35+ medical terms" },
      { metric: "-28%", label: "Cost Per Booking", detail: "€42 → €30" },
    ],
    tools: ["Google Ads", "Ahrefs", "SEMrush", "YouTube", "HubSpot", "Surfer SEO"],
    timeline: "10 months",
  },
  {
    industry: "Education",
    icon: GraduationCap,
    gradient: "from-yellow-500 to-amber-400",
    accentColor: "text-yellow-400",
    accentBg: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
    client: "Online Course Platform — Global",
    description: "Helped an online education platform grow from $12K to $38K monthly revenue through content marketing and paid acquisition.",
    challenge: "An online course creator had great content but relied entirely on word-of-mouth. No paid ads, no email list, no SEO — just organic social posts with inconsistent results.",
    strategy: [
      "SEO blog targeting 'how to learn [skill]' and 'best [skill] course' keywords",
      "YouTube channel strategy — free value content driving course enrollment",
      "Meta & Google Ads with retargeting funnels for warm audiences",
      "Email automation — free lead magnets → nurture → enrollment sequences",
      "Affiliate program launch with influencer partnerships",
    ],
    results: [
      { metric: "+217%", label: "Revenue Growth", detail: "$12K → $38K/mo" },
      { metric: "4.8K", label: "Email Subscribers", detail: "Built from zero" },
      { metric: "2.8x", label: "Ad ROAS", detail: "Blended across platforms" },
      { metric: "+110%", label: "Course Enrollments", detail: "Organic + paid" },
    ],
    tools: ["Meta Ads", "Google Ads", "YouTube", "Klaviyo", "Ahrefs", "MidJourney"],
    timeline: "7 months",
  },
];

const serviceIcons: Record<string, typeof Search> = {
  "SEO": Search,
  "PPC": Target,
  "Social": Smartphone,
  "Email": Mail,
  "Web": Globe,
  "Brand": Palette,
  "Analytics": BarChart3,
  "Content": Megaphone,
};

export default function Portfolio() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <ScrollReveal>
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Portfolio & Case Studies
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
              Real Campaigns.{" "}
              <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                Real Results.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Every number here is from a real campaign we ran. We don&apos;t do
              vanity metrics — we track revenue, leads, and ROI.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Overall Stats */}
      <section className="border-y border-card-border bg-card-bg">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {overallStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <div className="text-3xl font-bold md:text-4xl">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="mt-1 text-sm text-muted">{stat.label}</div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Case Studies */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="space-y-16">
          {caseStudies.map((study, i) => {
            const Icon = study.icon;
            return (
              <div key={study.client} className="overflow-hidden rounded-2xl border border-card-border bg-card-bg transition-all duration-500 hover:border-accent/30">
                  {/* Gradient top bar */}
                  <div className={`h-1 w-full bg-gradient-to-r ${study.gradient}`} />

                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-card-border px-6 py-4 md:px-8">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${study.gradient} shadow-lg`}>
                        <Icon className="h-4.5 w-4.5 text-white" />
                      </div>
                      <div>
                        <span className={`text-xs font-semibold uppercase tracking-wider ${study.accentColor}`}>
                          {study.industry}
                        </span>
                        <p className="text-sm font-semibold">{study.client}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-card-border px-3 py-1 text-xs text-muted">
                      {study.timeline}
                    </span>
                  </div>

                  <div className="p-6 md:p-8">
                    {/* Description */}
                    <p className="text-muted">{study.description}</p>

                    {/* Results Grid */}
                    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                      {study.results.map((result) => (
                        <div
                          key={result.label}
                          className="rounded-xl border border-card-border bg-background p-4"
                        >
                          <div className={`text-2xl font-bold ${study.accentColor}`}>
                            {result.metric}
                          </div>
                          <div className="mt-0.5 text-xs font-medium">
                            {result.label}
                          </div>
                          <div className="mt-0.5 text-[11px] text-muted">
                            {result.detail}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Challenge & Strategy */}
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div className="rounded-xl border border-card-border bg-background p-5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-red-400">
                          The Challenge
                        </h3>
                        <p className="mt-2 text-sm text-muted">
                          {study.challenge}
                        </p>
                      </div>
                      <div className="rounded-xl border border-card-border bg-background p-5">
                        <h3 className={`text-xs font-bold uppercase tracking-wider ${study.accentColor}`}>
                          Our Strategy
                        </h3>
                        <ul className="mt-2 space-y-1.5">
                          {study.strategy.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-muted"
                            >
                              <ArrowRight className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${study.accentColor}`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tools Used */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-muted">Tools:</span>
                      {study.tools.map((tool) => (
                        <span
                          key={tool}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${study.accentBg}`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
            );
          })}
        </div>
      </section>

      {/* Industries Summary */}
      <section className="border-y border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <ScrollReveal>
            <h2 className="text-2xl font-bold md:text-3xl">
              We&apos;ve Delivered Results Across Every Industry
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              From e-commerce to healthcare, SaaS to hospitality — our
              AI-powered strategies adapt to your market and deliver measurable
              growth.
            </p>
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-3 gap-4 md:grid-cols-6">
            {caseStudies.map((study, i) => {
              const Icon = study.icon;
              return (
                <ScrollReveal key={study.industry} delay={i * 0.05}>
                  <div className="flex flex-col items-center gap-2 rounded-xl border border-card-border bg-background p-4 transition-colors hover:border-accent/30">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${study.gradient}`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xs font-medium">{study.industry}</span>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted">
            Every campaign starts with a conversation. Tell us your goals and
            we&apos;ll build a custom strategy to get you there.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-white transition-all hover:scale-105"
            >
              Start Your Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="rounded-xl border border-card-border px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Explore Services
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
