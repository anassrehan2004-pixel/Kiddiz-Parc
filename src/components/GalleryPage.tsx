import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto, SiteContent } from '../types/kiddiz.ts';
import { PHOTO_PATHS, PlayfulFloatingShapes, RainbowBackdrop, RainbowRibbon } from './Media.tsx';

interface GalleryPageProps {
  content: SiteContent;
}

const INSPIRATION_GALLERY: GalleryPhoto[] = [
  {
    id: 'insp-1',
    url: PHOTO_PATHS.hero,
    caption: 'Vue d’ensemble : toboggans spirales et ponts de cordes',
    category: 'Jeux & Toboggans',
    isRealPhoto: false,
  },
  {
    id: 'insp-2',
    url: PHOTO_PATHS.trampoline,
    caption: 'Arches arc-en-ciel et aire de trampolines sécurisée',
    category: 'Jeux & Toboggans',
    isRealPhoto: false,
  },
  {
    id: 'insp-3',
    url: PHOTO_PATHS.adventureSlides,
    caption: 'Grands toboggans doubles et filets suspendus',
    category: 'Jeux & Toboggans',
    isRealPhoto: false,
  },
  {
    id: 'insp-4',
    url: PHOTO_PATHS.slides,
    caption: 'Descentes colorées et labyrinthe d’aventure',
    category: 'Jeux & Toboggans',
    isRealPhoto: false,
  },
  {
    id: 'insp-5',
    url: PHOTO_PATHS.ballPit,
    caption: 'Piscine à balles multicolores et marches en mousse',
    category: 'Jeux & Toboggans',
    isRealPhoto: false,
  },
  {
    id: 'insp-6',
    url: PHOTO_PATHS.toddlerWonderland,
    caption: 'Espace motricité sensoriel baigné de lumière pour tout-petits',
    category: 'Tout-petits',
    isRealPhoto: false,
  },
  {
    id: 'insp-7',
    url: PHOTO_PATHS.toddler,
    caption: 'Mini-toboggan et parcours d’éveil sécurisé',
    category: 'Tout-petits',
    isRealPhoto: false,
  },
  {
    id: 'insp-8',
    url: PHOTO_PATHS.birthdayFiesta,
    caption: 'Salon anniversaire avec grande arche multicolore',
    category: 'Anniversaires',
    isRealPhoto: false,
  },
  {
    id: 'insp-9',
    url: PHOTO_PATHS.snack,
    caption: 'Coin snack & détente parents avec vue sur les jeux',
    category: 'Snack & Détente',
    isRealPhoto: false,
  },
];

const GALLERY_CARD_STYLES = [
  {
    card: 'border-orange-200/80 shadow-xl shadow-orange-500/12 bg-gradient-to-b from-white to-orange-50/45 lg:-rotate-1',
    accent: 'text-[#FF5A36]',
  },
  {
    card: 'border-sky-200/80 shadow-xl shadow-sky-500/12 bg-gradient-to-b from-white to-sky-50/45 lg:rotate-1',
    accent: 'text-[#2B95D6]',
  },
  {
    card: 'border-emerald-200/80 shadow-xl shadow-emerald-500/12 bg-gradient-to-b from-white to-emerald-50/45 lg:-rotate-1',
    accent: 'text-[#00B49A]',
  },
  {
    card: 'border-violet-200/80 shadow-xl shadow-violet-500/12 bg-gradient-to-b from-white to-violet-50/45 lg:rotate-1',
    accent: 'text-[#8B5CF6]',
  },
  {
    card: 'border-amber-200/80 shadow-xl shadow-amber-500/12 bg-gradient-to-b from-white to-amber-50/45 lg:-rotate-1',
    accent: 'text-[#D97706]',
  },
  {
    card: 'border-rose-200/80 shadow-xl shadow-rose-500/12 bg-gradient-to-b from-white to-rose-50/45 lg:rotate-1',
    accent: 'text-[#F43F5E]',
  },
];

export function GalleryPage({ content }: GalleryPageProps) {
  const { galleryPhotos, settings } = content;
  const realPhotos = galleryPhotos.filter((p) => p.isRealPhoto && p.url);
  const usingRealPhotos = realPhotos.length > 0;
  const displayPool = usingRealPhotos ? realPhotos : INSPIRATION_GALLERY;

  const categories = [
    'Toutes',
    ...Array.from(new Set(displayPool.map((p) => p.category).filter(Boolean))),
  ];
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'Toutes'
      ? displayPool
      : displayPool.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  return (
    <div className="relative bg-white py-12 md:py-16 overflow-x-hidden">
      <RainbowBackdrop intensity="rich" />
      <PlayfulFloatingShapes />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <header className="space-y-3 max-w-3xl">
          <p className="text-sm font-bold text-[#FF5A36]">
            Galerie photos · {settings.city}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
            Découvrir les <span className="rainbow-text">espaces en images</span>
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {usingRealPhotos
              ? 'Découvrez les photographies réelles du parc de Fourmies.'
              : 'Aperçu de l’ambiance et du niveau d’aménagement prévus pour notre ouverture en décembre 2026 à Fourmies. Les clichés réels du lieu remplaceront ces aperçus dès la fin des travaux.'}
          </p>
        </header>

        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'rainbow-gradient text-white shadow-md shadow-rose-500/20'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#2B95D6] hover:text-[#2B95D6]'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo, index) => {
              const theme = GALLERY_CARD_STYLES[index % GALLERY_CARD_STYLES.length];
              return (
                <motion.figure
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className={`group rounded-3xl overflow-hidden border ${theme.card}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#FF5A36]"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <figcaption className="px-5 py-4 text-sm text-slate-900">
                      <span className={`text-xs font-bold block ${theme.accent}`}>
                        {photo.category}
                        {!photo.isRealPhoto && ' · Aperçu d’ambiance'}
                      </span>
                      <span className="font-display font-bold text-base mt-1 block">
                        {photo.caption}
                      </span>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {lightboxIndex !== null && visiblePhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Agrandissement photo"
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <RainbowRibbon />
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fermer la photo"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-[#FF5A36] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh]">
              <img
                src={visiblePhotos[lightboxIndex].url}
                alt={visiblePhotos[lightboxIndex].caption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white">
              <div>
                <p className="font-display font-bold text-lg text-slate-900">
                  {visiblePhotos[lightboxIndex].caption}
                </p>
                <p className="text-xs font-semibold text-[#2B95D6]">
                  {visiblePhotos[lightboxIndex].category}
                </p>
              </div>
              {visiblePhotos.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label="Photo précédente"
                    className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-sky-50 hover:border-[#2B95D6] hover:text-[#2B95D6] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                    aria-label="Photo suivante"
                    className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-orange-50 hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
