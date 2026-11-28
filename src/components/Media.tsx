import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ImageOff } from 'lucide-react';

export const PHOTO_PATHS = {
  hero: '/src/assets/images/photo_hero_playpark_1795630310907.jpg',
  trampoline: '/src/assets/images/carousel_rainbow_trampoline_1795631456894.jpg',
  adventureSlides: '/src/assets/images/carousel_adventure_slides_1795631457348.jpg',
  birthdayFiesta: '/src/assets/images/carousel_birthday_fiesta_1795631458193.jpg',
  toddlerWonderland: '/src/assets/images/carousel_toddler_wonderland_1795631458756.jpg',
  ballPit: '/src/assets/images/photo_ball_pit_1795630310473.jpg',
  toddler: '/src/assets/images/photo_toddler_zone_1795630311603.jpg',
  slides: '/src/assets/images/photo_climbing_slides_1795630312164.jpg',
  birthday: '/src/assets/images/photo_birthday_room_1795630312143.jpg',
  snack: '/src/assets/images/photo_snack_lounge_1795630313468.jpg',
} as const;

export interface HeroSlide {
  id: string;
  src: string;
  label: string;
  caption: string;
  accent: string;
}

export const HERO_CAROUSEL_SLIDES: HeroSlide[] = [
  {
    id: 'slide-overview',
    src: PHOTO_PATHS.hero,
    label: 'Vue d’ensemble',
    caption: 'Toboggans spirales, tour d’escalade et passerelles suspendues',
    accent: '#FF5A36',
  },
  {
    id: 'slide-trampoline',
    src: PHOTO_PATHS.trampoline,
    label: 'Arches & trampolines',
    caption: 'Arches arc-en-ciel et aire de rebonds sécurisée sous verrière',
    accent: '#FFB800',
  },
  {
    id: 'slide-adventure',
    src: PHOTO_PATHS.adventureSlides,
    label: 'Grands toboggans',
    caption: 'Doubles descentes géantes et filets d’aventure multi-niveaux',
    accent: '#00C49A',
  },
  {
    id: 'slide-toddlers',
    src: PHOTO_PATHS.toddlerWonderland,
    label: 'Tout-petits',
    caption: 'Parcours sensoriel doux, piscine à balles et modules rembourrés',
    accent: '#2B95D6',
  },
  {
    id: 'slide-birthday',
    src: PHOTO_PATHS.birthdayFiesta,
    label: 'Anniversaires',
    caption: 'Salon festif décoré avec vue directe sur les aires de jeux',
    accent: '#8B5CF6',
  },
];

export function BrandMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl rainbow-gradient text-white font-display font-extrabold tracking-tight shadow-md shadow-orange-500/20 ${className}`}
      aria-hidden="true"
    >
      <span className="text-base leading-none drop-shadow-xs">K</span>
    </div>
  );
}

/**
 * Animated 4-side rainbow viewport frame (top, bottom, left, right)
 */
export function ViewportRainbowFrame() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">
      <div className="absolute top-0 inset-x-0 h-1.5 rainbow-gradient" />
      <div className="absolute bottom-0 inset-x-0 h-1.5 rainbow-gradient" />
      <div className="hidden sm:block absolute left-0 inset-y-0 w-1.5 rainbow-gradient-vertical" />
      <div className="hidden sm:block absolute right-0 inset-y-0 w-1.5 rainbow-gradient-vertical" />
    </div>
  );
}

export function RainbowRibbon({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`h-1.5 w-full rainbow-gradient ${className}`} />;
}

/**
 * Smooth organic wave / cloud section transition inspired by modern family parks
 */
export function WaveDivider({
  fillClass = 'fill-white',
  flip = false,
  variant = 'wave',
}: {
  fillClass?: string;
  flip?: boolean;
  variant?: 'wave' | 'cloud';
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      }`}
    >
      {variant === 'cloud' ? (
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className={`w-full h-10 sm:h-14 md:h-16 block ${fillClass}`}
        >
          <path d="M0,90 L0,48 C65,18 135,18 190,48 C255,10 345,12 405,46 C475,14 570,18 625,52 C695,12 795,14 865,48 C935,14 1030,18 1090,50 C1165,12 1265,14 1335,48 C1375,26 1412,26 1440,42 L1440,90 Z" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className={`w-full h-10 sm:h-12 md:h-16 block ${fillClass}`}
        >
          <path d="M0,44 C220,90 420,2 720,42 C1020,82 1220,6 1440,44 L1440,80 L0,80 Z" />
        </svg>
      )}
    </div>
  );
}

