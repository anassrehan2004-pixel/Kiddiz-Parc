import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Ruler, Calendar } from 'lucide-react';
import type { PageRoute, SiteContent } from '../types/kiddiz.ts';
import { PHOTO_PATHS, PhotoImage, PlayfulFloatingShapes, RainbowBackdrop } from './Media.tsx';

interface ParkPageProps {
  content: SiteContent;
  onNavigate: (route: PageRoute) => void;
}

export function ParkPage({ content, onNavigate }: ParkPageProps) {
  const { settings, playAreas } = content;

  const inspirationZones = [
    {
      title: 'Grandes structures & toboggans',
      desc: 'Tours d’escalade, ponts de singe et toboggans doubles colorés pour grimper et glisser en toute sécurité.',
      img: PHOTO_PATHS.adventureSlides,
      cardStyle: 'from-orange-50/95 to-rose-50/75 border-orange-200/80 shadow-orange-500/12 md:-rotate-1',
      labelColor: 'text-[#FF5A36]',
    },
    {
      title: 'Trampolines & arches arc-en-ciel',
      desc: 'Une aire de rebonds dynamique avec tapis épais et modules multicolores pour dépenser son énergie.',
      img: PHOTO_PATHS.trampoline,
      cardStyle: 'from-amber-50/95 to-yellow-50/75 border-amber-200/80 shadow-amber-500/12 md:rotate-1',
      labelColor: 'text-[#D97706]',
    },
    {
      title: 'Espace motricité tout-petits',
      desc: 'Un espace calme avec mini-toboggan, piscine à balles douce et parcours d’éveil adaptés aux plus jeunes.',
      img: PHOTO_PATHS.toddlerWonderland,
      cardStyle: 'from-emerald-50/95 to-teal-50/75 border-emerald-200/80 shadow-teal-500/12 md:-rotate-1',
      labelColor: 'text-[#00B49A]',
    },
  ];

  return (
    <div className="relative bg-white py-12 md:py-16 overflow-x-hidden">
      <RainbowBackdrop intensity="rich" />
      <PlayfulFloatingShapes />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-sm font-bold text-[#8B5CF6]">
              Le parc · Fourmies ({settings.region})
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
              1 000 m² de jeux couverts pour <span className="rainbow-text">grandir en s’amusant</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              À partir de décembre 2026, Kiddiz Parc accueille les enfants et leurs parents à
              Fourmies dans un parc intérieur lumineux et coloré pensé pour les familles de
              l’Avesnois.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200/80 p-4 flex items-center gap-3 shadow-md shadow-orange-500/10"
              >
                <Ruler className="w-5 h-5 text-[#FF5A36] shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Surface intérieure</p>
                  <p className="font-display font-bold text-slate-900">{settings.surfaceLabel}</p>
                </div>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-200/80 p-4 flex items-center gap-3 shadow-md shadow-teal-500/10"
              >
                <Calendar className="w-5 h-5 text-[#00B49A] shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Ouverture prévue</p>
                  <p className="font-display font-bold text-slate-900">Décembre 2026</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="lg:col-span-6"
          >
            <div className="p-1.5 rounded-[2rem] rainbow-gradient shadow-2xl shadow-purple-500/20">
              <div className="overflow-hidden rounded-[1.7rem] aspect-[16/9] bg-white">
                <PhotoImage
                  src={PHOTO_PATHS.hero}
                  alt="Vue d'ensemble d'un parc de jeux couvert avec toboggans spirales et ponts de singe"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <section className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-bold text-[#2B95D6]">Les espaces de jeu</p>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight">
              Des zones colorées adaptées à chaque âge
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {inspirationZones.map((zone, i) => (
              <motion.article
                key={zone.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18, delay: i * 0.06 }}
                className={`group rounded-3xl bg-gradient-to-br ${zone.cardStyle} border shadow-xl overflow-hidden`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <PhotoImage
                    src={zone.img}
                    alt={zone.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className={`text-xs font-bold ${zone.labelColor}`}>
                    0{i + 1}. Aperçu d’ambiance
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900">{zone.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{zone.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {playAreas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {playAreas.map((area, idx) => (
                <div
                  key={area.id}
                  className="rounded-3xl bg-white border border-purple-200/80 p-6 space-y-2 shadow-lg shadow-purple-500/8"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold text-[#FF5A36]">
                      0{idx + 1}. {area.ageRange}
                    </span>
                    <span className="font-medium">{area.statusLabel}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">{area.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{area.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-gradient-to-r from-amber-50/85 via-rose-50/65 to-purple-50/85 border border-amber-200/80 p-6 sm:p-8 shadow-md">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Fiches détaillées des zones en cours de validation
              </h3>
              <p className="text-sm text-slate-700 mt-2 max-w-3xl leading-relaxed">
                Les fiches techniques et tranches d’âge exactes de chaque zone confirmée à Fourmies
                seront affichées ici dès validation finale par l’équipe Kiddiz Parc dans l’espace
                gestion.
              </p>
            </div>
          )}
        </section>

        <section className="relative rounded-[2rem] bg-gradient-to-br from-[#131B3A] via-[#1C2552] to-[#271F5A] text-white p-8 md:p-10 shadow-2xl shadow-indigo-900/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="absolute inset-0 bg-editorial-dots-light opacity-45 pointer-events-none" />
          <div className="lg:col-span-5 relative z-10">
            <div className="p-1.5 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/25">
              <div className="overflow-hidden rounded-[1.3rem] aspect-[4/3]">
                <PhotoImage
                  src={PHOTO_PATHS.toddler}
                  alt="Espace sécurisé pour les tout-petits avec tapis épais"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#5EEAD4]">
              <ShieldCheck className="w-5 h-5" />
              <span>Accueil & repères pour les parents</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Des repères clairs pour jouer sereinement
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-200">
              {settings.safetyRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-display font-bold text-[#FFD54F] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-4">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('/tarifs-horaires')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-[#131B3A] text-sm font-bold hover:bg-[#FFD54F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Consulter les tarifs & horaires</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('/anniversaires')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl rainbow-gradient text-white text-sm font-bold shadow-md shadow-orange-500/25 hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Organiser un anniversaire</span>
              </motion.button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
