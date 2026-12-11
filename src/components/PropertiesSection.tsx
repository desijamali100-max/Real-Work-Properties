import { useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Heart,
  MapPin,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import { Property } from '../data/properties';
import { SearchFilters } from './HeroSection';
import { ScrollReveal } from './ScrollReveal';

interface PropertiesSectionProps {
  properties: Property[];
  filters: SearchFilters;
  showAll: boolean;
  onToggleShowAll: () => void;
  onQuickStatusFilter: (status: 'All' | 'For Sale' | 'For Rent') => void;
  onResetFilters: () => void;
  onSelectProperty: (property: Property) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export function PropertiesSection({
  properties,
  filters,
  showAll,
  onToggleShowAll,
  onQuickStatusFilter,
  onResetFilters,
  onSelectProperty,
  favorites,
  onToggleFavorite,
}: PropertiesSectionProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const hasActiveFilters =
    filters.location.trim() !== '' ||
    filters.propertyType !== 'All' ||
    filters.priceRange !== 'Any';

  const displayedProperties =
    hasActiveFilters || showAll
      ? properties
      : properties.filter((p) => p.featured).slice(0, 4);

  const activeTab =
    filters.propertyType === 'For Sale' || filters.propertyType === 'For Rent'
      ? filters.propertyType
      : 'All';

  return (
    <section id="properties" className="bg-[#F8F5EE] pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D6557] mb-1.5">
                Featured Properties
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,4vw,2.6rem)] leading-tight text-[#1A211D]">
                Explore Our Latest Listings
              </h2>
              <p className="mt-1.5 text-xs text-[#6D6557]">
                Residential homes, kothis &amp; apartments in Hyderabad, Karachi, Lahore &amp; Islamabad (PKR).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 liquid-glass-btn-light text-xs font-medium text-[#7C5E26] hover:text-[#17382B] px-3.5 py-2 rounded-full cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear ({properties.length})</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleShowAll}
                className="inline-flex items-center gap-1.5 liquid-glass-btn-light text-xs sm:text-sm font-medium text-[#17382B] px-4 py-2 rounded-full cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F46]"
              >
                <span>{showAll ? 'Show Featured Only' : 'View All Properties'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile & Desktop Segmented Filter Strip */}
          <div className="flex items-center gap-2 mb-7 overflow-x-auto pb-1">
            {(['All', 'For Sale', 'For Rent'] as const).map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onQuickStatusFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'liquid-glass-btn-primary text-[#FAF8F3]'
                      : 'liquid-glass-btn-light text-[#454D47] hover:text-[#17382B]'
                  }`}
                >
                  {tab === 'All' ? 'All Properties' : tab}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Empty State */}
        {displayedProperties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EAE4D7] p-8 sm:p-12 text-center shadow-sm">
            <h3 className="font-serif text-xl text-[#1A211D]">
              No matching properties found
            </h3>
            <p className="mt-2 text-sm text-[#5A625C] max-w-md mx-auto">
              Try broadening your location search or selecting a different property type or PKR
              price bracket.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-5 py-2.5 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Search Filters</span>
            </button>
          </div>
        ) : (
          <ScrollReveal delay={0.06}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {displayedProperties.map((property) => {
                const isFavorited = favorites.includes(property.id);
                const hasImgError = imgErrors[property.id];

                return (
                  <article
                    key={property.id}
                    onClick={() => onSelectProperty(property)}
                    className="group bg-white rounded-2xl sm:rounded-xl overflow-hidden border border-[#EAE4D7] shadow-[0_6px_20px_-10px_rgba(23,56,43,0.1)] hover:shadow-[0_14px_30px_-10px_rgba(23,56,43,0.16)] transition-all duration-200 flex flex-col cursor-pointer"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-[#EAE3D2] to-[#DCD2BC] overflow-hidden">
                      {!hasImgError ? (
                        <img
                          src={property.image}
                          alt={`${property.title} in ${property.location}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [property.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#17382B]/70 text-xs font-medium px-4 text-center">
                          {property.title}
                        </div>
                      )}

                      {/* Status Label (Top Left) */}
                      <span className="absolute top-3 left-3 bg-[#17382B]/90 backdrop-blur-md text-[#FAF8F3] text-[11px] font-medium px-2.5 py-1 rounded-md border border-white/20 shadow-sm">
                        {property.status}
                      </span>

                      {/* Favorite Toggle (Top Right) */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(property.id);
                        }}
                        aria-label={
                          isFavorited
                            ? `Remove ${property.title} from saved properties`
                            : `Save ${property.title} to favorites`
                        }
                        aria-pressed={isFavorited}
                        className={`absolute top-3 right-3 w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center cursor-pointer ${
                          isFavorited
                            ? 'liquid-glass-btn-primary text-[#D1AE65]'
                            : 'liquid-glass-btn-icon text-[#454D47]'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Card Body */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <h3 className="font-serif text-[1.35rem] sm:text-[1.28rem] text-[#1A211D] leading-snug group-hover:text-[#17382B] transition-colors">
                        {property.title}
                      </h3>

                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6D6557]">
                        <MapPin
                          className="w-3.5 h-3.5 text-[#8A7D67] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{property.location}</span>
                      </p>

                      {/* Specs Row */}
                      <div className="mt-3.5 pb-3.5 border-b border-[#F0EBE0] flex items-center justify-between gap-2 text-xs sm:text-[11.5px] text-[#4F5651] tabular-nums">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <BedDouble className="w-3.5 h-3.5 text-[#8A7D67]" aria-hidden="true" />
                          <span>{property.beds} Beds</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <Bath className="w-3.5 h-3.5 text-[#8A7D67]" aria-hidden="true" />
                          <span>{property.baths} Baths</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <Maximize2 className="w-3.5 h-3.5 text-[#8A7D67]" aria-hidden="true" />
                          <span>{property.areaLabel}</span>
                        </span>
                      </div>

                      {/* Price (PKR) & Detail Arrow */}
                      <div className="pt-3.5 mt-auto flex items-center justify-between gap-3">
                        <span className="text-[1.08rem] font-bold text-[#17382B] tabular-nums">
                          {property.priceLabel}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProperty(property);
                          }}
                          aria-label={`View details for ${property.title}`}
                          className="w-9 h-9 sm:w-8 sm:h-8 rounded-full liquid-glass-btn-icon text-[#17382B] group-hover:bg-[#17382B] group-hover:text-white flex items-center justify-center cursor-pointer shrink-0"
                        >
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
