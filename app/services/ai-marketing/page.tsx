import type { Metadata } from "next";
import Link from "next/link";
import { Bot, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "AI Marketing Services | AI-Powered Campaigns | SpiritZone",
  description:
    "AI marketing services that automate campaigns, personalize customer experiences, and maximize ROI. ChatGPT, Claude AI, and predictive analytics for smarter marketing.",
  keywords: ["AI marketing", "AI advertising", "marketing automation", "predictive analytics", "AI chatbots", "personalization", "machine learning marketing"],
};

const included = [
  "AI-powered audience targeting & segmentation",
  "Predictive analytics & customer behavior modeling",
  "Automated email & SMS marketing sequences",
  "AI content generation & optimization",
  "Chatbot development & conversational AI",
  "Dynamic ad creative optimization",
  "Customer journey personalization",
  "AI-driven A/B testing at scale",
  "Marketing attribution modeling",
  "Performance dashboards with AI insights",
];

const process = [
  { step: "01", title: "Data Assessment", description: "We analyze your existing data, customer segments, and marketing stack to identify AI opportunities." },
  { step: "02", title: "AI Strategy Design", description: "We design a custom AI marketing plan with specific use cases, tools, and expected outcomes." },
  { step: "03", title: "Implementation", description: "We deploy AI tools across your marketing channels — ads, email, content, and customer experience." },
  { step: "04", title: "Train & Optimize", description: "AI models improve over time. We continuously feed data, test variations, and refine for peak performance." },
];

const faqs = [
  { q: "What AI tools do you use?", a: "We work with ChatGPT Enterprise, Claude AI, Jasper, custom ML models, and integrate with platforms like HubSpot, Google Ads AI, and Meta's Advantage+." },
  { q: "Is AI marketing suitable for small businesses?", a: "Absolutely. AI levels the playing field by automating tasks that would otherwise require a large team, making enterprise-level marketing accessible to any business." },
  { q: "How do you measure AI marketing success?", a: "We track ROI, conversion rates, cost per acquisition, customer lifetime value, and engagement metrics — all compared against pre-AI baselines." },
  { q: "Will AI replace my marketing team?", a: "No. AI augments your team's capabilities. It handles data analysis, personalization, and automation while your team focuses on strategy and creativity." },
];

export default function AIMarketing() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-400 shadow-lg">
              <Bot className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">AI Marketing</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Harness the power of artificial intelligence to automate campaigns, personalize experiences, and maximize your marketing ROI with cutting-edge AI tools.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {included.map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.05}>
                <div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" /><span className="text-sm">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our AI Marketing Process</h2></ScrollReveal>
        <div className="mt-10 space-y-6">
          {process.map((step, i) => (
            <AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden">
              <div className="h-0.5 w-full bg-gradient-to-r from-violet-500 to-purple-400" />
              <div className="flex items-start gap-4 p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-sm font-bold text-violet-400">{step.step}</span>
                <div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">Ready to Supercharge Your Marketing With AI?</h2>
          <p className="mt-3 text-muted">Discover how AI can transform your marketing performance.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Get Started With AI Marketing <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/tools" className="rounded-xl border border-card-border px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent">See Our AI Tools</Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
