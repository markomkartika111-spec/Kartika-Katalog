import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { navConfig, siteConfig } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-lg font-bold text-white">K</span>
            <span className="font-display text-lg font-bold text-ink">{siteConfig.shortName}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-ink-soft">{siteConfig.tagline}</p>
          <div className="mt-4 flex gap-2">
            <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-line hover:bg-base" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Navigasi</h3>
          <ul className="mt-3 space-y-2">
            {navConfig.main.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring text-sm text-ink-soft hover:text-accent">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Kontak</h3>
          <ul className="mt-3 space-y-3 text-sm text-ink-soft">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{siteConfig.contact.address}</span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{siteConfig.contact.phone}</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{siteConfig.contact.email}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Jam Operasional</h3>
          <p className="mt-3 text-sm text-ink-soft">{siteConfig.contact.hours}</p>
          <p className="spec-chip mt-4 text-xs text-ink-soft">© {new Date().getFullYear()} {siteConfig.name}</p>
        </div>
      </Container>
    </footer>
  );
}
