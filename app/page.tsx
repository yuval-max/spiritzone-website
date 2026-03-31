"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search, Bot, Code, Smartphone, DollarSign, Mail,
  ShoppingCart, Lightbulb, Home as HomeIcon, HeartPulse, CreditCard,
  Hotel, GraduationCap, Scale,
} from "lucide-react";
import VideoBackground from "@/components/VideoBackground";
import GradientOrbs from "@/components/GradientOrbs";
import GridBackground from "@/components/GridBackground";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";
import AnimatedCounter from "@/components/AnimatedCounter";
import FloatingElement from "@/components/FloatingElement";
import type { LucideIcon } from "lucide-react";

const services: { icon: LucideIcon; title: string; description: string; gradient: string; slug: string }[] = [
  { icon: Search, title: "SEO Optimization", description: "Data-driven SEO strategies that boost your rankings and drive organic traffic.", gradient: "from-blue-500 to-cyan-400", slug: "seo-optimization" },
  { icon: Bot, title: "AI Marketing", description: "Leverage artificial intelligence to automate and optimize your marketing campaigns.", gradient: "from-violet-500 to-purple-400", slug: "ai-marketing" },
  { icon: Code, title: "Web Development", description: "Modern, fast, and conversion-focused websites built with cutting-edge tech.", gradient: "from-emerald-500 to-teal-400", slug: "web-development" },
  { icon: Smartphone, title: "Social Media", description: "Engage audiences across platforms with AI-optimized social media campaigns.", gradient: "from-pink-500 to-rose-400", slug: "social-media-marketing" },
  { icon: DollarSign, title: "PPC & Google Ads", description: "Maximize ROI with AI-powered paid advertising across Google, Meta, and TikTok.", gradient: "from-yellow-500 to-orange-400", slug: "ppc-google-ads" },
  { icon: Mail, title: "Email Marketing", description: "Drive repeat purchases with automated email campaigns powered by AI personalization.", gradient: "from-indigo-500 to-blue-400", slug: "email-marketing" },
];

const stats = [
  { value: "120+", label: "Clients Worldwide" },
  { value: "500+", label: "Campaigns Delivered" },
  { value: "5x", label: "Average ROI" },
  { value: "98%", label: "Client Retention" },
];

const industries: { icon: LucideIcon; name: string; gradient: string }[] = [
  { icon: ShoppingCart, name: "E-Commerce", gradient: "from-blue-500 to-cyan-400" },
  { icon: Lightbulb, name: "SaaS & Tech", gradient: "from-violet-500 to-purple-400" },
  { icon: HomeIcon, name: "Real Estate", gradient: "from-emerald-500 to-teal-400" },
  { icon: HeartPulse, name: "Healthcare", gradient: "from-red-500 to-rose-400" },
  { icon: CreditCard, name: "Finance", gradient: "from-yellow-500 to-amber-400" },
  { icon: Hotel, name: "Hospitality", gradient: "from-pink-500 to-fuchsia-400" },
  { icon: GraduationCap, name: "Education", gradient: "from-indigo-500 to-blue-400" },
  { icon: Scale, name: "Legal", gradient: "from-slate-400 to-zinc-300" },
];

