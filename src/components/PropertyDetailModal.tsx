import { useEffect } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { CLIENT_INFO, Property } from '../data/properties';

interface PropertyDetailModalProps {
  property: Property | null;
  isFavorited: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onInquire: (property: Property) => void;
}

export function PropertyDetailModal({
  property,
  isFavorited,
  onClose,
  onToggleFavorite,
  onInquire,
}: PropertyDetailModalProps) {
  useEffect(() => {
    if (!property) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6 bg-[#112A20]/65 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#FAF8F3] rounded-t-2xl sm:rounded-2xl border border-[#EAE4D7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-[#EAE3D2] overflow-hidden">
          <img
            src={property.image}
            alt={`${property.title} in ${property.location}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex items-center gap-2">
            <span className="bg-[#17382B]/90 backdrop-blur-md text-[#FAF8F3] text-xs font-medium px-3 py-1 rounded-md border border-white/20 shadow-sm">
              {property.status}
            </span>
            <span className="bg-white/90 backdrop-blur-md text-[#1D2420] text-xs font-medium px-3 py-1 rounded-md shadow-sm">
              {property.areaLabel}
            </span>
          </div>

          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(property.id)}
              aria-label={isFavorited ? 'Remove from favorites' : 'Save property'}
              className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
                isFavorited
                  ? 'liquid-glass-btn-primary text-[#D1AE65]'
                  : 'liquid-glass-btn-icon text-[#1D2420]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="w-9 h-9 rounded-full liquid-glass-btn-icon text-[#1D2420] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#E8E1D2]">
            <div>
              <h3
                id="property-modal-title"
                className="font-serif text-2xl sm:text-3xl text-[#1A211D]"
              >
                {property.title}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6D6557]">
                <MapPin className="w-4 h-4 text-[#997432] shrink-0" aria-hidden="true" />
                <span>{property.location}</span>
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-medium uppercase tracking-wider text-[#6D6557]">
                Demand Price
              </p>
              <p className="text-2xl font-bold text-[#17382B] tabular-nums mt-0.5">
                {property.priceLabel}
              </p>
            </div>
          </div>

          {/* 4-column Architectural Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 py-5 border-b border-[#E8E1D2] tabular-nums">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#EFE9DC] flex items-center justify-center text-[#17382B] shrink-0">
                <BedDouble className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] text-[#6D6557]">Bedrooms</p>
                <p className="text-sm font-semibold text-[#1A211D]">{property.beds} Beds</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#EFE9DC] flex items-center justify-center text-[#17382B] shrink-0">
                <Bath className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] text-[#6D6557]">Bathrooms</p>
                <p className="text-sm font-semibold text-[#1A211D]">{property.baths} Baths</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#EFE9DC] flex items-center justify-center text-[#17382B] shrink-0">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] text-[#6D6557]">Plot / Area</p>
                <p className="text-sm font-semibold text-[#1A211D]">{property.areaLabel}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#EFE9DC] flex items-center justify-center text-[#17382B] shrink-0">
                <Car className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] text-[#6D6557]">Parking</p>
                <p className="text-sm font-semibold text-[#1A211D]">{property.parking}</p>
              </div>
            </div>
          </div>

          {/* Description & Highlights */}
          <div className="py-5 space-y-5">
            <div>
              <h4 className="text-sm font-semibold text-[#1A211D] mb-2">Property Overview</h4>
              <p className="text-sm text-[#454D47] leading-relaxed">{property.description}</p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#1A211D] mb-3">Key Features</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#454D47]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#17382B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F2EDE2] border border-[#E6DEC9] px-4 py-3 text-xs text-[#5A625C]">
              {CLIENT_INFO.businessName} · Built {property.yearBuilt} · Call {CLIENT_INFO.phoneDisplay} for viewing &amp; verification.
            </div>
          </div>

          {/* Footer CTA */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-[#E8E1D2]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 sm:py-2.5 rounded-xl liquid-glass-btn-light text-sm font-medium text-[#454D47] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onInquire(property)}
              className="inline-flex items-center justify-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-6 py-3 sm:py-2.5 rounded-xl cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
