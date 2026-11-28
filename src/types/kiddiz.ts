export type PageRoute =
  | '/'
  | '/le-parc'
  | '/tarifs-horaires'
  | '/anniversaires'
  | '/snack'
  | '/galerie'
  | '/contact'
  | '/gestion';

export interface OpeningHourRow {
  id: string;
  day: string;
  hours: string;
  note?: string;
}

export interface PricingTier {
  id: string;
  label: string;
  ageRange: string;
  priceLabel: string;
  details: string;
}

export interface PlayArea {
  id: string;
  name: string;
  ageRange: string;
  description: string;
  statusLabel: string;
  accentColor: 'coral' | 'teal' | 'marigold' | 'sky';
}

export interface BirthdayPackage {
  id: string;
  name: string;
  priceLabel: string;
  minChildren: number;
  duration: string;
  includedItems: string[];
  highlight?: boolean;
}

export interface SnackItem {
  id: string;
  category: string;
  name: string;
  description: string;
  priceLabel: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  category: string;
  isRealPhoto: boolean;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
}

export interface SiteSettings {
  parkName: string;
  openingDateLabel: string;
  surfaceLabel: string;
  addressLine: string;
  postalCode: string;
  city: string;
  region: string;
  phone: string;
  email: string;
  facebookUrl: string;
  instagramUrl: string;
  googleMapsUrl: string;
  googleMapsEmbedQuery: string;
  hoursNote: string;
  pricingNote: string;
  safetyRules: string[];
  bookingNotice: string;
  bookingSlots: string[];
  maxBookingsPerSlot: number;
  paymentProviderConfigured: boolean;
  paymentProviderLabel: string;
  emailConfirmationConfigured: boolean;
}

export interface SiteContent {
  settings: SiteSettings;
  openingHours: OpeningHourRow[];
  pricingTiers: PricingTier[];
  playAreas: PlayArea[];
  birthdayPackages: BirthdayPackage[];
  snackCategories: string[];
  snackItems: SnackItem[];
  galleryPhotos: GalleryPhoto[];
  news: NewsItem[];
}

export type BookingStatus = 'demande_recue' | 'confirmee' | 'annulee';

export interface BirthdayBooking {
  id: string;
  reference: string;
  createdAt: string;
  packageId: string;
  packageName: string;
  preferredDate: string;
  preferredTime: string;
  childrenCount: number;
  childFirstName: string;
  childAge: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  notes: string;
  status: BookingStatus;
  paymentStatus: 'en_attente_configuration' | 'demande_sans_paiement';
}

export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'nouveau' | 'traite';
}
