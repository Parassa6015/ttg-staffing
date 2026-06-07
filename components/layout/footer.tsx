import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { NAV_LINKS, SITE } from "@/lib/content";

const RESOURCE_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/accessibility", label: "Accessibility Statement" },
] as const;

export function Footer() {
  return (
    <footer className="bg-brand-gradient text-white">
      <div className="container grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo inverted />
          <p className="mt-5 max-w-sm text-balance text-green-100">
            {SITE.tagline}. {SITE.subTagline}.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
          >
            <Mail className="h-4 w-4" />
            {SITE.email}
          </a>
        </div>

        <nav
          className="md:col-span-3 md:col-start-7"
          aria-label="Footer navigation"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-green-200">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-green-100 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="md:col-span-3" aria-label="Resources">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-green-200">
            Resources
          </h2>
          <ul className="mt-4 space-y-3">
            {RESOURCE_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-green-100 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm text-green-200 sm:flex-row">
          <p>
            © {SITE.copyrightYear} {SITE.name}. All rights reserved.
          </p>
          <p>Connecting Exceptional Talent with Reputable Organizations.</p>
        </div>
      </div>
    </footer>
  );
}
