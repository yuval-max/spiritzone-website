import type { Metadata } from "next";
import Link from "next/link";
import { LineChart, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Analytics & Reporting Services | GA4, Dashboards | SpiritZone",
  description:
    "Marketing analytics and reporting services. GA4 setup, custom dashboards, conversion tracking, ROI analysis, and data-driven insights. Make smarter marketing decisions with data.",
  keywords: ["marketing analytics", "Google Analytics 4", "GA4 setup", "marketing dashboards", "conversion tracking", "ROI analysis", "data analytics", "reporting"],
};

const included = [
  "Google Analytics 4 setup & configuration",
  "Custom marketing dashboards (Looker Studio)",
  "Conversion tracking & goal setup",
  "E-commerce revenue tracking",
  "Multi-channel attribution modeling",
  "Monthly performance reports",
  "Competitor benchmarking",
  "Heatmaps & user behavior analysis (Microsoft Clarity)",
  "Tag management (Google Tag Manager)",
  "Data-driven recommendations & action plans",
];

const process = [
  { step: "01", title: "Analytics Audit", description: "We review your current tracking setup, identify gaps, and ensure your data is accurate and complete." },
  { step: "02", title: "Implementation", description: "We set up GA4, conversion tracking, custom events, and connect all your marketing channels." },
  { step: "03", title: "Dashboard Build", description: "We create custom dashboards that show the metrics that matter — revenue, conversions, ROI, and growth." },
  { step: "04", title: "Insights & Action", description: "We deliver monthly reports with clear insights and actionable recommendations to improve performance." },
];

const faqs = [
  { q: "Do I really need analytics beyond basic Google Analytics?", a: "Basic GA only scratches the surface. Proper analytics setup reveals which channels drive revenue, where users drop off, and where to invest your budget for maximum return." },
  { q: "What's the difference between GA4 and the old Google Analytics?", a: "GA4 is event-based (vs session-based), offers AI-powered predictive metrics, cross-platform tracking, and better privacy compliance. It's a complete redesign." },
  { q: "Can you set up tracking for my ad campaigns?", a: "Yes. We implement UTM tracking, conversion APIs, server-side tracking, and attribution models across Google Ads, Meta, TikTok, and all your marketing channels." },
  { q: "How do you present reports?", a: "We build real-time dashboards in Looker Studio (Google Data Studio) plus deliver monthly written reports with insights, trends, and strategic recommendations." },
];

export default function AnalyticsReporting() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-400 shadow-lg"><LineChart className="h-7 w-7 text-white" /></div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Analytics & Reporting</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Make data-driven decisions with comprehensive analytics, custom dashboards, and actionable insights that show exactly where your marketing budget delivers results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal><div className="mt-10 grid gap-4 sm:grid-cols-2">{included.map((item, i) => (<ScrollReveal key={item} delay={i * 0.05}><div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" /><span className="text-sm">{item}</span></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our Analytics Process</h2></ScrollReveal><div className="mt-10 space-y-6">{process.map((step, i) => (<AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden"><div className="h-0.5 w-full bg-gradient-to-r from-cyan-500 to-blue-400" /><div className="flex items-start gap-4 p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-sm font-bold text-cyan-400">{step.step}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div></div></AnimatedCard>))}</div></section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal><div className="mt-10 space-y-4">{faqs.map((faq, i) => (<ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Ready to See What&apos;s Working?</h2><p className="mt-3 text-muted">Get clarity on your marketing performance and make smarter decisions.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Get Your Analytics Audit <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal></section>
    </>
  );
}