/**
 * Playful floating geometric accents (stars, rings, dashed squiggles, paper kite)
 * positioned cleanly in background margins
 */
export function PlayfulFloatingShapes({ dark = false }: { dark?: boolean }) {
  const strokeTone = dark ? 'opacity-35' : 'opacity-55';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${strokeTone}`}
    >
      {/* Floating playful 4-point star top-left */}
      <motion.svg
        animate={{ y: [-6, 8, -6], rotate: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 40 40"
        className="hidden md:block absolute top-12 left-[4%] w-8 h-8 text-[#FFB800]"
        fill="none"
      >
        <path
          d="M20 4L23.5 16.5L36 20L23.5 23.5L20 36L16.5 23.5L4 20L16.5 16.5L20 4Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Playful squiggle top-right */}
      <motion.svg
        animate={{ y: [6, -8, 6], x: [-4, 4, -4] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 80 32"
        className="hidden md:block absolute top-16 right-[5%] w-16 h-7 text-[#00C49A]"
        fill="none"
      >
        <path
          d="M4 22C14 6 26 6 36 22C46 6 58 6 74 20"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Geometric paper plane / kite bottom-right */}
      <motion.svg
        animate={{ x: [-8, 10, -8], y: [4, -10, 4], rotate: [-4, 4, -4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 48 48"
        className="hidden lg:block absolute bottom-16 right-[6%] w-10 h-10 text-[#FF5A36]"
        fill="none"
      >
        <path
          d="M42 8L8 22L22 28L42 8ZM22 28L26 40L32 32"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Concentric sunny ring bottom-left */}
      <motion.svg
        animate={{ scale: [1, 1.08, 1], rotate: [0, -15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 44 44"
        className="hidden lg:block absolute bottom-14 left-[5%] w-9 h-9 text-[#8B5CF6]"
        fill="none"
      >
        <circle cx="22" cy="22" r="16" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 5" />
        <circle cx="22" cy="22" r="6" stroke="currentColor" strokeWidth="2.5" />
      </motion.svg>
    </div>
  );
}

export function RainbowBackdrop({ intensity = 'normal' }: { intensity?: 'normal' | 'rich' }) {
  const opacityClass = intensity === 'rich' ? 'opacity-100' : 'opacity-85';
  return (
    <div
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${opacityClass}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-editorial-dots opacity-60" />

      <motion.div
        animate={{ x: [-18, 18, -18], y: [0, 14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 left-[-8%] w-[520px] h-[520px] rounded-full bg-[#FF5A36]/22 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -16, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 left-[20%] w-[460px] h-[420px] rounded-full bg-[#FFB800]/22 blur-3xl"
      />
      <motion.div
        animate={{ x: [16, -16, 16], y: [10, -10, 10] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-[46%] w-[460px] h-[440px] rounded-full bg-[#00C49A]/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [-12, 16, -12], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-20 right-[-6%] w-[500px] h-[460px] rounded-full bg-[#8B5CF6]/22 blur-3xl"
      />
      <motion.div
        animate={{ x: [-12, 14, -12], y: [8, -8, 8] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute top-[45%] left-[12%] w-[420px] h-[420px] rounded-full bg-[#2B95D6]/16 blur-3xl"
      />
      <motion.div
        animate={{ x: [12, -14, 12], y: [-10, 10, -10] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute bottom-[-10%] right-[14%] w-[440px] h-[440px] rounded-full bg-[#EC4899]/16 blur-3xl"
      />
    </div>
  );
}

interface PhotoImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function PhotoImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Kiddiz Parc Fourmies',
  loading = 'eager',
}: PhotoImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-sky-50 text-slate-600 p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-8 h-8 mb-2 text-slate-400" />
        <p className="font-display font-semibold text-sm text-slate-700">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
