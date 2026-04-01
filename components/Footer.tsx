import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <Image src="/logo.png" alt="SpiritZone" width={160} height={45} className="h-10 w-auto brightness-150 mix-blend-screen" />
            </Link>
            <p className="mt-3 text-sm text-muted">
              AI-powered digital marketing agency based in Milano. We help
              brands grow with data-driven strategies and cutting-edge AI tools.
            </p>
            {/* Social links */}
            <div className="mt-4 flex gap-4">
              <a
                href="https://www.linkedin.com/company/spiritzone-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a
                href="https://t.me/spiritzone"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
                aria-label="Telegram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
              Pages
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/tools", label: "Our Tools" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/blog", label: "Blog" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
              Services
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "SEO Optimization", href: "/services/seo-optimization" },
                { label: "AI Marketing", href: "/services/ai-marketing" },
                { label: "PPC & Google Ads", href: "/services/ppc-google-ads" },
                { label: "Social Media Marketing", href: "/services/social-media-marketing" },
                { label: "Web Development", href: "/services/web-development" },
                { label: "Content Marketing", href: "/services/content-marketing" },
                { label: "Email Marketing", href: "/services/email-marketing" },
                { label: "Analytics & Reporting", href: "/services/analytics-reporting" },
              ].map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
              Main Office
            </h4>
            <div className="flex flex-col gap-3 text-sm text-muted">
              <div>
                <p className="font-medium text-foreground/80">SpiritZone Limited</p>
                <p className="text-xs">Company No: 77678402</p>
                <p className="mt-1 text-xs leading-relaxed">
                  Units 1909-13, 19/F., Tai Yau Building,<br />
                  181 Johnston Road, Wanchai, Hong Kong
                </p>
              </div>
              <div className="border-t border-card-border pt-3">
                <p className="font-medium text-foreground/80">Milano, Italy</p>
                <p className="text-xs leading-relaxed">
                  Via Brera 15<br />
                  20121 Milano MI
                </p>
              </div>
              <a
                href="tel:+393371686465"
                className="transition-colors hover:text-foreground"
              >
                +39 337 1686465
              </a>
              <a
                href="mailto:info@spiritzone.com"
                className="transition-colors hover:text-foreground"
              >
                info@spiritzone.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: Real Estate Partner + Copyright */}
        <div className="mt-8 border-t border-card-border pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2 text-xs text-muted">
              <span>&copy; {new Date().getFullYear()} SpiritZone Ltd. All rights reserved.</span>
            </div>
            <Link
              href="/real-estate"
              className="group flex items-center gap-2 text-xs text-muted transition-colors hover:text-accent"
            >
              <span className="font-medium">SpiritZone Limited</span>
              <span className="text-muted/50">|</span>
              <span>Real Estate Partner</span>
              <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="mt-4 text-center text-xs text-muted/40 hidden">
          &copy; {new Date().getFullYear()} SpiritZone Ltd. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
