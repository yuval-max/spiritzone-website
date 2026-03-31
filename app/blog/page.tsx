import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marketing Blog & Insights | SpiritZone Ltd",
  description:
    "Expert marketing guides, SEO tips, AI marketing strategies, PPC optimization, and digital growth insights from SpiritZone's team.",
};

const articles = [
  {
    slug: "ai-seo-strategy-2026",
    title: "How AI Is Transforming SEO Strategy in 2026",
    excerpt:
      "From automated keyword clustering to AI-generated content optimization — here's how the smartest agencies are using AI to dominate search rankings in 2026.",
    category: "SEO",
    date: "March 28, 2026",
    readTime: "8 min read",
  },
  {
    slug: "google-ads-performance-max",
    title: "Google Ads Performance Max: The Complete 2026 Guide",
    excerpt:
      "Everything you need to know about running profitable Performance Max campaigns, including AI bidding strategies and asset optimization tips.",
    category: "PPC",
    date: "March 22, 2026",
    readTime: "12 min read",
  },
  {
    slug: "social-media-marketing-trends",
    title: "Top 10 Social Media Marketing Trends for 2026",
    excerpt:
      "Short-form video, AI avatars, social commerce, and community-led growth — the trends reshaping how brands connect with audiences.",
    category: "Social Media",
    date: "March 15, 2026",
    readTime: "10 min read",
  },
  {
    slug: "ecommerce-conversion-optimization",
    title: "E-Commerce Conversion Optimization: From Traffic to Revenue",
    excerpt:
      "Turn more visitors into buyers with these proven CRO strategies — A/B testing, personalization, checkout optimization, and AI-powered recommendations.",
    category: "E-Commerce",
    date: "March 8, 2026",
    readTime: "9 min read",
  },
  {
    slug: "email-marketing-automation-guide",
    title: "Email Marketing Automation: Build Sequences That Convert",
    excerpt:
      "Learn how to create automated email workflows that nurture leads, recover carts, and drive repeat purchases using AI-powered personalization.",
    category: "Email Marketing",
    date: "March 1, 2026",
    readTime: "7 min read",
  },
  {
    slug: "local-seo-guide-small-business",
    title: "Local SEO in 2026: The Definitive Guide for Small Businesses",
    excerpt:
      "How to rank #1 in Google Maps, optimize your Google Business Profile, build local citations, and dominate your market area.",
    category: "Local SEO",
    date: "February 22, 2026",
    readTime: "11 min read",
  },
  {
    slug: "ai-content-marketing-strategy",
    title: "Building an AI Content Marketing Strategy That Actually Works",
    excerpt:
      "Stop publishing generic AI content. Learn how to use AI tools strategically to create content that ranks, engages, and converts.",
    category: "AI Marketing",
    date: "February 15, 2026",
    readTime: "9 min read",
  },
  {
    slug: "web-analytics-ga4-guide",
    title: "Mastering Google Analytics 4: A Marketer's Guide",
    excerpt:
      "Navigate GA4 like a pro — custom events, conversion tracking, predictive audiences, and building dashboards that drive decisions.",
    category: "Analytics",
    date: "February 8, 2026",
    readTime: "10 min read",
  },
];

const categories = [
  "All",
  "SEO",
  "PPC",
  "Social Media",
  "AI Marketing",
  "E-Commerce",
  "Email Marketing",
  "Analytics",
  "Local SEO",
];

export default function Blog() {
  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Blog
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Marketing Insights & Guides
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Expert strategies, industry analysis, and actionable guides from our
          team of marketing specialists.
        </p>

        {/* Category filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                cat === "All"
                  ? "border-accent bg-accent/20 text-accent"
                  : "border-card-border text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group rounded-xl border border-card-border bg-card-bg p-6 transition-colors hover:border-accent/50"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent">
                  {article.category}
                </span>
                <span className="text-xs text-muted">{article.readTime}</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold leading-snug group-hover:text-accent transition-colors">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-muted line-clamp-3">
                {article.excerpt}
              </p>
              <p className="mt-4 text-xs text-muted">{article.date}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Stay Ahead of the Curve
          </h2>
          <p className="mt-3 text-muted">
            Get the latest marketing insights, AI tools reviews, and growth
            strategies delivered to your inbox.
          </p>
          <div className="mx-auto mt-6 flex max-w-md gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-lg border border-card-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent"
            />
            <button className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
