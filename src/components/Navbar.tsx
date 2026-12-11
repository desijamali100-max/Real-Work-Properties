import { useState, useEffect } from 'react';
import { Calendar, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CLIENT_INFO } from '../data/properties';
import { BrandLogo } from './BrandLogo';
import { smoothScrollToId } from './ScrollReveal';

interface NavbarProps {
  onBookVisit: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onBookVisit }: NavbarProps) {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    smoothScrollToId(id, id === 'home' ? 0 : 72);
  };

  return (
    <header className="sticky top-0 z-40 w-full liquid-glass-nav transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <BrandLogo variant="dark" />

        <nav
          className="hidden md:flex items-center gap-6 lg:gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1.5 text-[0.9rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F46] rounded-sm ${
                  isActive
                    ? 'text-[#17382B]'
                    : 'text-[#4F5651] hover:text-[#17382B]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#B68F46] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={CLIENT_INFO.phoneHref}
            aria-label={`Call ${CLIENT_INFO.phoneDisplay}`}
            className="sm:hidden inline-flex items-center gap-1.5 liquid-glass-btn-light text-[#17382B] text-xs font-semibold px-3 py-2 rounded-xl whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#997432]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookVisit();
            }}
            className="hidden sm:inline-flex items-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-5 py-2.5 rounded-xl cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68F46]"
          >
            <Calendar className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
            <span>Book a Visit</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl liquid-glass-btn-light text-[#17382B] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden liquid-glass-nav px-4 py-4">
          <nav className="grid grid-cols-2 gap-1.5 mb-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#17382B]/10 text-[#17382B] font-semibold'
                      : 'text-[#464D48] hover:bg-[#F2EDE2]/75 hover:text-[#17382B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E6DEC9]/70">
            <a
              href={CLIENT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 liquid-glass-btn-light text-[#17382B] text-xs font-semibold px-3 py-2.5 rounded-xl"
            >
              <MessageCircle className="w-4 h-4 text-[#997432]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookVisit();
              }}
              className="inline-flex items-center justify-center gap-1.5 liquid-glass-btn-primary text-[#FAF8F3] text-xs font-semibold px-3 py-2.5 rounded-xl cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
              <span>Book a Visit</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
