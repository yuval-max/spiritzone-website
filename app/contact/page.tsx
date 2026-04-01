"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin, Clock,
  Send, Building2, CheckCircle,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@spiritzone.com",
    href: "mailto:info@spiritzone.com",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+39 337 1686465",
    href: "tel:+393371686465",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    icon: MapPin,
    label: "Locations",
    value: "Hong Kong & Milano",
    href: undefined,
    gradient: "from-violet-500 to-purple-400",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
    href: undefined,
    gradient: "from-orange-500 to-amber-400",
  },
];

const offices = [
  {
    name: "Hong Kong HQ",
    icon: Building2,
    company: "SpiritZone Limited",
    registration: "Company No: 77678402",
    address: "Units 1909-13, 19/F., Tai Yau Building, 181 Johnston Road, Wanchai, Hong Kong",
  },
  {
    name: "Milano Office",
    icon: MapPin,
    company: "European Operations",
    registration: "",
    address: "Via Brera 15, 20121 Milano MI, Italy",
  },
];


export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Video Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden md:min-h-[60vh]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/contact-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <motion.h1
            className="mt-5 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </motion.h1>

          <motion.p
            className="mt-4 max-w-lg text-lg text-muted"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Tell us about your project and we&apos;ll craft a custom marketing
            strategy that drives real, measurable growth.
          </motion.p>
        </div>
      </section>

      {/* Contact Methods Strip */}
      <section className="border-y border-card-border bg-card-bg/50 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-8 md:grid-cols-4">
          {contactMethods.map((method, i) => {
            const Icon = method.icon;
            return (
              <motion.div
                key={method.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                {method.href ? (
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-4 transition-all hover:border-accent/40 hover:scale-[1.02]"
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${method.gradient} shadow-lg`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-muted">{method.label}</p>
                      <p className="truncate text-sm font-semibold group-hover:text-accent transition-colors">{method.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${method.gradient} shadow-lg`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-muted">{method.label}</p>
                      <p className="truncate text-sm font-semibold">{method.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Form + Offices */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Form — takes 3 cols */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="overflow-hidden rounded-2xl border border-card-border bg-card-bg">
              <div className="h-1 w-full bg-gradient-to-r from-accent via-blue-400 to-violet-500" />
              <div className="p-8">
                <h2 className="text-2xl font-bold">Send Us a Message</h2>
                <p className="mt-1 text-sm text-muted">
                  Fill out the form and we&apos;ll get back to you within 24 hours.
                </p>

                {submitted ? (
                  <motion.div
                    className="mt-10 flex flex-col items-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <motion.div
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/25"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                    >
                      <CheckCircle className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="mt-6 text-2xl font-bold">Message Sent!</h3>
                    <p className="mt-2 text-muted">
                      Thank you for reaching out. Our team will review your
                      message and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm text-accent transition-opacity hover:opacity-80"
                    >
                      Send another message &rarr;
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <motion.input
                          type="text"
                          id="name"
                          name="name"
                          required
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                          placeholder="John Doe"
                          animate={focusedField === "name" ? { scale: 1.01 } : { scale: 1 }}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                          Email <span className="text-accent">*</span>
                        </label>
                        <motion.input
                          type="email"
                          id="email"
                          name="email"
                          required
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                          placeholder="john@company.com"
                          animate={focusedField === "email" ? { scale: 1.01 } : { scale: 1 }}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                        placeholder="Your company name"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
                        Service Interested In
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                      >
                        <option value="">Select a service...</option>
                        <option value="seo">SEO Optimization</option>
                        <option value="ai-marketing">AI Marketing</option>
                        <option value="ppc">PPC & Google Ads</option>
                        <option value="social">Social Media Marketing</option>
                        <option value="web">Web Development</option>
                        <option value="content">Content Marketing</option>
                        <option value="email">Email Marketing</option>
                        <option value="analytics">Analytics & Reporting</option>
                        <option value="full">Full-Service Package</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="mb-1.5 block text-sm font-medium">
                        Monthly Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                      >
                        <option value="">Select budget range...</option>
                        <option value="1k-3k">$1,000 - $3,000</option>
                        <option value="3k-5k">$3,000 - $5,000</option>
                        <option value="5k-10k">$5,000 - $10,000</option>
                        <option value="10k-25k">$10,000 - $25,000</option>
                        <option value="25k+">$25,000+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                        Project Details <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        className="w-full resize-none rounded-xl border border-card-border bg-background px-4 py-3 text-foreground outline-none transition-all focus:border-accent focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                        placeholder="Tell us about your business goals, current challenges, and what you'd like to achieve..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-blue-500 py-3.5 font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:shadow-accent/40"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>

          {/* Sidebar — takes 2 cols */}
          <motion.div
            className="space-y-6 lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Offices */}
            {offices.map((office) => {
              const Icon = office.icon;
              return (
                <div
                  key={office.name}
                  className="rounded-2xl border border-card-border bg-card-bg p-6 transition-colors hover:border-accent/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-semibold">{office.name}</h3>
                  </div>
                  <div className="mt-3 space-y-1 text-sm text-muted">
                    <p className="font-medium text-foreground/80">{office.company}</p>
                    {office.registration && (
                      <p className="text-xs">{office.registration}</p>
                    )}
                    <p className="leading-relaxed">{office.address}</p>
                  </div>
                </div>
              );
            })}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { metric: "< 24h", label: "Response Time" },
                { metric: "5.2x", label: "Avg. ROI" },
                { metric: "97%", label: "Retention Rate" },
                { metric: "Global", label: "Reach" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-card-border bg-card-bg p-4 text-center"
                >
                  <div className="text-xl font-bold text-accent">{stat.metric}</div>
                  <div className="mt-0.5 text-[11px] text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
