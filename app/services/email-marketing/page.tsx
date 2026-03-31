import type { Metadata } from "next";
import Link from "next/link";
import { Mail, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Email Marketing Services | Automation & Campaigns | SpiritZone",
  description:
    "Email marketing services with AI-powered automation. Newsletter campaigns, drip sequences, cart abandonment flows, segmentation, and A/B testing. Drive repeat sales and nurture leads.",
  keywords: ["email marketing", "email automation", "newsletter campaigns", "drip sequences", "cart abandonment", "email segmentation", "Mailchimp", "ActiveCampaign"],
};

const included = [
  "Email strategy & campaign planning",
  "Automated drip sequences & workflows",
  "Newsletter design & copywriting",
  "Cart abandonment recovery flows",
  "Welcome series & onboarding sequences",
  "List segmentation & personalization",
  "A/B testing (subject lines, content, send times)",
  "Email template design & branding",
  "Deliverability optimization",
  "Performance analytics & revenue attribution",
];

const process = [
  { step: "01", title: "Audit & Strategy", description: "We review your current email setup, list health, and performance to build a roadmap for growth." },
  { step: "02", title: "Setup & Automation", description: "We build automated flows — welcome series, abandoned cart, post-purchase, win-back — that run 24/7." },
  { step: "03", title: "Campaign Execution", description: "We design and send targeted campaigns with compelling copy, personalization, and optimized send times." },
  { step: "04", title: "Test & Optimize", description: "We continuously A/B test every element — subject lines, content, CTAs, timing — to maximize opens and conversions." },
];

const faqs = [
  { q: "Which email platforms do you work with?", a: "We work with Mailchimp, ActiveCampaign, Klaviyo, HubSpot, Brevo (formerly Sendinblue), and can integrate with most major ESPs." },
  { q: "How do you grow my email list?", a: "Through optimized signup forms, lead magnets, landing pages, and integration with your other marketing channels — all GDPR-compliant." },
  { q: "What's a good open rate?", a: "Industry average is 20-25%. Our clients typically achieve 30-45% open rates through proper segmentation, personalization, and send-time optimization." },
  { q: "Can email marketing work for B2B?", a: "Absolutely. B2B email nurture sequences are one of the highest-ROI marketing channels. We build sequences that educate, build trust, and drive demos." },
];

export default function EmailMarketing() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 shadow-lg"><Mail className="h-7 w-7 text-white" /></div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Email Marketing</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Drive repeat purchases and nurture leads with automated email campaigns powered by AI personalization, segmentation, and smart send-time optimization.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal><div className="mt-10 grid gap-4 sm:grid-cols-2">{included.map((item, i) => (<ScrollReveal key={item} delay={i * 0.05}><div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" /><span className="text-sm">{item}</span></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our Email Marketing Process</h2></ScrollReveal><div className="mt-10 space-y-6">{process.map((step, i) => (<AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden"><div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 to-blue-400" /><div className="flex items-start gap-4 p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-sm font-bold text-indigo-400">{step.step}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div></div></AnimatedCard>))}</div></section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal><div className="mt-10 space-y-4">{faqs.map((faq, i) => (<ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Ready to Turn Emails Into Revenue?</h2><p className="mt-3 text-muted">Let&apos;s build email sequences that nurture, convert, and retain.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Start Email Marketing <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal></section>
    </>
  );
}
