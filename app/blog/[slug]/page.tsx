import type { Metadata } from "next";
import Link from "next/link";

const articles: Record<
  string,
  { title: string; category: string; date: string; readTime: string; content: string[] }
> = {
  "ai-seo-strategy-2026": {
    title: "How AI Is Transforming SEO Strategy in 2026",
    category: "SEO",
    date: "March 28, 2026",
    readTime: "8 min read",
    content: [
      "The landscape of search engine optimization has fundamentally changed in 2026. AI is no longer just a tool — it's the backbone of every successful SEO strategy. From automated keyword clustering to real-time content optimization, agencies that embrace AI are leaving their competitors behind.",
      "AI-powered tools like Surfer SEO and Claude AI now enable marketers to analyze thousands of SERPs in seconds, identify content gaps, and generate optimized content outlines that align perfectly with search intent. The days of manual keyword research and guesswork are over.",
      "One of the biggest shifts in 2026 is the rise of AI-generated content that actually ranks. The key is using AI as a co-pilot, not a replacement. The best-performing content combines AI efficiency with human expertise, creating pieces that are both comprehensive and authentically valuable.",
      "At SpiritZone, we've developed proprietary workflows that combine multiple AI tools to deliver SEO results 3x faster than traditional methods. Our approach focuses on topical authority, semantic relevance, and user intent — the three pillars that Google's algorithms prioritize in 2026.",
    ],
  },
  "google-ads-performance-max": {
    title: "Google Ads Performance Max: The Complete 2026 Guide",
    category: "PPC",
    date: "March 22, 2026",
    readTime: "12 min read",
    content: [
      "Performance Max campaigns have evolved significantly since their launch. In 2026, they represent the most powerful way to advertise across Google's entire network — Search, Display, YouTube, Gmail, Maps, and Discover — all from a single campaign.",
      "The secret to profitable Performance Max campaigns lies in your asset strategy. Google's AI needs high-quality signals to optimize effectively. This means providing diverse creative assets, clear audience signals, and proper conversion tracking.",
      "Advanced bidding strategies in 2026 now leverage predictive AI that can anticipate user behavior and adjust bids in real-time. Combined with first-party data integration, advertisers are seeing 40-60% improvements in ROAS compared to manual campaign structures.",
      "Our team at SpiritZone specializes in building Performance Max campaigns that scale. We focus on feed optimization, creative asset testing, and audience signal refinement to ensure every dollar spent drives maximum return.",
    ],
  },
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  return {
    title: article
      ? `${article.title} | SpiritZone Blog`
      : "Article | SpiritZone Blog",
    description: article
      ? article.content[0].slice(0, 160)
      : "Read expert marketing insights on the SpiritZone blog.",
  };
}

export default async function BlogArticle({ params }: PageProps) {
  const { slug } = await params;
  const article = articles[slug];

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold">Coming Soon</h1>
        <p className="mt-4 text-muted">
          This article is being written by our team. Check back soon!
        </p>
        <Link
          href="/blog"
          className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white"
        >
          Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/blog"
        className="text-sm text-muted transition-colors hover:text-accent"
      >
        &larr; Back to Blog
      </Link>

      <div className="mt-6 flex items-center gap-3">
        <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-accent">
          {article.category}
        </span>
        <span className="text-xs text-muted">{article.date}</span>
        <span className="text-xs text-muted">{article.readTime}</span>
      </div>

      <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
        {article.title}
      </h1>

      <div className="mt-8 space-y-6">
        {article.content.map((paragraph, i) => (
          <p key={i} className="text-muted leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 rounded-xl border border-card-border bg-card-bg p-8 text-center">
        <h3 className="text-xl font-bold">Need Help With Your Strategy?</h3>
        <p className="mt-2 text-sm text-muted">
          Our team can implement these strategies for your business. Get in
          touch to discuss your project.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
        >
          Get in Touch
        </Link>
      </div>
    </article>
  );
}
