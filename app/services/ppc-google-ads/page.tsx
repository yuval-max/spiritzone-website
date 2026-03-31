import type { Metadata } from "next";
import Link from "next/link";
import { DollarSign, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "PPC & Google Ads Management | Maximize Ad ROI | SpiritZone",
  description:
    "Expert PPC and Google Ads management services. Performance Max campaigns, smart bidding, ad copy optimization, and conversion tracking. Maximize your advertising ROI with AI-powered strategies.",
  keywords: ["PPC management", "Google Ads agency", "Performance Max", "paid advertising", "SEM", "Google Ads management", "PPC optimization", "ad campaigns"],
};

const included = [
  "Google Search, Display & Shopping campaigns",
  "Performance Max campaign setup & optimization",
  "AI-powered smart bidding strategies",
  "Ad copy creation & A/B testing",
  "Landing page optimization recommendations",
  "Conversion tracking & attribution setup",
  "Competitor analysis & bid strategy",
  "Negative keyword management",
  "Quality Score optimization",
  "Monthly performance reports with actionable insights",
];

const process = [
  { step: "01", title: "Account Audit", description: "We analyze your current ad accounts, identify waste, and find quick-win opportunities for immediate improvement." },
  { step: "02", title: "Campaign Architecture", description: "We design a campaign structure aligned with your goals — whether lead gen, e-commerce sales, or brand awareness." },
  { step: "03", title: "Launch & Test", description: "We launch campaigns with multiple ad variations, audiences, and bidding strategies to find the winning combination." },
  { step: "04", title: "Optimize & Scale", description: "Using AI-driven insights, we continuously optimize bids, creatives, and targeting to maximize ROAS." },
];

const faqs = [
  { q: "What's the minimum ad budget you work with?", a: "We recommend a minimum of $2,000/month in ad spend to see meaningful results. Our management fee is separate from your ad budget." },
  { q: "How quickly can I see results from PPC?", a: "Unlike SEO, PPC delivers results immediately. You can start seeing traffic and leads within days of launching campaigns." },
  { q: "Do you manage Meta and TikTok Ads too?", a: "Yes! While this page focuses on Google Ads, we offer full paid media management across Meta, TikTok, LinkedIn, and more." },
  { q: "What's Performance Max?", a: "Performance Max is Google's AI-powered campaign type that runs across all Google networks (Search, Display, YouTube, Gmail, Maps) from a single campaign. We specialize in optimizing these campaigns." },
];

export default function PPCGoogleAds() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500 to-orange-400 shadow-lg">
              <DollarSign className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">PPC & Google Ads</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Maximize every dollar of your advertising budget with AI-optimized PPC campaigns across Google Search, Display, Shopping, and Performance Max.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {included.map((item, i) => (<ScrollReveal key={item} delay={i * 0.05}><div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" /><span className="text-sm">{item}</span></div></ScrollReveal>))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our PPC Process</h2></ScrollReveal>
        <div className="mt-10 space-y-6">
          {process.map((step, i) => (<AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden"><div className="h-0.5 w-full bg-gradient-to-r from-yellow-500 to-orange-400" /><div className="flex items-start gap-4 p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-500/10 text-sm font-bold text-yellow-400">{step.step}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div></div></AnimatedCard>))}
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, i) => (<ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">Ready to Scale Your Paid Advertising?</h2>
          <p className="mt-3 text-muted">Get a free PPC audit and find out how much revenue you&apos;re leaving on the table.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Get Your Free PPC Audit <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/portfolio" className="rounded-xl border border-card-border px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent">See PPC Case Studies</Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
