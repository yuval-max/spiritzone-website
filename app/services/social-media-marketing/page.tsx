import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Social Media Marketing Services | Instagram, TikTok, LinkedIn | SpiritZone",
  description:
    "Expert social media marketing services. Strategy, content creation, community management, and paid social campaigns across Instagram, TikTok, Facebook, LinkedIn, and more.",
  keywords: ["social media marketing", "Instagram marketing", "TikTok marketing", "LinkedIn marketing", "social media agency", "social media management", "influencer marketing"],
};

const included = [
  "Social media strategy & content calendar",
  "Instagram, TikTok & Reels content creation",
  "Facebook & LinkedIn campaign management",
  "Community management & engagement",
  "Influencer partnership outreach",
  "Social commerce & shoppable posts setup",
  "Paid social advertising (Meta, TikTok, LinkedIn)",
  "Brand voice & visual guidelines",
  "Social listening & trend monitoring",
  "Monthly analytics & growth reports",
];

const process = [
  { step: "01", title: "Brand Audit", description: "We analyze your current social presence, audience demographics, competitors, and identify growth opportunities." },
  { step: "02", title: "Strategy & Calendar", description: "We create a platform-specific content strategy with a monthly calendar aligned to your business goals." },
  { step: "03", title: "Content & Community", description: "Our team creates engaging content, manages your community, and builds authentic relationships with your audience." },
  { step: "04", title: "Amplify & Grow", description: "We run paid campaigns to amplify top-performing content and accelerate follower growth and conversions." },
];

const faqs = [
  { q: "Which social media platforms should my business be on?", a: "It depends on your audience. B2B typically focuses on LinkedIn, while B2C thrives on Instagram and TikTok. We help you identify where your audience spends time." },
  { q: "Do you create the content or do we need to?", a: "We handle everything — strategy, copywriting, graphics, and short-form video. You just approve and we publish." },
  { q: "How do you measure social media ROI?", a: "We track engagement rates, follower growth, website traffic from social, lead generation, and direct sales attribution." },
  { q: "Do you work with influencers?", a: "Yes. We identify, vet, and manage influencer partnerships that align with your brand values and target audience." },
];

export default function SocialMediaMarketing() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-400 shadow-lg"><Smartphone className="h-7 w-7 text-white" /></div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Social Media Marketing</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Build engaged communities and drive conversions with strategic social media campaigns across Instagram, TikTok, Facebook, LinkedIn, and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal><div className="mt-10 grid gap-4 sm:grid-cols-2">{included.map((item, i) => (<ScrollReveal key={item} delay={i * 0.05}><div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-pink-400" /><span className="text-sm">{item}</span></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our Social Media Process</h2></ScrollReveal><div className="mt-10 space-y-6">{process.map((step, i) => (<AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden"><div className="h-0.5 w-full bg-gradient-to-r from-pink-500 to-rose-400" /><div className="flex items-start gap-4 p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-500/10 text-sm font-bold text-pink-400">{step.step}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div></div></AnimatedCard>))}</div></section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal><div className="mt-10 space-y-4">{faqs.map((faq, i) => (<ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Ready to Grow Your Social Presence?</h2><p className="mt-3 text-muted">Let&apos;s build a social media strategy that drives real business results.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Start Growing Today <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal></section>
    </>
  );
}
