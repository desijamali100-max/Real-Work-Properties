import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { CLIENT_INFO } from '../data/properties';
import { BrandLogo } from './BrandLogo';
import { smoothScrollToId } from './ScrollReveal';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#112A20] text-[#E6E0D3] border-t border-[#1D4032]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <BrandLogo variant="light" />

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
            aria-label="Footer Navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollToId(link.id, link.id === 'home' ? 0 : 76);
                }}
                className="text-[#D4CFC2] hover:text-[#D1AE65] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Facebook Link */}
            <a
              href={CLIENT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Real Work Properties on Facebook"
              className="w-9 h-9 rounded-full liquid-glass-btn-primary text-[#FAF8F3] hover:text-[#D1AE65] flex items-center justify-center"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
              </svg>
            </a>

            {/* TikTok Link */}
            <a
              href={CLIENT_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Real Work Properties on TikTok"
              className="w-9 h-9 rounded-full liquid-glass-btn-primary text-[#FAF8F3] hover:text-[#D1AE65] flex items-center justify-center"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.02-.07z" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => smoothScrollToId('home', 0)}
              className="inline-flex items-center gap-2 liquid-glass-btn-primary text-xs font-medium text-[#D1AE65] hover:text-white rounded-full px-4 py-2 cursor-pointer whitespace-nowrap"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#A5B3AA]">
          <p>© 2026 {CLIENT_INFO.businessName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D1AE65]" aria-hidden="true" />
              <span>{CLIENT_INFO.location}</span>
            </span>
            <a
              href={CLIENT_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#D1AE65] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#D1AE65]" aria-hidden="true" />
              <span>{CLIENT_INFO.phoneDisplay}</span>
            </a>
            <a
              href={CLIENT_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#D1AE65] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D1AE65]" aria-hidden="true" />
              <span>{CLIENT_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
