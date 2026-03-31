"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Contact Us
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Let&apos;s Work Together
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Ready to take your marketing to the next level? Get in touch and
          let&apos;s discuss how we can help.
        </p>
      </section>

      {/* Form + Info */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Form */}
          <div className="rounded-xl border border-card-border bg-card-bg p-8">
            {submitted ? (
              <div className="flex h-full items-center justify-center text-center">
                <div>
                  <div className="text-4xl">&#10003;</div>
                  <h3 className="mt-4 text-xl font-semibold">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-muted">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-sm font-medium"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg border border-card-border bg-background px-4 py-2.5 text-foreground outline-none transition-colors focus:border-accent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-card-border bg-background px-4 py-2.5 text-foreground outline-none transition-colors focus:border-accent"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-card-border bg-background px-4 py-2.5 text-foreground outline-none transition-colors focus:border-accent"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-accent py-3 font-medium text-white transition-opacity hover:opacity-90"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold">Main Office</h3>
              <div className="mt-2 text-muted">
                <p className="font-medium text-foreground/80">SpiritZone Limited</p>
                <p className="text-sm">Company No: 77678402</p>
                <p className="mt-1 text-sm leading-relaxed">
                  Units 1909-13, 19/F., Tai Yau Building,<br />
                  181 Johnston Road, Wanchai, Hong Kong
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Milano Office</h3>
              <div className="mt-2 text-sm text-muted leading-relaxed">
                <p>Via Brera 15</p>
                <p>20121 Milano MI, Italy</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <a
                href="tel:+393371686465"
                className="mt-2 block text-accent transition-opacity hover:opacity-80"
              >
                +39 337 1686465
              </a>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Email</h3>
              <a
                href="mailto:info@spiritzone.com"
                className="mt-2 block text-accent transition-opacity hover:opacity-80"
              >
                info@spiritzone.com
              </a>
            </div>
            <div className="rounded-xl border border-card-border bg-card-bg p-6">
              <h3 className="font-semibold">Free Consultation</h3>
              <p className="mt-2 text-sm text-muted">
                Not sure where to start? Book a free 30-minute consultation and
                we&apos;ll help you identify the best strategy for your
                business.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
