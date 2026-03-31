import type { Metadata } from "next";
import Link from "next/link";
import { PenTool, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Content Marketing Services | Blog, Video & AI Content | SpiritZone",
  description:
    "Content marketing services that drive traffic, build authority, and convert. Blog writing, AI-assisted content, video production, thought leadership, and content strategy.",
  keywords: ["content marketing", "blog writing", "content strategy", "AI content", "video marketing", "thought leadership", "content agency", "SEO content"],
};

const included = [
  "Content strategy & editorial calendar",
  "Blog & article writing (SEO-optimized)",
  "AI-assisted content creation at scale",
  "Video script writing & production",
  "Thought leadership & guest posting",
  "Social media content creation",
  "Infographic & visual content design",
  "Content distribution & promotion",
  "Content performance analytics",
  "Content refresh & optimization",
];

const process = [
  { step: "01", title: "Content Audit", description: "We analyze your existing content, identify gaps, and research what your audience wants to read." },
  { step: "02", title: "Strategy & Calendar", description: "We build a content plan targeting high-value keywords and topics that drive traffic and conversions." },
  { step: "03", title: "Create & Optimize", description: "Our team writes, designs, and produces content optimized for search and engagement." },
  { step: "04", title: "Distribute & Measure", description: "We promote content across channels and track performance to double down on what works." },
];

const faqs = [
  { q: "Do you use AI to write content?", a: "We use AI as a tool, not a replacement. AI helps with research, outlines, and drafts, but every piece is reviewed, refined, and enhanced by human experts." },
  { q: "How often should we publish content?", a: "Consistency matters more than frequency. We typically recommend 4-8 blog posts per month for optimal SEO impact, but we tailor this to your resources and goals." },
  { q: "Can content marketing really drive sales?", a: "Absolutely. Well-executed content marketing builds trust, captures search traffic, nurtures leads, and supports every stage of the buyer journey." },
  { q: "Do you handle content for multiple languages?", a: "Yes. We create content in English and Italian, and can coordinate translations for other European languages." },
];

export default function ContentMarketing() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-green-400 shadow-lg"><PenTool className="h-7 w-7 text-white" /></div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Content Marketing</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Engage your audience with high-quality content that drives traffic, builds trust, and converts readers into loyal customers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal><div className="mt-10 grid gap-4 sm:grid-cols-2">{included.map((item, i) => (<ScrollReveal key={item} delay={i * 0.05}><div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" /><span className="text-sm">{item}</span></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our Content Process</h2></ScrollReveal><div className="mt-10 space-y-6">{process.map((step, i) => (<AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden"><div className="h-0.5 w-full bg-gradient-to-r from-teal-500 to-green-400" /><div className="flex items-start gap-4 p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-500/10 text-sm font-bold text-teal-400">{step.step}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div></div></AnimatedCard>))}</div></section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal><div className="mt-10 space-y-4">{faqs.map((faq, i) => (<ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Ready to Build Your Content Engine?</h2><p className="mt-3 text-muted">Let&apos;s create content that ranks, engages, and converts.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-green-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Get Started <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal></section>
    </>
  );
}
