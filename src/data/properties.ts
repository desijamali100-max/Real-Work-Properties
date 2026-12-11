export type PropertyCategory = 'House' | 'Villa' | 'Apartment';
export type ListingStatus = 'For Sale' | 'For Rent';
export type CityName = 'Hyderabad' | 'Karachi' | 'Lahore' | 'Islamabad';

export interface Property {
  id: string;
  title: string;
  type: PropertyCategory;
  status: ListingStatus;
  city: CityName;
  location: string;
  areaLabel: string;
  beds: number;
  baths: number;
  sqft: number;
  priceValue: number;
  priceLabel: string;
  image: string;
  featured: boolean;
  yearBuilt: number;
  parking: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  initials: string;
  avatarBg: string;
  avatarAccent: string;
}

export const CLIENT_INFO = {
  businessName: 'Real Work Properties',
  businessCategory: 'Real Estate Agency',
  location: 'Unit No. 6, Latifabad, Hyderabad, Pakistan, 71000',
  shortLocation: 'Unit No. 6, Latifabad, Hyderabad',
  services: ['Property Selling', 'Real Estate Consultancy'],
  phoneDisplay: '0334 3875702',
  phoneHref: 'tel:+923343875702',
  whatsappDisplay: '0334 3875702',
  whatsappHref: 'https://wa.me/923343875702',
  email: 'zaidrajput906@gmail.com',
  emailHref: 'mailto:zaidrajput906@gmail.com',
  tiktokUrl:
    'https://www.tiktok.com/@real.work.propert?_r=1&_t=ZS-9B1k31HDWDJ',
  facebookUrl:
    'https://www.facebook.com/p/Real-Work-Properties-61595784464837/',
} as const;

export const HERO_VILLA_IMAGE =
  '/src/assets/images/pak_hero_bungalow_1796984655525.jpg';
export const ABOUT_INTERIOR_IMAGE =
  '/src/assets/images/pak_apartment_interior_1796984657027.jpg';

