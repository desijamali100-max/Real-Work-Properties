import { useMemo, useState } from 'react';
import { PROPERTIES, Property } from './data/properties';
import { Navbar } from './components/Navbar';
import { HeroSection, SearchFilters } from './components/HeroSection';
import { PropertiesSection } from './components/PropertiesSection';
import { AboutServicesSection } from './components/AboutServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { ScrollProgressBar, smoothScrollToId } from './components/ScrollReveal';

const INITIAL_FILTERS: SearchFilters = {
  location: '',
  propertyType: 'All',
  priceRange: 'Any',
};

export default function App() {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [showAllProperties, setShowAllProperties] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('realwork_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [consultationTopic, setConsultationTopic] = useState(
    'General Buying Consultation'
  );
  const [formFocusTrigger, setFormFocusTrigger] = useState(0);

  const filteredProperties = useMemo(() => {
    const query = filters.location.trim().toLowerCase();

    return PROPERTIES.filter((item) => {
      if (query) {
        const matchesLocation =
          item.location.toLowerCase().includes(query) ||
          item.city.toLowerCase().includes(query) ||
          item.title.toLowerCase().includes(query);
        if (!matchesLocation) return false;
      }

      if (filters.propertyType !== 'All') {
        if (
          filters.propertyType === 'For Sale' ||
          filters.propertyType === 'For Rent'
        ) {
          if (item.status !== filters.propertyType) return false;
        } else if (item.type !== filters.propertyType) {
          return false;
        }
      }

      if (filters.priceRange !== 'Any') {
        if (filters.priceRange === 'Rental') {
          if (item.status !== 'For Rent') return false;
        } else {
          if (item.status === 'For Rent') return false;
          if (filters.priceRange === 'Under5Cr' && item.priceValue >= 50000000)
            return false;
          if (
            filters.priceRange === '5CrTo8Cr' &&
            (item.priceValue < 50000000 || item.priceValue > 80000000)
          ) {
            return false;
          }
          if (filters.priceRange === 'Above8Cr' && item.priceValue <= 80000000)
            return false;
        }
      }

      return true;
    });
  }, [filters]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem('realwork_favorites', JSON.stringify(next));
      } catch {
        // Ignore storage write errors in restricted browsing modes
      }
      return next;
    });
  };

  const handleBookVisit = () => {
    setConsultationTopic('General Buying Consultation');
    smoothScrollToId('consultation-form', 88);
    window.setTimeout(() => setFormFocusTrigger((n) => n + 1), 500);
  };

  const handleInquireFromModal = (property: Property) => {
    setSelectedProperty(null);
    setConsultationTopic(`${property.title} — ${property.location}`);
    smoothScrollToId('consultation-form', 88);
    window.setTimeout(() => setFormFocusTrigger((n) => n + 1), 500);
  };

  const handleQuickAction = (action: 'buy' | 'sell' | 'rent' | 'trust') => {
    if (action === 'buy') {
      setFilters({ location: '', propertyType: 'For Sale', priceRange: 'Any' });
      smoothScrollToId('properties', 72);
    } else if (action === 'rent') {
      setFilters({ location: '', propertyType: 'For Rent', priceRange: 'Any' });
      smoothScrollToId('properties', 72);
    } else if (action === 'sell') {
      setConsultationTopic('Property Selling & Valuation');
      smoothScrollToId('consultation-form', 88);
      window.setTimeout(() => setFormFocusTrigger((n) => n + 1), 500);
    } else {
      smoothScrollToId('about', 72);
    }
  };

  const handleQuickStatusFilter = (status: 'All' | 'For Sale' | 'For Rent') => {
    setFilters((prev) => ({
      ...prev,
      propertyType: status,
      priceRange: status === 'For Rent' && prev.priceRange !== 'Rental' ? 'Any' : prev.priceRange,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1D2420] overflow-x-hidden">
      <ScrollProgressBar />
      <Navbar onBookVisit={handleBookVisit} />

      <main className="flex-1">
        <HeroSection
          filters={filters}
          onFiltersChange={setFilters}
          onSearchSubmit={() => smoothScrollToId('properties', 72)}
          onQuickAction={handleQuickAction}
          onExploreClick={() => smoothScrollToId('properties', 72)}
        />

        <PropertiesSection
          properties={filteredProperties}
          filters={filters}
          showAll={showAllProperties}
          onToggleShowAll={() => setShowAllProperties((prev) => !prev)}
          onQuickStatusFilter={handleQuickStatusFilter}
          onResetFilters={() => {
            setFilters(INITIAL_FILTERS);
            setShowAllProperties(false);
          }}
          onSelectProperty={setSelectedProperty}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        <AboutServicesSection onScheduleClick={handleBookVisit} />

        <TestimonialsSection />

        <ContactSection
          selectedTopic={consultationTopic}
          onTopicChange={setConsultationTopic}
          focusTrigger={formFocusTrigger}
        />
      </main>

      <Footer />

      <PropertyDetailModal
        property={selectedProperty}
        isFavorited={
          selectedProperty ? favorites.includes(selectedProperty.id) : false
        }
        onClose={() => setSelectedProperty(null)}
        onToggleFavorite={handleToggleFavorite}
        onInquire={handleInquireFromModal}
      />
    </div>
  );
}
