import type { SiteContent } from '../types/kiddiz.ts';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  settings: {
    parkName: 'Kiddiz Parc',
    openingDateLabel: 'Ouverture en décembre 2026',
    surfaceLabel: '1 000 m² couverts',
    addressLine: 'Adresse exacte à confirmer (Fourmies)',
    postalCode: '59610',
    city: 'Fourmies',
    region: 'Avesnois, Nord',
    phone: '',
    email: '',
    facebookUrl: '',
    instagramUrl: '',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fourmies+59610+France',
    googleMapsEmbedQuery: 'Fourmies,59610,France',
    hoursNote:
      'Les horaires définitifs d’ouverture (période scolaire, vacances scolaires et jours fériés) seront publiés ici avant l’ouverture en décembre 2026.',
    pricingNote:
      'Les grilles tarifaires définitives (entrée enfant, accompagnants et cartes multi-entrées) sont en cours de finalisation et modifiables directement depuis l’espace gestion.',
    safetyRules: [
      'Parc couvert et chauffé de 1 000 m² dédié aux familles et aux enfants.',
      'Les consignes détaillées (chaussettes obligatoires, tranches d’âge par zone et règlement intérieur) seront confirmées par l’équipe avant l’ouverture.',
      'Les enfants restent sous la surveillance et la responsabilité de leurs accompagnants adultes.',
    ],
    bookingNotice:
      'Les formules d’anniversaire officielles et le module de paiement en ligne sont prêts à être connectés dès validation des tarifs et des identifiants prestataire. En attendant, vous pouvez déjà envoyer une demande de pré-réservation pour bloquer une date souhaitée.',
    bookingSlots: ['10h00 – 12h30', '13h30 – 16h00', '16h30 – 19h00'],
    maxBookingsPerSlot: 3,
    paymentProviderConfigured: false,
    paymentProviderLabel: 'Paiement en ligne non encore configuré (Stripe / PayPlug à connecter)',
    emailConfirmationConfigured: false,
  },
  openingHours: [
    { id: 'lun', day: 'Lundi', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
    { id: 'mar', day: 'Mardi', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
    { id: 'mer', day: 'Mercredi', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
    { id: 'jeu', day: 'Jeudi', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
    { id: 'ven', day: 'Vendredi', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
    { id: 'sam', day: 'Samedi', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
    { id: 'dim', day: 'Dimanche', hours: 'Horaires à confirmer', note: 'Ouverture décembre 2026' },
  ],
  pricingTiers: [
    {
      id: 'tier-enfant',
      label: 'Entrée enfant',
      ageRange: 'Tranches d’âge à préciser',
      priceLabel: 'Tarif à définir',
      details: 'Accès aux espaces de jeux couverts (tarifs officiels publiés prochainement).',
    },
    {
      id: 'tier-adulte',
      label: 'Accompagnant adulte',
      ageRange: 'Parents & proches',
      priceLabel: 'Tarif à définir',
      details: 'Conditions d’accès accompagnants à compléter depuis l’espace gestion.',
    },
  ],
  playAreas: [],
  birthdayPackages: [],
  snackCategories: ['Boissons chaudes', 'Boissons fraîches', 'Goûters & pauses sucrées'],
  snackItems: [],
  galleryPhotos: [],
  news: [
    {
      id: 'news-ouverture-2026',
      date: 'Décembre 2026',
      title: 'Ouverture de Kiddiz Parc à Fourmies',
      summary:
        'Un tout nouvel espace de jeux couvert de 1 000 m² se prépare à accueillir les enfants et leurs familles au cœur de l’Avesnois.',
    },
  ],
};