const testimonials = [
  {
    quote:
      "SpiritZone transformed our digital presence. Their AI-powered SEO strategy delivered a 340% increase in organic traffic within 6 months.",
    name: "Marco V.",
    role: "CEO, Fashion E-Commerce Brand",
  },
  {
    quote:
      "The ROI on our Google Ads campaigns improved by 4x after switching to SpiritZone. Their team truly understands performance marketing.",
    name: "Sarah K.",
    role: "Marketing Director, SaaS Platform",
  },
  {
    quote:
      "Working with SpiritZone feels like having an in-house marketing team powered by the best AI tools in the industry. Exceptional results.",
    name: "David L.",
    role: "Founder, Tech Startup",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero with Video Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Astronaut video background */}
        <VideoBackground src="/videos/astronaut.mp4" overlay="none" />

        {/* Layered overlays for depth + readability */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-background/40" />
        <div className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: "radial-gradient(ellipse at center, transparent 20%, rgba(10,10,10,0.5) 60%, rgba(10,10,10,0.95) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-background via-transparent to-background/60" />

        {/* Content — centered over the sphere */}
        <div className="relative z-[2] mx-auto w-full max-w-4xl px-6 py-24 text-center">
          <motion.h1
            className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-white [text-shadow:0_0_30px_rgba(59,130,246,0.3)]">
              Grow With
            </span>
            <br />
            <span className="animate-gradient-text bg-gradient-to-r from-accent via-accent-purple to-cyan-400 bg-clip-text text-transparent">
              AI-Powered
            </span>
            <br />
            <span className="text-white [text-shadow:0_0_30px_rgba(59,130,246,0.3)]">
              Marketing
            </span>
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-lg text-base text-muted/90 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            We combine cutting-edge AI tools with proven strategies to help
            brands dominate search, scale ads, and drive real revenue.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="animate-pulse-glow rounded-xl bg-accent px-8 py-4 text-center font-semibold text-white transition-all hover:scale-105 active:scale-95"
            >
              Get a Free Strategy Call
            </Link>
            <Link
              href="/portfolio"
              className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-8 py-4 text-center font-semibold text-foreground transition-all hover:border-accent hover:text-accent hover:scale-105 active:scale-95"
            >
              See Our Results
            </Link>
          </motion.div>

        </div>
      </section>


      {/* Services Overview */}
      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            What We Do
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            Full-stack digital marketing services powered by AI — from SEO and
            paid ads to web development and brand strategy.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Link key={service.title} href={`/services/${service.slug}`}>
                <AnimatedCard delay={i * 0.1} className="group/card p-0 overflow-hidden h-full">
                  <div className={`h-1 w-full bg-gradient-to-r ${service.gradient}`} />
                  <div className="p-6">
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
                    <p className="mt-2 text-sm text-muted">{service.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-opacity group-hover/card:opacity-100">
                      Learn more &rarr;
                    </span>
                  </div>
                </AnimatedCard>
              </Link>
            );
          })}
        </div>
        <ScrollReveal delay={0.3}>
          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="text-sm font-medium text-accent transition-opacity hover:opacity-80"
            >
              View All 12 Services &rarr;
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Stats */}
      <section className="relative border-y border-card-border bg-card-bg overflow-hidden">
        <GridBackground />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-16 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <AnimatedCounter
                value={stat.value}
                className="text-3xl font-bold text-accent md:text-4xl"
              />
              <ScrollReveal delay={i * 0.1}>
                <div className="mt-2 text-sm text-muted">{stat.label}</div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            Industries We Serve
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            Specialized marketing strategies for every industry — we understand
            your market, your customers, and your competition.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <AnimatedCard
                key={industry.name}
                delay={i * 0.08}
                className="group/ind p-6 text-center"
              >
                <div className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${industry.gradient} shadow-lg transition-transform group-hover/ind:scale-110`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <div className="mt-3 text-sm font-semibold">{industry.name}</div>
              </AnimatedCard>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative border-y border-card-border bg-card-bg overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
              What Our Clients Say
            </h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <AnimatedCard
                key={t.name}
                delay={i * 0.15}
                className="p-6"
              >
                <p className="text-sm italic text-muted">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with Video Background */}
      <section className="relative overflow-hidden">
        <VideoBackground src="/videos/futuristic-colosseum.mp4" overlay="darker" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
          <ScrollReveal>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ready to Dominate Your Market?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Join 120+ businesses that trust SpiritZone to deliver AI-powered
              marketing that drives real revenue growth.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="animate-pulse-glow rounded-lg bg-gradient-to-r from-accent to-accent-purple px-8 py-3 font-medium text-white transition-all hover:scale-105"
              >
                Get Your Free Strategy Call
              </Link>
              <Link
                href="/tools"
                className="rounded-lg border border-card-border px-8 py-3 font-medium text-foreground transition-all hover:border-accent hover:text-accent hover:scale-105"
              >
                Explore Our Tools
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