export const PROPERTIES: Property[] = [
  {
    id: 'modern-family-home-latifabad',
    title: 'Modern 240 Sq Yd Home',
    type: 'House',
    status: 'For Sale',
    city: 'Hyderabad',
    location: 'Latifabad Unit No. 6, Hyderabad',
    areaLabel: '240 Sq Yd',
    beds: 4,
    baths: 4,
    sqft: 3200,
    priceValue: 42500000,
    priceLabel: 'PKR 4.25 Crore',
    image: '/src/assets/images/pak_house_latifabad_1796984655067.jpg',
    featured: true,
    yearBuilt: 2024,
    parking: '2 Covered Bays',
    description:
      'Located in a peaceful residential lane of Unit No. 6, Latifabad, this newly built double-story Pakistani home features textured weather-sheet elevation, HPL wood louvers, glass terrace railing, and a shaded car porch.',
    highlights: [
      'Prime Unit No. 6 Latifabad residential block',
      'Double-unit layout with separate upper terrace',
      'Tiled car porch & steel sliding main gate',
      'Verified documentation ready for direct transfer',
    ],
  },
  {
    id: 'luxury-villa-karachi',
    title: '500 Sq Yd Corner Kothi',
    type: 'Villa',
    status: 'For Sale',
    city: 'Karachi',
    location: 'DHA Phase 6, Karachi',
    areaLabel: '500 Sq Yd',
    beds: 5,
    baths: 5,
    sqft: 5000,
    priceValue: 115000000,
    priceLabel: 'PKR 11.50 Crore',
    image: '/src/assets/images/pak_villa_karachi_1796984653856.jpg',
    featured: true,
    yearBuilt: 2025,
    parking: '3-Car Porch',
    description:
      'Crafted with natural limestone cladding and tall double-height porch columns, this spacious 500 sq yd corner bungalow in DHA Karachi combines formal drawing/dining lounges with shaded outdoor greenery.',
    highlights: [
      'Natural limestone & slate front elevation',
      'Expansive double-height front porch columns',
      'Five en-suite bedrooms & servant quarters',
      'Wide corner street with mature neem trees',
    ],
  },
  {
    id: 'modern-apartment-qasimabad',
    title: '3-Bed Family Apartment',
    type: 'Apartment',
    status: 'For Rent',
    city: 'Hyderabad',
    location: 'Qasimabad Main Boulevard, Hyderabad',
    areaLabel: '1,850 Sqft',
    beds: 3,
    baths: 3,
    sqft: 1850,
    priceValue: 145000,
    priceLabel: 'PKR 1.45 Lakh/mo',
    image: '/src/assets/images/pak_apartment_interior_1796984657027.jpg',
    featured: true,
    yearBuilt: 2024,
    parking: '1 Reserved Bay',
    description:
      'Bright, spacious Pakistani family apartment featuring glossy porcelain tile flooring, cove LED false ceilings, a clean walnut TV lounge, and sliding balcony doors close to Latifabad and main commercial markets.',
    highlights: [
      'Porcelain tile flooring & false ceiling LED coves',
      'Spacious drawing & family TV lounge',
      'Standby lift & generator backup',
      'Gated residential project with 24/7 security',
    ],
  },
  {
    id: 'brick-contemporary-islamabad',
    title: '1-Kanal Gutka Brick House',
    type: 'House',
    status: 'For Sale',
    city: 'Islamabad',
    location: 'Bahria Town, Islamabad',
    areaLabel: '1 Kanal',
    beds: 5,
    baths: 5,
    sqft: 4500,
    priceValue: 68000000,
    priceLabel: 'PKR 6.80 Crore',
    image: '/src/assets/images/pak_house_islamabad_1796984656755.jpg',
    featured: true,
    yearBuilt: 2025,
    parking: '2-Car Porch',
    description:
      'Architectural red gutka brick and off-white concrete 1-kanal house featuring wooden ceiling soffits, tempered glass terraces, manicured green lawn, and a gated tiled driveway.',
    highlights: [
      'Authentic red gutka brick & concrete facade',
      'Wide manicured lawn & gated car porch',
      'Imported tile flooring & solid wood doors',
      'Consultancy-verified title & clear registry',
    ],
  },
  {
    id: 'executive-bungalow-latifabad-7',
    title: '1-Kanal Travertine Bungalow',
    type: 'Villa',
    status: 'For Sale',
    city: 'Hyderabad',
    location: 'Latifabad Unit No. 7, Hyderabad',
    areaLabel: '1 Kanal',
    beds: 5,
    baths: 5,
    sqft: 4600,
    priceValue: 74000000,
    priceLabel: 'PKR 7.40 Crore',
    image: '/src/assets/images/pak_hero_bungalow_1796984655525.jpg',
    featured: false,
    yearBuilt: 2025,
    parking: '3 Covered Bays',
    description:
      'A signature contemporary bungalow in Latifabad combining travertine stone tiles, architectural HPL screening, spacious car porch, and landscaped bougainvillea boundary wall.',
    highlights: [
      'Travertine tile & wood-louver front elevation',
      'Dual-car covered porch & tiled driveway',
      'Five spacious bedrooms with attached baths',
      'Close to schools, parks, and Unit No. 6 market',
    ],
  },
  {
    id: 'gulberg-sky-apartment-lahore',
    title: '2-Bed Executive Flat',
    type: 'Apartment',
    status: 'For Rent',
    city: 'Lahore',
    location: 'Gulberg III, Lahore',
    areaLabel: '1,650 Sqft',
    beds: 2,
    baths: 2,
    sqft: 1650,
    priceValue: 180000,
    priceLabel: 'PKR 1.80 Lakh/mo',
    image: '/src/assets/images/pak_apartment_interior_1796984657027.jpg',
    featured: false,
    yearBuilt: 2024,
    parking: '1 Covered Spot',
    description:
      'Move-in-ready modern Pakistani apartment in Gulberg III offering warm cove lighting, spacious TV lounge, and immediate access to Lahore’s central business corridor.',
    highlights: [
      'Central Gulberg III residential building',
      'Private tiled balcony with urban views',
      'Modern kitchen cabinetry & fittings',
      'Managed building maintenance & security',
    ],
  },
  {
    id: 'citizen-colony-house-hyderabad',
    title: 'Citizen Colony Double-Unit',
    type: 'House',
    status: 'For Sale',
    city: 'Hyderabad',
    location: 'Citizen Colony, Hyderabad',
    areaLabel: '240 Sq Yd',
    beds: 4,
    baths: 4,
    sqft: 3100,
    priceValue: 36500000,
    priceLabel: 'PKR 3.65 Crore',
    image: '/src/assets/images/pak_house_latifabad_1796984655067.jpg',
    featured: false,
    yearBuilt: 2024,
    parking: '2 Covered Bays',
    description:
      'Well-proportioned double-unit family house situated near main Citizen Colony road with spacious bedrooms, bright dining hall, and clean front ramp.',
    highlights: [
      'Sought-after Citizen Colony Hyderabad location',
      'Spacious drawing & dining entertainment area',
      'Quality aluminum windows & glass railings',
      'Full consultancy support through closing',
    ],
  },
  {
    id: 'f7-corner-villa-islamabad',
    title: '500 Sq Yd Corner Villa',
    type: 'Villa',
    status: 'For Sale',
    city: 'Islamabad',
    location: 'Sector F-7, Islamabad',
    areaLabel: '500 Sq Yd',
    beds: 6,
    baths: 6,
    sqft: 5400,
    priceValue: 145000000,
    priceLabel: 'PKR 14.50 Crore',
    image: '/src/assets/images/pak_villa_karachi_1796984653856.jpg',
    featured: false,
    yearBuilt: 2025,
    parking: '4-Car Driveway',
    description:
      'Private corner family estate in Sector F-7 featuring natural stone masonry, shaded outdoor sitting terraces, and mature greenery throughout.',
    highlights: [
      'Prestigious Sector F-7 residential address',
      'Expansive upper terrace & mature trees',
      'Dual kitchens & formal guest reception',
      'Complete legal & market valuation advisory',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ayesha-khan',
    name: 'Ayesha Khan',
    role: 'Home Buyer · Latifabad',
    rating: 5,
    quote:
      '“Real Work Properties made buying our family home in Latifabad straightforward and stress-free. Their consultancy and paperwork verification were clear at every step.”',
    initials: 'AK',
    avatarBg: '#E9DFCC',
    avatarAccent: '#17382B',
  },
  {
    id: 'zahid-mehmood',
    name: 'Zahid Mehmood',
    role: 'Property Seller · Hyderabad',
    rating: 5,
    quote:
      '“I sold my residential house through Real Work Properties and secured a fair market price quickly. Genuine buyers and transparent dealings throughout.”',
    initials: 'ZM',
    avatarBg: '#DCE5DD',
    avatarAccent: '#17382B',
  },
  {
    id: 'sara-fatima',
    name: 'Sara Fatima',
    role: 'Tenant · Qasimabad',
    rating: 5,
    quote:
      '“Great consultancy experience! They understood our family requirements and helped us move into the right apartment without hidden surprises.”',
    initials: 'SF',
    avatarBg: '#EDE3D2',
    avatarAccent: '#7C5E26',
  },
  {
    id: 'usman-tariq',
    name: 'Usman Tariq',
    role: 'Property Investor · Karachi',
    rating: 5,
    quote:
      '“Honest PKR market comparisons and verified file checks gave me complete confidence when expanding my residential portfolio.”',
    initials: 'UT',
    avatarBg: '#E5E0D5',
    avatarAccent: '#17382B',
  },
  {
    id: 'hira-salman',
    name: 'Hira Salman',
    role: 'Home Buyer · Hyderabad',
    rating: 5,
    quote:
      '“From our very first visit at Unit No. 6 Latifabad to final registry handover, every milestone was handled professionally and on schedule.”',
    initials: 'HS',
    avatarBg: '#DFEAE2',
    avatarAccent: '#17382B',
  },
  {
    id: 'bilal-qureshi',
    name: 'Bilal Qureshi',
    role: 'Property Seller · Lahore',
    rating: 5,
    quote:
      '“Reliable communication on WhatsApp and phone, serious inquiries only, and thorough real estate consultancy from listing to closing.”',
    initials: 'BQ',
    avatarBg: '#ECE1CE',
    avatarAccent: '#7C5E26',
  },
];
