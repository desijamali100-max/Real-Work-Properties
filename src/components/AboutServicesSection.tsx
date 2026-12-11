import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Heart,
  Home,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ABOUT_INTERIOR_IMAGE, CLIENT_INFO } from '../data/properties';
import { ScrollReveal } from './ScrollReveal';

interface AboutServicesSectionProps {
  onScheduleClick: () => void;
}

const SERVICE_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Property Selling',
    subtitle: 'Verified buyers & fair PKR market value.',
    detail:
      'Strategic listing, genuine buyer screening, and transparent closing coordination in Hyderabad and major cities.',
  },
  {
    icon: UserCheck,
    title: 'Real Estate Consultancy',
    subtitle: 'Professional advice at every step.',
    detail:
      'Honest neighborhood comparisons, market valuation guidance, and documentation review before you commit.',
  },
  {
    icon: Building2,
    title: 'Residential & Investment',
    subtitle: 'Houses, kothis, plots & apartments.',
    detail:
      'Curated options in Latifabad, Qasimabad, Citizen Colony, Karachi, Lahore, and Islamabad.',
  },
  {
    icon: Heart,
    title: 'Client-First Dealings',
    subtitle: 'Direct support in Latifabad, Hyderabad.',
    detail: `Visit or reach out directly to our team at ${CLIENT_INFO.shortLocation} for tailored shortlists.`,
  },
];

export function AboutServicesSection({ onScheduleClick }: AboutServicesSectionProps) {
  const [expandedPillar, setExpandedPillar] = useState<string | null>(null);
  const [showMoreAbout, setShowMoreAbout] = useState(false);

  return (
    <section
      id="about"
      className="bg-[#F2EDE2] border-y border-[#E8E1D2] py-14 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
            {/* Column 1: Photo Composition optimized cleanly for mobile & desktop */}
            <div className="lg:col-span-5 relative pt-2 sm:pt-6 pb-4 sm:pb-8 sm:px-4">
              {/* Editorial Accent Card */}
              <div className="relative z-20 -mb-5 ml-2 sm:-ml-2 inline-block bg-[#FAF8F3] border border-[#E5DEC9] rounded-xl px-4 py-2.5 sm:px-5 sm:py-3 shadow-[0_8px_22px_-8px_rgba(23,56,43,0.16)] -rotate-1 sm:-rotate-2">
                <p className="font-serif italic text-lg sm:text-2xl text-[#1A211D] leading-tight">
                  Real People
                  <span className="block pl-2 sm:pl-3 text-[#17382B]">Real Work</span>
                </p>
              </div>

              {/* Main Pakistani Living Room Photograph */}
              <div className="relative rounded-2xl overflow-hidden shadow-[0_14px_34px_-12px_rgba(23,56,43,0.18)] border border-[#E2DAC8] aspect-[16/10] sm:aspect-[4/3] bg-[#E5DEC9]">
                <img
                  src={ABOUT_INTERIOR_IMAGE}
                  alt="Modern Pakistani drawing room and lounge interior represented by Real Work Properties"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom-Left Dark Forest Green Location Badge */}
              <div className="relative z-20 -mt-7 sm:-mt-10 ml-2 sm:-ml-2 inline-flex items-center gap-3 bg-[#17382B] text-[#FAF8F3] rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_12px_28px_-8px_rgba(17,42,32,0.45)] border border-[#244E3D]">
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#D1AE65]/40 flex items-center justify-center text-[#D1AE65] shrink-0">
                  <Home className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-serif text-lg sm:text-xl leading-none">
                    Latifabad
                  </p>
                  <p className="text-[11px] text-[#D8D3C6] mt-1 tracking-wide">
                    Unit No. 6, Hyderabad
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2: About Us Editorial Copy */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D6557]">
                About Us
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,4vw,2.5rem)] leading-[1.12] text-[#1A211D] text-balance">
                Why Choose Real Work Properties?
              </h2>
              <p className="text-[0.95rem] text-[#454D47] leading-[1.68]">
                Based in {CLIENT_INFO.location}, {CLIENT_INFO.businessName} focuses on honest
                property selling and dependable real estate consultancy. Whether you are selling a
                home, buying for your family, or seeking long-term investment guidance, we stand
                beside you with clear facts and personal attention.
              </p>

              {showMoreAbout && (
                <div className="rounded-xl bg-[#FAF8F3] border border-[#E5DEC9] p-4 text-sm text-[#454D47] leading-relaxed space-y-2.5">
                  <p>
                    From initial property evaluation and market comparisons in PKR to buyer
                    coordination and transparent handover, our agency makes real estate decisions
                    clear across Hyderabad and key Pakistani markets.
                  </p>
                  <button
                    type="button"
                    onClick={onScheduleClick}
                    className="inline-flex items-center gap-1.5 liquid-glass-btn-light px-3.5 py-2 rounded-full text-xs font-semibold text-[#17382B] cursor-pointer"
                  >
                    <span>Book a Consultancy Session</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowMoreAbout((prev) => !prev)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-6 py-3 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68F46]"
                >
                  <span>{showMoreAbout ? 'Show Less' : 'Learn More'}</span>
                  <ArrowRight className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Column 3: Why Choose Us / Services 4-Row Stack */}
            <div id="services" className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 scroll-mt-24">
              {SERVICE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isOpen = expandedPillar === pillar.title;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() =>
                      setExpandedPillar(isOpen ? null : pillar.title)
                    }
                    className="w-full text-left group flex items-start gap-3 rounded-xl p-3 liquid-glass-btn-light cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68F46]"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#E9E1CF] border border-[#DFD4BC] flex items-center justify-center text-[#997432] shrink-0 group-hover:bg-[#17382B] group-hover:text-[#D1AE65] transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[#1A211D] leading-snug">
                        {pillar.title}
                      </span>
                      <span className="block text-xs text-[#5A625C] mt-0.5 leading-relaxed">
                        {pillar.subtitle}
                      </span>
                      {isOpen && (
                        <span className="block text-xs text-[#17382B] mt-1.5 leading-relaxed">
                          {pillar.detail}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
