import { FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Home,
  KeyRound,
  MapPin,
  Search,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { CLIENT_INFO, HERO_VILLA_IMAGE } from '../data/properties';

export interface SearchFilters {
  location: string;
  propertyType: string;
  priceRange: string;
}

interface HeroSectionProps {
  filters: SearchFilters;
  onFiltersChange: (next: SearchFilters) => void;
  onSearchSubmit: () => void;
  onQuickAction: (action: 'buy' | 'sell' | 'rent' | 'trust') => void;
  onExploreClick: () => void;
}

export function HeroSection({
  filters,
  onFiltersChange,
  onSearchSubmit,
  onQuickAction,
  onExploreClick,
}: HeroSectionProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="home" className="relative bg-[#F8F5EE] pb-8">
      {/* Mobile Visual Showcase Banner (< lg) so Pakistani Bungalow is crystal clear on phones */}
      <div className="lg:hidden px-4 pt-4">
        <div className="relative h-[230px] sm:h-[310px] rounded-2xl overflow-hidden border border-[#E6DEC9] shadow-[0_14px_30px_-12px_rgba(23,56,43,0.2)]">
          <img
            src={HERO_VILLA_IMAGE}
            alt="Contemporary Pakistani residential bungalow in Latifabad, Hyderabad"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center hero-ambient-motion"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#112A20]/75 via-[#112A20]/15 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
            <div className="bg-[#FAF8F3]/88 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/70 shadow-sm">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#17382B]">
                <MapPin className="w-3.5 h-3.5 text-[#997432] shrink-0" aria-hidden="true" />
                <span>{CLIENT_INFO.shortLocation}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Split / Desktop Full-Bleed Composition */}
      <div className="relative overflow-hidden lg:min-h-[610px] flex items-center">
        {/* Desktop Background Architectural Photo with Slow Ambient Motion */}
        <div className="hidden lg:block absolute inset-0 overflow-hidden">
          <img
            src={HERO_VILLA_IMAGE}
            alt="Contemporary Pakistani residential bungalow with travertine stonework and shaded car porch"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[72%_center] hero-ambient-motion"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#F8F5EE] via-[#F8F5EE]/92 xl:via-[#F8F5EE]/76 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F8F5EE] via-[#F8F5EE]/55 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Desktop Editorial Caption in Upper Right */}
        <div className="hidden lg:block absolute top-10 right-10 xl:right-16 z-10 text-right pointer-events-none select-none">
          <div className="bg-[#112A20]/45 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
            <p className="font-serif italic text-xl text-white/95 leading-snug tracking-wide">
              Real Work, Real Value
              <span className="block text-[#E5CA88]">Hyderabad &amp; Beyond</span>
            </p>
          </div>
        </div>

        {/* Hero Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-14 lg:pb-24">
          <div className="max-w-[545px]">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#6D6557] mb-2.5">
              Real Work Properties · Latifabad, Hyderabad
            </p>

            <h1 className="font-serif text-[clamp(2.1rem,5.5vw,3.65rem)] leading-[1.09] text-[#1A211D] tracking-[-0.01em] text-balance">
              Your Trusted Partner in Pakistani Real Estate
            </h1>

            <p className="mt-3.5 text-[0.95rem] sm:text-[1.03rem] text-[#454D47] leading-[1.65] max-w-[46ch]">
              Specializing in property selling and transparent real estate consultancy from Unit
              No. 6, Latifabad, Hyderabad — helping families and investors make confident moves.
            </p>

            {/* 4 Quick Value Highlights with Liquid Glass buttons */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onQuickAction('buy')}
                className="group liquid-glass-btn-light rounded-xl p-3 sm:p-2.5 flex items-center sm:flex-col sm:items-start gap-2.5 sm:gap-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68F46]"
              >
                <span className="inline-flex items-center gap-1.5 sm:mb-1.5 shrink-0">
                  <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full border border-[#D4CCB9] bg-white/90 flex items-center justify-center text-[#17382B] group-hover:border-[#17382B] transition-colors">
                    <Home className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#D1AE65]/60" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#1D2420] leading-tight">
                  Buy{' '}
                  <span className="block font-normal text-[11px] text-[#5A625C] mt-0.5">
                    Verified Homes
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('sell')}
                className="group liquid-glass-btn-light rounded-xl p-3 sm:p-2.5 flex items-center sm:flex-col sm:items-start gap-2.5 sm:gap-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68F46]"
              >
                <span className="inline-flex items-center gap-1.5 sm:mb-1.5 shrink-0">
                  <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full border border-[#D4CCB9] bg-white/90 flex items-center justify-center text-[#17382B] group-hover:border-[#17382B] transition-colors">
                    <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#D1AE65]/60" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#1D2420] leading-tight">
                  Sell{' '}
                  <span className="block font-normal text-[11px] text-[#5A625C] mt-0.5">
                    Best PKR Value
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('rent')}
                className="group liquid-glass-btn-light rounded-xl p-3 sm:p-2.5 flex items-center sm:flex-col sm:items-start gap-2.5 sm:gap-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68F46]"
              >
                <span className="inline-flex items-center gap-1.5 sm:mb-1.5 shrink-0">
                  <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full border border-[#D4CCB9] bg-white/90 flex items-center justify-center text-[#17382B] group-hover:border-[#17382B] transition-colors">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#D1AE65]/60" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#1D2420] leading-tight">
                  Rent{' '}
                  <span className="block font-normal text-[11px] text-[#5A625C] mt-0.5">
                    With Clarity
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onQuickAction('trust')}
                className="group liquid-glass-btn-light rounded-xl p-3 sm:p-2.5 flex items-center sm:flex-col sm:items-start gap-2.5 sm:gap-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B68F46]"
              >
                <span className="inline-flex items-center gap-1.5 sm:mb-1.5 shrink-0">
                  <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full border border-[#D4CCB9] bg-white/90 flex items-center justify-center text-[#17382B] group-hover:border-[#17382B] transition-colors">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#D1AE65]/60" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#1D2420] leading-tight">
                  Consult{' '}
                  <span className="block font-normal text-[11px] text-[#5A625C] mt-0.5">
                    Expert Advice
                  </span>
                </span>
              </button>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onExploreClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-6 py-3.5 rounded-full cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68F46]"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Rounded Floating Search Bar */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-12 lg:-mt-14">
        <form
          onSubmit={handleSubmit}
          className="bg-white/95 backdrop-blur-xl rounded-2xl border border-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_38px_-10px_rgba(23,56,43,0.14)] p-3.5 sm:p-4"
          aria-label="Property Search"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr_1fr_auto] divide-y divide-[#EFEAE0] md:divide-y-0 gap-1 md:gap-0 items-center">
            {/* Location Field */}
            <div className="flex items-center gap-3 px-2 sm:px-3 py-2.5 md:py-2 md:border-r md:border-[#EFEAE0]">
              <Search className="w-4 h-4 text-[#6D6557] shrink-0" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="search-location"
                  className="block text-[11px] font-semibold text-[#1D2420] tracking-wide"
                >
                  Search by Location
                </label>
                <input
                  id="search-location"
                  type="text"
                  list="pakistan-locations"
                  value={filters.location}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, location: e.target.value })
                  }
                  placeholder="Latifabad, Hyderabad, Karachi..."
                  className="w-full text-sm text-[#454D47] placeholder:text-[#8E877A] bg-transparent focus:outline-none mt-0.5 truncate"
                />
                <datalist id="pakistan-locations">
                  <option value="Hyderabad" />
                  <option value="Latifabad" />
                  <option value="Qasimabad" />
                  <option value="Citizen Colony" />
                  <option value="Karachi" />
                  <option value="Lahore" />
                  <option value="Islamabad" />
                </datalist>
              </div>
            </div>

            {/* Property Type Field */}
            <div className="flex items-center gap-3 px-2 sm:px-3 py-2.5 md:py-2 md:border-r md:border-[#EFEAE0]">
              <Home className="w-4 h-4 text-[#6D6557] shrink-0" aria-hidden="true" />
              <div className="flex-1 min-w-0 relative">
                <label
                  htmlFor="search-type"
                  className="block text-[11px] font-semibold text-[#1D2420] tracking-wide"
                >
                  Property Type
                </label>
                <div className="relative flex items-center">
                  <select
                    id="search-type"
                    value={filters.propertyType}
                    onChange={(e) =>
                      onFiltersChange({ ...filters, propertyType: e.target.value })
                    }
                    className="w-full appearance-none text-sm text-[#454D47] bg-transparent focus:outline-none mt-0.5 pr-5 cursor-pointer"
                  >
                    <option value="All">All Types</option>
                    <option value="House">Modern House</option>
                    <option value="Villa">Kothi / Villa</option>
                    <option value="Apartment">Apartment / Flat</option>
                    <option value="For Sale">For Sale Only</option>
                    <option value="For Rent">For Rent Only</option>
                  </select>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-[#6D6557] pointer-events-none absolute right-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Price Range Field (PKR) */}
            <div className="flex items-center gap-3 px-2 sm:px-3 py-2.5 md:py-2">
              <Tag className="w-4 h-4 text-[#6D6557] shrink-0" aria-hidden="true" />
              <div className="flex-1 min-w-0 relative">
                <label
                  htmlFor="search-price"
                  className="block text-[11px] font-semibold text-[#1D2420] tracking-wide"
                >
                  Price Range (PKR)
                </label>
                <div className="relative flex items-center">
                  <select
                    id="search-price"
                    value={filters.priceRange}
                    onChange={(e) =>
                      onFiltersChange({ ...filters, priceRange: e.target.value })
                    }
                    className="w-full appearance-none text-sm text-[#454D47] bg-transparent focus:outline-none mt-0.5 pr-5 cursor-pointer"
                  >
                    <option value="Any">Any Price (PKR)</option>
                    <option value="Under5Cr">Under PKR 5 Crore</option>
                    <option value="5CrTo8Cr">PKR 5 – 8 Crore</option>
                    <option value="Above8Cr">PKR 8 Crore+</option>
                    <option value="Rental">Monthly Rentals (PKR)</option>
                  </select>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-[#6D6557] pointer-events-none absolute right-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Search Submit */}
            <div className="pt-2 md:pt-0 md:pl-3">
              <button
                type="submit"
                className="w-full md:w-auto liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-8 py-3.5 rounded-xl cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68F46]"
              >
                Search Properties
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
