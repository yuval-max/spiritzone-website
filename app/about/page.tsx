import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About SpiritZone | AI Digital Marketing Agency Milano",
  description:
    "SpiritZone is a Milano-based digital marketing agency. Google Partner, Meta Partner, HubSpot Certified. Learn about our team, values, and mission.",
};

const values = [
  {
    title: "Innovation First",
    description:
      "We stay ahead of the curve, integrating the latest AI technology into every strategy we build.",
  },
  {
    title: "Data-Driven",
    description:
      "Every decision is backed by data. We measure, analyze, and optimize to ensure real results.",
  },
  {
    title: "Transparency",
    description:
      "Clear communication, honest reporting, and full visibility into your campaigns at all times.",
  },
  {
    title: "Results Focused",
    description:
      "We measure success by your growth. Our strategies are designed to deliver tangible business outcomes.",
  },
];

const team = [
  { name: "Yuval", role: "Founder & CEO" },
  { name: "Marco R.", role: "Head of SEO" },
  { name: "Sofia L.", role: "AI Strategy Lead" },
  { name: "David K.", role: "Creative Director" },
  { name: "Elena P.", role: "PPC Manager" },
  { name: "Alex T.", role: "Full-Stack Developer" },
];

const whyUs = [
  {
    title: "AI-First Approach",
    description:
      "We don't just use AI — we build entire strategies around it. Our workflows combine multiple AI tools for results that traditional agencies can't match.",
  },
  {
    title: "Proven Track Record",
    description:
      "120+ clients, 500+ campaigns, and consistent 5x average ROI. We let our results speak for themselves.",
  },
  {
    title: "Full-Stack Capabilities",
    description:
      "From SEO and PPC to web development and design — you get one team that handles everything, not a dozen vendors.",
  },
  {
    title: "Cutting-Edge Toolkit",
    description:
      "We invest in 30+ premium tools so you don't have to. Ahrefs, SEMrush, HubSpot, ChatGPT Enterprise — all included.",
  },
];

const partners = [
  { name: "Google Partner", logo: "/partners/google-partner.png" },
  { name: "Meta Business Partner", logo: "/partners/meta-partner.png" },
  { name: "LinkedIn", logo: "/partners/linkedin.png" },
  { name: "TikTok Marketing Partners", logo: "/partners/tiktok-partners.png" },
  { name: "Shopify Partners", logo: "/partners/shopify-partners.png" },
  { name: "Google Analytics", logo: "/partners/google-analytics.png" },
  { name: "Microsoft Clarity", logo: "/partners/microsoft-clarity.jpg" },
];

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          About Us
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Marketing Meets Intelligence
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          SpiritZone is a digital agency based in Milano, specializing in
          AI-powered marketing solutions. We help businesses transform their
          digital presence and achieve measurable growth.
        </p>
      </section>

      {/* Story */}
      <section className="border-y border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">Our Story</h2>
              <p className="mt-4 text-muted">
                Founded with a vision to bridge the gap between artificial
                intelligence and marketing, SpiritZone has grown into a trusted
                partner for businesses across Europe.
              </p>
              <p className="mt-3 text-muted">
                We believe that the future of marketing is intelligent,
                automated, and deeply personalized. Our team combines technical
                expertise with creative thinking to deliver strategies that
                actually work.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Our Mission</h2>
              <p className="mt-4 text-muted">
                To empower businesses with AI-driven marketing strategies that
                deliver real, measurable results. We make advanced technology
                accessible and actionable for brands of all sizes.
              </p>
              <p className="mt-3 text-muted">
                From startups to established enterprises, we tailor our approach
                to each client&apos;s unique needs, ensuring every campaign is
                optimized for maximum impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Why Choose SpiritZone
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
          What sets us apart from every other marketing agency.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {whyUs.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-card-border bg-card-bg p-6"
            >
              <h3 className="text-lg font-semibold text-accent">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Partners */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-light tracking-tight md:text-4xl">
            Proud to Work With
          </h2>
        </div>
        {/* White strip with full-color logos */}
        <div className="mt-10 bg-white py-10">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center justify-center transition-transform hover:scale-110"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={160}
                    height={70}
                    className="h-8 w-auto object-contain sm:h-10 md:h-12"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-2xl px-6 text-center">
          <p className="text-sm text-muted">
            We collaborate with industry-leading platforms to deliver innovative,
            data-driven marketing solutions for your business.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Our Values
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-card-border bg-card-bg p-6"
            >
              <h3 className="text-lg font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm text-muted">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-card-border bg-card-bg">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Meet the Team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted">
            A talented group of marketers, engineers, and strategists united by
            a passion for innovation.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-card-border bg-background p-6 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-bold text-accent">
                  {member.name[0]}
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm text-muted">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="text-2xl font-bold md:text-3xl">
          Ready to Work With the Best?
        </h2>
        <p className="mt-3 text-muted">
          Let&apos;s build a marketing strategy that delivers real results.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
        >
          Get in Touch
        </Link>
      </section>
    </>
  );
}
