import type { Metadata } from "next";
import Link from "next/link";
import {
  Home, Globe, BarChart3, Megaphone, Search, Smartphone,
  Star, TrendingUp, Users, CheckCircle, ArrowRight, ExternalLink,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedCard from "@/components/AnimatedCard";

export const metadata: Metadata = {
  title: "Real Estate Marketing Partner | Luxury Villa Rentals | SpiritZone",
  description:
    "SpiritZone is the marketing and development partner for luxury villa rental projects. We handle digital strategy, booking platform integration (Booking.com, Airbnb, Agoda), SEO, and online growth for real estate brands.",
  keywords: [
    "real estate marketing",
    "villa rental marketing",
    "luxury property marketing",
    "Booking.com marketing",
    "Airbnb marketing",
    "vacation rental SEO",
    "property listing optimization",
    "real estate digital agency",
  ],
};

const projects = [
  {
    name: "Trayas Villas",
    url: "https://trayasvillas.com/",
    description:
      "Luxury villa rental experience with premium amenities, designed for travelers seeking exclusive getaways. We handle the complete digital presence — website, SEO, booking platform management, and marketing campaigns.",
    services: ["Website Development", "SEO Optimization", "Booking.com Integration", "Airbnb Management", "Content Marketing"],
  },
  {
    name: "Dreamy Ocean Villa",
    url: "https://dreamyoceanvilla.com/",
    description:
      "An oceanfront luxury villa experience. We built the brand identity, developed the website, and manage all online booking channels to maximize occupancy and revenue.",
    services: ["Brand Identity", "Web Development", "Agoda Integration", "Social Media Marketing", "Photography Direction"],
  },
];

const platforms = [
  { name: "Booking.com", description: "Listing optimization, pricing strategy, and review management on the world's largest travel platform." },
  { name: "Airbnb", description: "Superhost strategy, listing SEO, professional photography, and guest experience optimization." },
  { name: "Agoda", description: "Market-specific optimization for Asian travelers with localized content and competitive pricing." },
];

const services = [
  { icon: Globe, title: "Website Development", description: "Custom-built, SEO-optimized websites that showcase your properties and drive direct bookings.", gradient: "from-blue-500 to-cyan-400" },
  { icon: Search, title: "Property SEO", description: "Rank for high-intent keywords like 'luxury villa rental [location]' and drive organic traffic.", gradient: "from-emerald-500 to-teal-400" },
  { icon: Megaphone, title: "Paid Advertising", description: "Google Ads and Meta campaigns targeting travelers searching for accommodation in your area.", gradient: "from-yellow-500 to-orange-400" },
  { icon: Smartphone, title: "Social Media", description: "Instagram and TikTok content that showcases your property lifestyle and attracts bookings.", gradient: "from-pink-500 to-rose-400" },
  { icon: BarChart3, title: "Revenue Optimization", description: "Dynamic pricing strategies, occupancy analysis, and channel management to maximize revenue.", gradient: "from-violet-500 to-purple-400" },
  { icon: Star, title: "Review Management", description: "Reputation management across all platforms to maintain high ratings and build trust.", gradient: "from-amber-500 to-yellow-400" },
];

const results = [
  { metric: "+280%", label: "Booking Increase" },
  { metric: "95%", label: "Avg. Occupancy" },
  { metric: "4.9", label: "Guest Rating" },
  { metric: "+350%", label: "Organic Traffic" },
];

export default function RealEstate() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[70vh] flex items-center">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/luxury-villa.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <ScrollReveal>
            <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
              Real Estate Partner
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Marketing & Development for{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Luxury Villa Rentals
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              SpiritZone is the digital partner behind luxury villa rental
              brands. We handle everything — website development, SEO, booking
              platform integration, and marketing campaigns that fill rooms.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105"
              >
                Partner With Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Results */}
      <section className="border-y border-card-border bg-card-bg">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {results.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 md:text-4xl">{stat.metric}</div>
                <div className="mt-2 text-sm text-muted">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">Our Projects</h2>
          <p className="mt-2 text-muted">Luxury properties we market and manage.</p>
        </ScrollReveal>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <AnimatedCard key={project.name} delay={i * 0.15} className="p-0 overflow-hidden">
              <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-cyan-400" />
              <div className="p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{project.name}</h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-emerald-400 transition-opacity hover:opacity-80"
                  >
                    Visit <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-3 text-sm text-muted">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.services.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Booking Platforms */}
      <section className="border-y border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal>
            <h2 className="text-2xl font-bold md:text-3xl">Booking Platform Management</h2>
            <p className="mt-2 text-muted">We optimize your listings across all major booking platforms.</p>
          </ScrollReveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {platforms.map((platform, i) => (
              <AnimatedCard key={platform.name} delay={i * 0.1} className="p-6">
                <h3 className="text-lg font-bold">{platform.name}</h3>
                <p className="mt-2 text-sm text-muted">{platform.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Services for Real Estate */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">What We Do for Real Estate</h2>
          <p className="mt-2 text-muted">Full-service digital marketing tailored for property businesses.</p>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedCard key={service.title} delay={i * 0.08} className="p-0 overflow-hidden">
                <div className={`h-0.5 w-full bg-gradient-to-r ${service.gradient}`} />
                <div className="p-6">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${service.gradient} shadow-lg`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-3 font-semibold">{service.title}</h3>
                  <p className="mt-1 text-sm text-muted">{service.description}</p>
                </div>
              </AnimatedCard>
            );
          })}
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal>
            <h2 className="text-2xl font-bold md:text-3xl">Why Real Estate Brands Choose SpiritZone</h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              "We understand the hospitality and real estate market inside out",
              "Direct integration with Booking.com, Airbnb, and Agoda APIs",
              "AI-powered pricing and occupancy optimization",
              "Professional photography and video direction for listings",
              "Multilingual marketing targeting international travelers",
              "Proven track record — 95% average occupancy for our properties",
            ].map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.05}>
                <div className="flex items-start gap-3 rounded-lg border border-card-border bg-background p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span className="text-sm">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <ScrollReveal>
          <h2 className="text-2xl font-bold md:text-3xl">
            Have a Property That Needs More Bookings?
          </h2>
          <p className="mt-3 text-muted">
            Let&apos;s discuss how we can fill your rooms and grow your rental
            business.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-6 py-3 font-semibold text-white transition-all hover:scale-105"
            >
              Get in Touch <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/portfolio"
              className="rounded-xl border border-card-border px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              See All Case Studies
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
