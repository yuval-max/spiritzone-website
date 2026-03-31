import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | SpiritZone Ltd",
  description:
    "See real results from our AI-powered marketing campaigns. Case studies showcasing SEO growth, PPC ROI, and digital transformation success stories.",
};

const caseStudies = [
  {
    industry: "E-Commerce",
    client: "Fashion Retail Brand",
    challenge:
      "A mid-size fashion e-commerce brand was struggling with declining organic traffic and high customer acquisition costs through paid ads.",
    solution:
      "We implemented a full AI-powered SEO overhaul using Surfer SEO and Ahrefs, rebuilt their Google Ads campaigns with Performance Max, and launched targeted Meta Ads with AI audience optimization.",
    results: [
      { metric: "+340%", label: "Organic Traffic" },
      { metric: "-52%", label: "Cost Per Acquisition" },
      { metric: "+180%", label: "Revenue Growth" },
      { metric: "4.2x", label: "ROAS" },
    ],
    timeline: "6 months",
  },
  {
    industry: "SaaS",
    client: "B2B Software Platform",
    challenge:
      "A SaaS startup needed to scale from 200 to 2,000 monthly qualified leads while maintaining a strict CAC target for their Series A metrics.",
    solution:
      "We built a content marketing engine powered by Claude AI, launched LinkedIn and Google Ads campaigns with AI bidding, and implemented HubSpot automation for lead nurturing sequences.",
    results: [
      { metric: "10x", label: "Lead Generation" },
      { metric: "+85%", label: "Conversion Rate" },
      { metric: "-40%", label: "CAC Reduction" },
      { metric: "2,400", label: "Monthly MQLs" },
    ],
    timeline: "8 months",
  },
  {
    industry: "Real Estate",
    client: "Luxury Property Developer",
    challenge:
      "A luxury real estate developer in Milano needed to generate high-quality leads for premium properties (1M+) across European markets.",
    solution:
      "We created a multilingual SEO strategy targeting luxury property keywords, launched programmatic display ads, built AI-personalized landing pages, and ran targeted social media campaigns.",
    results: [
      { metric: "+520%", label: "Qualified Leads" },
      { metric: "32", label: "Properties Sold" },
      { metric: "+210%", label: "Website Traffic" },
      { metric: "12x", label: "Campaign ROI" },
    ],
    timeline: "12 months",
  },
  {
    industry: "Healthcare",
    client: "Telehealth Platform",
    challenge:
      "A telehealth startup needed to build brand authority and acquire patients in a highly regulated and competitive market.",
    solution:
      "We developed E-E-A-T-focused content with medical expert collaboration, implemented local SEO across 15 cities, built a PPC campaign for high-intent health keywords, and set up automated patient nurture flows.",
    results: [
      { metric: "+430%", label: "Organic Visibility" },
      { metric: "15K+", label: "Monthly Patients" },
      { metric: "+290%", label: "Appointment Bookings" },
      { metric: "#1", label: "Rankings in 8 Cities" },
    ],
    timeline: "10 months",
  },
];

export default function Portfolio() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Portfolio
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
            Results That Speak
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Real campaigns. Real data. Real growth. See how we&apos;ve helped
            businesses across industries achieve extraordinary results with
            AI-powered marketing.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="space-y-12">
          {caseStudies.map((study, i) => (
            <AnimatedCard
              key={study.client}
              delay={i * 0.15}
              className=""
            >
              {/* Header bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-card-border px-8 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                    {study.industry}
                  </span>
                  <span className="text-sm font-semibold">{study.client}</span>
                </div>
                <span className="text-xs text-muted">
                  Timeline: {study.timeline}
                </span>
              </div>

              <div className="p-8">
                {/* Challenge & Solution */}
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-red-400">
                      Challenge
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-green-400">
                      Solution
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {study.solution}
                    </p>
                  </div>
                </div>

                {/* Results */}
                <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {study.results.map((result) => (
                    <div
                      key={result.label}
                      className="rounded-lg border border-card-border bg-background p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-accent">
                        {result.metric}
                      </div>
                      <div className="mt-1 text-xs text-muted">
                        {result.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Want Results Like These?
          </h2>
          <p className="mt-3 text-muted">
            Every business is unique. Let&apos;s build a custom strategy that
            delivers real, measurable growth for yours.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
