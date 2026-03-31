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
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
                aria-label="X (Twitter)"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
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
