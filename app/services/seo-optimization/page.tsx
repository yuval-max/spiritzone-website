import type { Metadata } from "next";
import Link from "next/link";
import { Search, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "SEO Optimization Services | Rank Higher on Google | SpiritZone",
  description:
    "Professional SEO optimization services in Milano. Technical SEO audits, keyword research, on-page optimization, link building, and Core Web Vitals. Boost your organic traffic with AI-powered SEO strategies.",
  keywords: [
    "SEO optimization",
    "SEO agency",
    "technical SEO",
    "keyword research",
    "link building",
    "on-page SEO",
    "Core Web Vitals",
    "organic traffic",
    "Google ranking",
    "SEO Milano",
  ],
};

const included = [
  "Comprehensive technical SEO audit",
  "Keyword research & competitive analysis",
  "On-page optimization (titles, meta, headings, content)",
  "Internal linking strategy",
  "Core Web Vitals optimization",
  "Link building & digital PR campaigns",
  "Local SEO & Google Business Profile",
  "Monthly ranking reports & analytics",
  "Content gap analysis",
  "Schema markup implementation",
];

const process = [
  { step: "01", title: "SEO Audit", description: "We crawl your entire site to identify technical issues, content gaps, and ranking opportunities." },
  { step: "02", title: "Keyword Strategy", description: "AI-powered keyword research to find high-intent, achievable keywords your audience is searching for." },
  { step: "03", title: "On-Page Optimization", description: "We optimize every page — titles, meta descriptions, headings, content structure, and internal links." },
  { step: "04", title: "Authority Building", description: "Strategic link building and digital PR to boost your domain authority and rankings." },
  { step: "05", title: "Monitor & Scale", description: "Continuous tracking, A/B testing, and optimization to compound your organic growth." },
];

const faqs = [
  { q: "How long does SEO take to show results?", a: "Most clients see measurable improvements in 3-6 months. SEO is a long-term investment — the results compound over time and create sustainable, free traffic." },
  { q: "Do you guarantee first-page rankings?", a: "No ethical SEO agency can guarantee specific rankings. What we guarantee is a data-driven strategy, consistent execution, and transparent reporting on progress." },
  { q: "What tools do you use for SEO?", a: "We use industry-leading tools including Ahrefs, SEMrush, Surfer SEO, Screaming Frog, Google Search Console, and our proprietary AI workflows." },
  { q: "Do you work with e-commerce sites?", a: "Absolutely. We specialize in e-commerce SEO including product page optimization, category structure, faceted navigation, and shopping feed optimization." },
];

export default function SEOOptimization() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">
            &larr; All Services
          </Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg">
              <Search className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                SEO Optimization
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">
                Dominate search results with data-driven SEO strategies powered by AI.
                We help businesses rank higher on Google, drive organic traffic, and
                convert visitors into customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal>
            <h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2>
            <p className="mt-2 text-muted">Everything you need to dominate organic search.</p>
          </ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {included.map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.05}>
                <div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  <span className="text-sm">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">Our SEO Process</h2>
        </ScrollReveal>
        <div className="mt-10 space-y-6">
          {process.map((step, i) => (
            <AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden">
              <div className="h-0.5 w-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              <div className="flex items-start gap-4 p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-sm font-bold text-blue-400">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted">{step.description}</p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal>
            <h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2>
          </ScrollReveal>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={faq.q} delay={i * 0.1}>
                <div className="rounded-xl border border-card-border bg-background p-6">
                  <h3 className="font-semibold">{faq.q}</h3>
                  <p className="mt-2 text-sm text-muted">{faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">Ready to Rank Higher?</h2>
          <p className="mt-3 text-muted">Let&apos;s discuss your SEO goals and build a strategy that delivers results.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/portfolio" className="rounded-xl border border-card-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent">
              See SEO Case Studies
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
