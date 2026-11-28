import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  Calendar,
  Maximize2,
  Cake,
  Coffee,
  Clock,
  Ticket,
  Camera,
  Sparkles,
  Sun,
  Eye,
  HeartHandshake,
} from 'lucide-react';
import type { PageRoute, SiteContent } from '../types/kiddiz.ts';
import {
  HERO_CAROUSEL_SLIDES,
  PHOTO_PATHS,
  PhotoImage,
  PlayfulFloatingShapes,
  RainbowBackdrop,
  RainbowRibbon,
  WaveDivider,
} from './Media.tsx';

interface HomePageProps {
  content: SiteContent;
  onNavigate: (route: PageRoute) => void;
}

const BENTO_ZONES = [
  {
    id: 'slides',
    title: 'Grand labyrinthe & toboggans',
    kicker: 'Sensations & parcours couverts',
    summary:
      'Des structures multi-niveaux avec doubles toboggans géants, ponts suspendus et filets de grimpe pour se dépenser en toute sécurité.',
    image: PHOTO_PATHS.adventureSlides,
    accentHex: '#FF5A36',
    ringClass: 'ring-[#FF5A36]/30 border-[#FF5A36]',
    cardTint: 'bg-gradient-to-br from-orange-50 via-amber-50/70 to-rose-50/60 border-orange-200/80',
  },
  {
    id: 'trampoline',
    title: 'Trampolines & arches colorées',
    kicker: 'Énergie & rebonds',
    summary:
      'Une zone de saut rembourrée et des arches d’escalade multicolores baignées de lumière pour libérer toute leur énergie.',
    image: PHOTO_PATHS.trampoline,
    accentHex: '#D97706',
    ringClass: 'ring-[#FFB800]/35 border-[#FFB800]',
    cardTint: 'bg-gradient-to-br from-amber-50 via-yellow-50/70 to-orange-50/60 border-amber-200/80',
  },
  {
    id: 'toddler',
    title: 'Espace motricité tout-petits',
    kicker: 'Éveil en douceur',
    summary:
      'Une zone calme et lumineuse avec modules en mousse douce, mini-toboggan et piscine à balles pensée pour les plus jeunes.',
    image: PHOTO_PATHS.toddlerWonderland,
    accentHex: '#00B49A',
    ringClass: 'ring-[#00C49A]/30 border-[#00C49A]',
    cardTint: 'bg-gradient-to-br from-emerald-50 via-teal-50/70 to-cyan-50/60 border-emerald-200/80',
  },
];

