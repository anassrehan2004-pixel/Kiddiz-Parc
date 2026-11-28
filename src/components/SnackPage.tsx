import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';
import type { SiteContent } from '../types/kiddiz.ts';
import { PHOTO_PATHS, PhotoImage, RainbowBackdrop } from './Media.tsx';

interface SnackPageProps {
  content: SiteContent;
}

const SNACK_CARD_THEMES = [
  'bg-gradient-to-br from-teal-50/90 to-cyan-50/70 border-teal-200/80 shadow-lg shadow-teal-500/10',
  'bg-gradient-to-br from-orange-50/90 to-amber-50/70 border-orange-200/80 shadow-lg shadow-orange-500/10',
  'bg-gradient-to-br from-sky-50/90 to-indigo-50/70 border-sky-200/80 shadow-lg shadow-sky-500/10',
  'bg-gradient-to-br from-rose-50/90 to-purple-50/70 border-rose-200/80 shadow-lg shadow-rose-500/10',
];

export function SnackPage({ content }: SnackPageProps) {
  const { snackCategories, snackItems, settings } = content;
  const [activeCategory, setActiveCategory] = useState<string>('Toutes');

  const categories = ['Toutes', ...snackCategories];
  const filteredItems =
    activeCategory === 'Toutes'
      ? snackItems
      : snackItems.filter((item) => item.category === activeCategory);

  return (
    <div className="relative bg-white py-12 md:py-16 overflow-x-hidden">
      <RainbowBackdrop intensity="rich" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            className="lg:col-span-6 space-y-4"
          >
            <p className="text-sm font-bold text-[#00B49A]">
              Snack & espace parents · {settings.city}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
              La carte du <span className="rainbow-text">snack & café</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Un comptoir convivial face aux aires de jeux pour les pauses gourmandes des enfants
              et les moments de détente des parents.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="lg:col-span-6"
          >
            <div className="p-1.5 rounded-[2rem] rainbow-gradient shadow-2xl shadow-teal-500/15">
              <div className="overflow-hidden rounded-[1.7rem] bg-white aspect-[4/3]">
                <PhotoImage
                  src={PHOTO_PATHS.snack}
                  alt="Salon snack familial donnant sur les structures de jeux"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200/80 pb-5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#00C49A] to-[#2B95D6] text-white shadow-md shadow-teal-500/20'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#00C49A] hover:text-[#00B49A]'
                }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className={`rounded-3xl border p-6 flex items-start justify-between gap-4 ${
                  SNACK_CARD_THEMES[idx % SNACK_CARD_THEMES.length]
                }`}
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#00B49A]">{item.category}</p>
                  <h2 className="font-display text-xl font-bold text-slate-900">{item.name}</h2>
                  {item.description && (
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  )}
                </div>
                <span className="font-display text-lg font-extrabold text-[#FF5A36] tabular-nums shrink-0">
                  {item.priceLabel}
                </span>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
            className="rounded-3xl bg-gradient-to-br from-teal-50/90 via-sky-50/70 to-amber-50/60 border border-teal-200/80 p-8 sm:p-10 shadow-xl shadow-teal-500/10 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00C49A] to-[#2B95D6] text-white flex items-center justify-center shadow-md shrink-0">
              <Coffee className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Carte en cours de préparation pour décembre 2026
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
                Les produits, boissons et tarifs officiels du snack seront affichés ici dès leur
                validation dans l’espace gestion. Aucune offre n’est inventée à l’avance afin de
                garantir une information exacte aux familles.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
