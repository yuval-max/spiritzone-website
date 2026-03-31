import type { Metadata } from "next";
import Link from "next/link";
import { Code, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Web Development Services | Next.js, React, E-Commerce | SpiritZone",
  description:
    "Professional web development services. Next.js, React, e-commerce, performance optimization, and mobile-first design. We build fast, SEO-optimized websites that convert visitors into customers.",
  keywords: ["web development", "Next.js development", "React development", "e-commerce development", "website design", "web agency Milano", "Shopify development"],
};

const included = [
  "Custom Next.js & React development",
  "E-commerce solutions (Shopify, WooCommerce, custom)",
  "Mobile-first responsive design",
  "Performance & Core Web Vitals optimization",
  "CMS integration (Sanity, Strapi, WordPress)",
  "SEO-optimized architecture & structure",
  "API integrations & third-party connections",
  "SSL, security, and hosting setup on Vercel",
  "Analytics & conversion tracking integration",
  "Post-launch support & maintenance",
];

const process = [
  { step: "01", title: "Discovery & Planning", description: "We understand your business goals, target audience, and technical requirements to design the perfect solution." },
  { step: "02", title: "Design & Prototype", description: "We create UI/UX designs and interactive prototypes for your approval before writing a single line of code." },
  { step: "03", title: "Development", description: "Our engineers build your site with clean, modern code — optimized for speed, SEO, and accessibility." },
  { step: "04", title: "Launch & Optimize", description: "We deploy on Vercel, set up monitoring, and continuously optimize performance and conversion rates." },
];

const faqs = [
  { q: "What technologies do you use?", a: "We primarily build with Next.js, React, TypeScript, and Tailwind CSS deployed on Vercel. For e-commerce, we work with Shopify, WooCommerce, and custom solutions." },
  { q: "How long does a website take to build?", a: "A standard marketing website takes 4-8 weeks. Complex e-commerce or web applications take 8-16 weeks depending on scope." },
  { q: "Do you provide ongoing maintenance?", a: "Yes. We offer maintenance packages that include security updates, performance monitoring, content updates, and technical support." },
  { q: "Will my website be SEO-friendly?", a: "Absolutely. Every site we build is architected for SEO — fast loading, semantic HTML, proper meta tags, structured data, and mobile-optimized." },
];

export default function WebDevelopment() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Link href="/services" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent">&larr; All Services</Link>
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 shadow-lg"><Code className="h-7 w-7 text-white" /></div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Web Development</h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">Modern, high-performance websites built with cutting-edge technology. We create fast, beautiful, conversion-focused web experiences that rank on Google.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">What&apos;s Included</h2></ScrollReveal><div className="mt-10 grid gap-4 sm:grid-cols-2">{included.map((item, i) => (<ScrollReveal key={item} delay={i * 0.05}><div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" /><span className="text-sm">{item}</span></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Our Development Process</h2></ScrollReveal><div className="mt-10 space-y-6">{process.map((step, i) => (<AnimatedCard key={step.step} delay={i * 0.1} className="p-0 overflow-hidden"><div className="h-0.5 w-full bg-gradient-to-r from-emerald-500 to-teal-400" /><div className="flex items-start gap-4 p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-bold text-emerald-400">{step.step}</span><div><h3 className="font-semibold">{step.title}</h3><p className="mt-1 text-sm text-muted">{step.description}</p></div></div></AnimatedCard>))}</div></section>

      <section className="border-t border-card-border bg-card-bg"><div className="mx-auto max-w-6xl px-6 py-16"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Frequently Asked Questions</h2></ScrollReveal><div className="mt-10 space-y-4">{faqs.map((faq, i) => (<ScrollReveal key={faq.q} delay={i * 0.1}><div className="rounded-xl border border-card-border bg-background p-6"><h3 className="font-semibold">{faq.q}</h3><p className="mt-2 text-sm text-muted">{faq.a}</p></div></ScrollReveal>))}</div></div></section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center"><ScrollReveal><h2 className="text-2xl font-bold md:text-3xl">Ready to Build Something Amazing?</h2><p className="mt-3 text-muted">Let&apos;s discuss your project and create a website that converts.</p><div className="mt-6 flex flex-wrap justify-center gap-4"><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105">Start Your Project <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal></section>
    </>
  );
}