export function HomePage({ content, onNavigate }: HomePageProps) {
  const {
    settings,
    openingHours,
    pricingTiers,
    playAreas,
    birthdayPackages,
    snackItems,
    galleryPhotos,
    news,
  } = content;

  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedZoneId, setSelectedZoneId] = useState<string>(BENTO_ZONES[0].id);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const currentHero = HERO_CAROUSEL_SLIDES[activeSlide];
  const activeBento = BENTO_ZONES.find((z) => z.id === selectedZoneId) ?? BENTO_ZONES[0];
  const realPhotos = galleryPhotos.filter((p) => p.isRealPhoto && p.url);

  return (
    <div className="bg-white overflow-x-hidden">
      {/* 1. FULL-BLEED AUTOMATIC BACKGROUND CAROUSEL HERO WITH ORGANIC WAVE EXIT */}
      <section className="relative min-h-[600px] lg:min-h-[670px] bg-[#0B1120] text-white overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentHero.id}
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: 1, scale: 1.14 }}
              exit={{ opacity: 0, scale: 1.16 }}
              transition={{
                opacity: { duration: 1.0, ease: 'easeInOut' },
                scale: { duration: 6.2, ease: 'linear' },
              }}
              className="absolute inset-0 will-change-transform"
            >
              <PhotoImage
                src={currentHero.src}
                alt={currentHero.caption}
                className="w-full h-full object-cover object-center"
                fallbackLabel="Kiddiz Parc Fourmies"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/75 via-[#131B3A]/68 to-[#0B1120]/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(15,23,42,0.55),transparent_68%),radial-gradient(circle_at_80%_20%,rgba(255,90,54,0.22),transparent_45%),radial-gradient(circle_at_20%_80%,rgba(43,149,214,0.22),transparent_45%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-22 lg:pb-20 relative z-10 w-full flex-1 flex flex-col justify-center items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="max-w-3xl mx-auto flex flex-col items-center space-y-6"
          >
            <p className="text-xs sm:text-sm font-bold tracking-wide text-white/95">
              <span className="text-[#5EEAD4]">Fourmies, Avesnois</span>
              <span aria-hidden="true" className="mx-2 text-white/40">
                ·
              </span>
              <span className="text-[#FFD54F]">{settings.surfaceLabel}</span>
              <span aria-hidden="true" className="mx-2 text-white/40">
                ·
              </span>
              <span className="text-[#FF8A65]">{settings.openingDateLabel}</span>
            </p>

            <h1 className="font-display text-[clamp(2.4rem,4.7vw,4.15rem)] font-extrabold leading-[1.06] tracking-tight text-white text-balance drop-shadow-sm">
              Un parc de jeux <span className="rainbow-text-light">haut en couleurs</span> à
              Fourmies !
            </h1>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl mx-auto">
              À partir de <strong className="font-semibold text-white">décembre 2026</strong>,
              Kiddiz Parc réunit toboggans géants, trampolines, piscines à balles et fêtes
              d’anniversaire dans un espace couvert de {settings.surfaceLabel}.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('/anniversaires')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl rainbow-gradient text-white font-bold text-sm sm:text-base shadow-xl shadow-orange-500/30 hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Réserver</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('/le-parc')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white font-bold text-sm sm:text-base hover:bg-white/25 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Découvrir le parc</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Soft Cloud Organic Transition */}
        <div className="relative z-10 -mb-px">
          <WaveDivider variant="cloud" fillClass="fill-white" />
        </div>
      </section>

      {/* PLAYFUL TILTED HIGHLIGHT CARDS */}
      <section className="relative py-10 md:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <PlayfulFloatingShapes />
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              icon: Maximize2,
              title: '1 000 m² couverts',
              desc: 'Un grand parc chauffé, coloré et lumineux pour jouer toute l’année à Fourmies.',
              gradient: 'from-orange-50 via-rose-50 to-amber-50',
              iconBg: 'bg-gradient-to-br from-[#FF5A36] to-[#F43F5E]',
              border: 'border-orange-200 shadow-xl shadow-orange-500/15',
              tilt: 'md:-rotate-1',
            },
            {
              icon: Cake,
              title: 'Anniversaires festifs',
              desc: 'Des créneaux réservés et une demande en ligne simple pour les parents.',
              gradient: 'from-amber-50 via-yellow-50 to-orange-50',
              iconBg: 'bg-gradient-to-br from-[#FFB800] to-[#F97316]',
              border: 'border-amber-200 shadow-xl shadow-amber-500/15',
              tilt: 'md:rotate-1',
            },
            {
              icon: Coffee,
              title: 'Coin snack & détente',
              desc: 'Un salon convivial avec visibilité directe sur les aires de jeux.',
              gradient: 'from-teal-50 via-cyan-50 to-sky-50',
              iconBg: 'bg-gradient-to-br from-[#00C49A] to-[#2B95D6]',
              border: 'border-teal-200 shadow-xl shadow-teal-500/15',
              tilt: 'md:-rotate-1',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18, delay: idx * 0.06 }}
                className={`rounded-3xl bg-gradient-to-br ${item.gradient} border ${item.border} ${item.tilt} p-6 flex items-start gap-4 transition-shadow`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${item.iconBg} text-white flex items-center justify-center shrink-0 shadow-md`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-700 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2. PLAYFUL AURORA BENTO ZONES + DOTTED JOURNEY ARC */}
      <section className="relative py-14 md:py-22 bg-gradient-to-b from-white via-sky-50/50 to-purple-50/55 border-t border-slate-200/70 overflow-hidden">
        <RainbowBackdrop intensity="rich" />
        <PlayfulFloatingShapes />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-bold text-[#8B5CF6]">Découvrir Kiddiz Parc</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                Chaque espace a <span className="rainbow-text">sa couleur et son énergie</span>
              </h2>
            </div>
            <motion.button
              type="button"
              whileHover={{ x: 4 }}
              onClick={() => onNavigate('/le-parc')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A36] hover:text-[#8B5CF6] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>Explorer le parc en détail</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Dotted Curved Journey Ribbon */}
          <div className="relative hidden md:grid grid-cols-3 gap-6 py-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 900 50"
              className="absolute inset-x-12 top-3 w-[calc(100%-6rem)] h-12 pointer-events-none text-purple-300"
              fill="none"
            >
              <path
                d="M 40 34 Q 240 -6, 450 28 T 860 22"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="7 7"
              />
            </svg>
            {BENTO_ZONES.map((zone, idx) => {
              const isSelected = selectedZoneId === zone.id;
              return (
                <motion.button
                  key={zone.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`relative z-10 rounded-2xl px-5 py-3.5 text-left border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-white border-purple-300 shadow-lg shadow-purple-500/10'
                      : 'bg-white/75 border-slate-200/80 hover:bg-white'
                  }`}
                >
                  <span
                    className="w-9 h-9 rounded-xl text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm"
                    style={{ backgroundColor: zone.accentHex }}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-slate-900 truncate">
                      {zone.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{zone.kicker}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.button
              type="button"
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              onClick={() => setSelectedZoneId(BENTO_ZONES[0].id)}
              className={`lg:col-span-7 group relative overflow-hidden rounded-3xl min-h-[340px] sm:min-h-[450px] text-left cursor-pointer border-2 shadow-2xl shadow-orange-500/15 transition-all ${
                selectedZoneId === BENTO_ZONES[0].id
                  ? `${BENTO_ZONES[0].ringClass} ring-4`
                  : 'border-white'
              }`}
            >
              <PhotoImage
                src={BENTO_ZONES[0].image}
                alt={BENTO_ZONES[0].title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
                <p className="text-xs font-bold text-[#FFD54F]">{BENTO_ZONES[0].kicker}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                  {BENTO_ZONES[0].title}
                </h3>
                <p className="text-sm text-white/90 mt-2 max-w-lg leading-relaxed">
                  {BENTO_ZONES[0].summary}
                </p>
              </div>
            </motion.button>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {BENTO_ZONES.slice(1).map((zone, idx) => {
                const isSelected = selectedZoneId === zone.id;
                return (
                  <motion.button
                    key={zone.id}
                    type="button"
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`group relative overflow-hidden rounded-3xl min-h-[212px] text-left cursor-pointer border-2 shadow-2xl ${
                      idx === 0 ? 'shadow-amber-500/15' : 'shadow-emerald-500/15'
                    } transition-all ${isSelected ? `${zone.ringClass} ring-4` : 'border-white'}`}
                  >
                    <PhotoImage
                      src={zone.image}
                      alt={zone.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-950/28 to-transparent"
                    />
                    <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                      <p
                        className="text-xs font-bold"
                        style={{ color: idx === 0 ? '#FFD54F' : '#5EEAD4' }}
                      >
                        {zone.kicker}
                      </p>
                      <h3 className="font-display text-xl font-extrabold mt-0.5">{zone.title}</h3>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBento.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 shadow-xl shadow-slate-900/5 space-y-4 ${activeBento.cardTint}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold" style={{ color: activeBento.accentHex }}>
                      {activeBento.kicker}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-0.5">
                      {activeBento.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">Aperçu d’ambiance</span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeBento.summary}
                </p>

                {playAreas.length > 0 ? (
                  <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {playAreas.map((area, idx) => (
                      <div key={area.id} className="space-y-1">
                        <p className="text-xs font-bold text-[#FF5A36]">
                          0{idx + 1}. {area.ageRange}
                        </p>
                        <p className="font-display font-bold text-slate-900">{area.name}</p>
                        <p className="text-xs text-slate-600">{area.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 pt-3 border-t border-slate-200/70">
                    Les fiches définitives des zones confirmées à Fourmies seront affichées ici dès
                    validation finale avant l’ouverture de décembre 2026.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#131B3A] via-[#1C2552] to-[#2B1D54] text-white p-6 sm:p-8 shadow-2xl shadow-indigo-900/20 space-y-5 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-editorial-dots-light opacity-50 pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FFD54F]">
                  <Sparkles className="w-4 h-4" />
                  <span>Actualités du projet · Fourmies</span>
                </div>
                {news.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className="space-y-1.5 pb-4 border-b border-white/10 last:border-0 last:pb-0"
                  >
                    <p className="text-xs font-semibold text-[#5EEAD4]">{item.date}</p>
                    <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PARALLAX STUCK-BACKGROUND STAGE 1: PLAYGROUND HIGHLIGHTS */}
      <section
        className="relative overflow-hidden bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: `url(${PHOTO_PATHS.trampoline})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#131B3A]/85 via-[#1B2554]/80 to-[#271C54]/88"
        />
        <PlayfulFloatingShapes dark />

        <div className="relative z-10 -mt-px">
          <WaveDivider variant="wave" fillClass="fill-purple-50/75" flip />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 text-white">
            <p className="text-sm font-bold text-[#5EEAD4]">
              Expérience famille · Fourmies & Avesnois
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Un parc <span className="rainbow-text-light">conçu pour le plaisir</span> des petits
              et le confort des parents
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Chaque détail de Kiddiz Parc est pensé pour conjuguer jeux actifs en intérieur,
              sécurité des zones d’âge et pauses conviviales en famille.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sun,
                title: 'Ouvert par tous les temps',
                desc: '1 000 m² chauffés et climatisés pour profiter toute l’année, même sous la pluie du Nord.',
                bg: 'from-[#FF5A36] to-[#F43F5E]',
                tilt: 'lg:-rotate-2',
              },
              {
                icon: HeartHandshake,
                title: 'Zones par tranche d’âge',
                desc: 'Un espace tout-petits calme et séparé des grands toboggans et trampolines.',
                bg: 'from-[#FFB800] to-[#F97316]',
                tilt: 'lg:rotate-1',
              },
              {
                icon: Eye,
                title: 'Visibilité directe',
                desc: 'Le salon snack donne directement sur l’aire de jeu pour garder un œil serein.',
                bg: 'from-[#00C49A] to-[#2B95D6]',
                tilt: 'lg:-rotate-1',
              },
              {
                icon: Cake,
                title: 'Fêtes inoubliables',
                desc: 'Créneaux dédiés aux anniversaires avec réservation simplifiée en ligne.',
                bg: 'from-[#8B5CF6] to-[#EC4899]',
                tilt: 'lg:rotate-2',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18, delay: i * 0.06 }}
                  className={`rounded-3xl bg-white/95 backdrop-blur-md p-6 shadow-2xl shadow-slate-950/30 border border-white space-y-4 ${card.tilt}`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.bg} text-white flex items-center justify-center shadow-md`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 -mb-px">
          <WaveDivider variant="cloud" fillClass="fill-rose-50" />
        </div>
      </section>

      {/* 3. FESTIVE LAYERED BIRTHDAY STAGE */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-rose-50 via-amber-50/85 to-violet-50/90">
        <div className="absolute inset-0 bg-editorial-dots opacity-55 pointer-events-none" />
        <PlayfulFloatingShapes />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-bold text-[#F43F5E]">Anniversaires à Fourmies</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                  Fêter son anniversaire dans un décor{' '}
                  <span className="rainbow-text">plein de joie</span>
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-relaxed">
                Offrez une fête inoubliable aux enfants. Choisissez votre date à partir de décembre
                2026, réservez votre créneau en ligne et préparez une journée pleine de rires.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { num: '01.', title: 'Date flexible', color: 'text-[#FF5A36]', tilt: 'sm:-rotate-1' },
                  { num: '02.', title: 'Créneaux en direct', color: 'text-[#00B49A]', tilt: 'sm:rotate-1' },
                  { num: '03.', title: 'Réponse rapide', color: 'text-[#8B5CF6]', tilt: 'sm:-rotate-1' },
                ].map((step) => (
                  <motion.div
                    key={step.num}
                    whileHover={{ y: -3, rotate: 0 }}
                    className={`rounded-2xl bg-white/90 border border-rose-200/70 px-4 py-3 shadow-sm ${step.tilt}`}
                  >
                    <span className={`font-display font-extrabold text-xs ${step.color}`}>
                      {step.num}
                    </span>
                    <p className="font-display font-bold text-sm text-slate-900 mt-0.5">
                      {step.title}
                    </p>
                  </motion.div>
                ))}
              </div>

              {birthdayPackages.length > 0 ? (
                <div className="space-y-3">
                  {birthdayPackages.slice(0, 3).map((pkg) => (
                    <div
                      key={pkg.id}
                      className="rounded-2xl bg-white border border-rose-200/80 px-5 py-3.5 flex items-center justify-between text-sm shadow-sm"
                    >
                      <div>
                        <span className="font-display font-bold text-base text-slate-900">
                          {pkg.name}
                        </span>
                        <span className="mx-2 text-slate-300">·</span>
                        <span className="text-slate-600">{pkg.duration}</span>
                      </div>
                      <span className="font-bold text-[#FF5A36] tabular-nums">
                        {pkg.priceLabel}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-700 bg-white/90 backdrop-blur-sm border border-amber-200 rounded-2xl p-4 shadow-sm">
                  Les formules et tarifs anniversaire officiels seront publiés prochainement. Les
                  pré-réservations de dates sont déjà ouvertes en ligne.
                </p>
              )}

              <div>
                <motion.button
                  type="button"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate('/anniversaires')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl rainbow-gradient text-white font-bold shadow-xl shadow-rose-500/25 hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Organiser un anniversaire</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-6 relative pb-6 sm:pb-10">
              <motion.div
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="p-1.5 rounded-[2rem] rainbow-gradient shadow-2xl shadow-rose-500/20"
              >
                <div className="overflow-hidden rounded-[1.7rem] aspect-[16/10] bg-white">
                  <PhotoImage
                    src={PHOTO_PATHS.birthdayFiesta}
                    alt="Salon anniversaire festif avec grande arche de ballons multicolores et vue sur les jeux"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ rotate: -4 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="hidden sm:block absolute -bottom-2 -left-4 w-52 rounded-2xl p-1 bg-white shadow-2xl shadow-slate-900/20 border border-rose-100"
              >
                <div className="overflow-hidden rounded-xl aspect-[4/3]">
                  <PhotoImage
                    src={PHOTO_PATHS.birthday}
                    alt="Décoration de fête colorée Kiddiz Parc"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <RainbowRibbon />

      {/* 4. PRACTICAL INFO */}
      <section className="relative py-16 md:py-22 bg-white overflow-hidden">
        <RainbowBackdrop />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-bold text-[#00B49A]">Informations pratiques</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                Horaires, tarifs & accès à Fourmies
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {settings.hoursNote}
              </p>
              <div className="pt-2">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('/tarifs-horaires')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#131B3A] text-white text-sm font-bold hover:bg-[#1E2B58] transition-colors shadow-lg shadow-slate-900/15 cursor-pointer whitespace-nowrap"
                >
                  <span>Voir tous les tarifs & horaires</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div
                whileHover={{ y: -6, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50/70 to-rose-50/50 border border-amber-200/80 p-6 shadow-xl shadow-amber-500/12 space-y-4 sm:-rotate-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFB800] to-[#F97316] text-white flex items-center justify-center shadow-md">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    Horaires d’ouverture
                  </h3>
                </div>
                <dl className="divide-y divide-amber-200/50 text-sm">
                  {openingHours.slice(0, 4).map((row) => (
                    <div key={row.id} className="py-2.5 flex items-center justify-between">
                      <dt className="font-semibold text-slate-900">{row.day}</dt>
                      <dd className="text-slate-700 tabular-nums">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              <motion.div
                whileHover={{ y: -6, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="rounded-3xl bg-gradient-to-br from-sky-50 via-indigo-50/70 to-purple-50/50 border border-sky-200/80 p-6 shadow-xl shadow-sky-500/12 space-y-4 sm:rotate-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2B95D6] to-[#8B5CF6] text-white flex items-center justify-center shadow-md">
                    <Ticket className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    Tarifs d’entrée
                  </h3>
                </div>
                <div className="divide-y divide-sky-200/50 text-sm">
                  {pricingTiers.map((tier) => (
                    <div key={tier.id} className="py-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-slate-900">{tier.label}</span>
                        <span className="font-extrabold text-[#FF5A36] tabular-nums">
                          {tier.priceLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{tier.ageRange}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-1 flex items-center gap-2 text-xs text-[#2B95D6] font-bold">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {settings.openingDateLabel} · {settings.city}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PARALLAX STUCK-BACKGROUND STAGE 2: SNACK & CAFE LOUNGE */}
      <section
        className="relative overflow-hidden bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: `url(${PHOTO_PATHS.snack})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#063A38]/88 via-[#0D5B5D]/84 to-[#12466B]/88"
        />
        <PlayfulFloatingShapes dark />

        <div className="relative z-10 -mt-px">
          <WaveDivider variant="wave" fillClass="fill-white" flip />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              whileHover={{ scale: 1.02, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="lg:col-span-6 order-2 lg:order-1 lg:-rotate-1"
            >
              <div className="p-2 rounded-[2rem] rainbow-gradient shadow-2xl">
                <div className="overflow-hidden rounded-[1.6rem] aspect-[4/3] bg-white">
                  <PhotoImage
                    src={PHOTO_PATHS.snack}
                    alt="Salon café et espace snack coloré donnant sur les aires de jeux"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5 text-white">
              <p className="text-sm font-bold text-[#5EEAD4]">Espace snack & café</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
                Une pause gourmande face aux structures de jeux
              </h2>
              <p className="text-base text-teal-100 leading-relaxed">
                Boissons chaudes, rafraîchissements et pauses sucrées dans un salon lumineux avec
                visibilité directe sur l’aire de jeu pour garder un œil sur les enfants.
              </p>

              {snackItems.length > 0 ? (
                <div className="space-y-2">
                  {snackItems.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white/12 backdrop-blur-md px-4 py-2.5 flex items-baseline justify-between text-sm border border-white/20"
                    >
                      <span className="font-semibold text-white">{item.name}</span>
                      <span className="font-bold text-[#FFD54F] tabular-nums">
                        {item.priceLabel}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-teal-100/90 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4">
                  La carte complète et les tarifs seront publiés avant l’ouverture de décembre
                  2026.
                </p>
              )}

              <div>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate('/snack')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFD54F] text-slate-950 text-sm font-extrabold shadow-lg hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Découvrir la carte</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 -mb-px">
          <WaveDivider variant="cloud" fillClass="fill-white" />
        </div>
      </section>

      {/* 5. PLAYFUL TILTED GALLERY MOSAIC & FOURMIES LOCATION */}
      <section className="relative bg-gradient-to-b from-white via-purple-50/35 to-white py-16 md:py-22 overflow-hidden">
        <PlayfulFloatingShapes />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#2B95D6]">Galerie photos</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                  Aperçu en couleurs des espaces
                </h2>
              </div>
              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                onClick={() => onNavigate('/galerie')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A36] hover:text-[#8B5CF6] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Camera className="w-4 h-4" />
                <span>Voir toute la galerie</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {(realPhotos.length >= 4
                ? realPhotos.slice(0, 4).map((p) => ({ url: p.url, caption: p.caption }))
                : [
                    { url: PHOTO_PATHS.trampoline, caption: 'Arches & trampolines' },
                    { url: PHOTO_PATHS.adventureSlides, caption: 'Grands toboggans doubles' },
                    { url: PHOTO_PATHS.ballPit, caption: 'Piscine à balles géante' },
                    { url: PHOTO_PATHS.toddlerWonderland, caption: 'Parcours des tout-petits' },
                  ]
              ).map((item, idx) => {
                const styles = [
                  'shadow-xl shadow-orange-500/15 border-orange-200/80 lg:-rotate-2',
                  'shadow-xl shadow-amber-500/15 border-amber-200/80 lg:rotate-1',
                  'shadow-xl shadow-sky-500/15 border-sky-200/80 lg:-rotate-1',
                  'shadow-xl shadow-emerald-500/15 border-emerald-200/80 lg:rotate-2',
                ];
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    onClick={() => onNavigate('/galerie')}
                    className={`group text-left rounded-3xl overflow-hidden bg-white border ${styles[idx % styles.length]} cursor-pointer`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <PhotoImage
                        src={item.url}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="px-5 py-4 text-sm font-bold text-slate-900">{item.caption}</p>
                  </motion.button>
                );
              })}
            </div>
            {realPhotos.length === 0 && (
              <p className="text-xs text-slate-500">
                Aperçu d’ambiance — les photographies réelles du parc de Fourmies seront ajoutées
                dès l’ouverture en décembre 2026.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t border-slate-200/80">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A36]">
                <MapPin className="w-4 h-4" />
                <span>Fourmies · Avesnois, Nord</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
                Facile d’accès pour toutes les familles du secteur
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {settings.addressLine}
                <br />
                {settings.postalCode} {settings.city} · {settings.region}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 text-slate-900 text-sm font-bold shadow-sm hover:border-[#2B95D6] hover:text-[#2B95D6] transition-colors whitespace-nowrap"
                >
                  <span>Ouvrir dans Google Maps</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#2B95D6] to-[#8B5CF6] text-white text-sm font-bold shadow-md shadow-indigo-500/20 hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Nous contacter</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-1.5 rounded-3xl rainbow-gradient shadow-2xl shadow-sky-500/15">
                <div className="rounded-[1.35rem] overflow-hidden bg-white h-[340px]">
                  <iframe
                    title="Carte Google Maps de Fourmies pour Kiddiz Parc"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.googleMapsEmbedQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
