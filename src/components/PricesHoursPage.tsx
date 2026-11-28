import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Info, Clock, Ticket } from 'lucide-react';
import type { PageRoute, SiteContent } from '../types/kiddiz.ts';
import { RainbowBackdrop } from './Media.tsx';

interface PricesHoursPageProps {
  content: SiteContent;
  onNavigate: (route: PageRoute) => void;
}

export function PricesHoursPage({ content, onNavigate }: PricesHoursPageProps) {
  const { settings, openingHours, pricingTiers } = content;

  return (
    <div className="relative bg-white py-12 md:py-16 overflow-x-hidden">
      <RainbowBackdrop intensity="rich" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <header className="space-y-3 max-w-2xl">
          <p className="text-sm font-bold text-[#00B49A]">
            Informations pratiques · {settings.city}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
            Tarifs & <span className="rainbow-text">horaires d’ouverture</span>
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Retrouvez ici les horaires d’accueil et les formules d’entrée de Kiddiz Parc à Fourmies
            ({settings.openingDateLabel}).
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.section
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-amber-50/95 to-orange-50/70 border border-amber-200/80 p-6 sm:p-8 shadow-xl shadow-amber-500/12 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFB800] to-[#F97316] text-white flex items-center justify-center shadow-md">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Horaires d’ouverture
                </h2>
                <p className="text-xs font-semibold text-slate-500">
                  {settings.openingDateLabel}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-amber-200/50">
              {openingHours.map((row) => (
                <div key={row.id} className="py-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <dt className="font-bold text-slate-900">{row.day}</dt>
                    {row.note && <p className="text-xs text-slate-500 mt-0.5">{row.note}</p>}
                  </div>
                  <dd className="text-sm font-semibold text-slate-700 tabular-nums text-right">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-2xl bg-white/85 border border-amber-200/70 p-4 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
              <Info className="w-4 h-4 text-[#FF5A36] shrink-0 mt-0.5" />
              <p>{settings.hoursNote}</p>
            </div>
          </motion.section>

          <motion.section
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-sky-50/95 to-purple-50/70 border border-sky-200/80 p-6 sm:p-8 shadow-xl shadow-sky-500/12 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2B95D6] to-[#8B5CF6] text-white flex items-center justify-center shadow-md">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">Tarifs d’entrée</h2>
                <p className="text-xs font-semibold text-slate-500">
                  Parc de jeux {settings.surfaceLabel}
                </p>
              </div>
            </div>

            <div className="divide-y divide-sky-200/50">
              {pricingTiers.map((tier) => (
                <div key={tier.id} className="py-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-bold text-slate-900">{tier.label}</h3>
                    <span className="font-display text-lg font-extrabold text-[#FF5A36] tabular-nums shrink-0">
                      {tier.priceLabel}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#00B49A]">{tier.ageRange}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{tier.details}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white/85 border border-sky-200/70 p-4 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
              <Info className="w-4 h-4 text-[#00B49A] shrink-0 mt-0.5" />
              <p>{settings.pricingNote}</p>
            </div>
          </motion.section>
        </div>

        <section className="relative rounded-3xl bg-gradient-to-br from-[#131B3A] via-[#1E2552] to-[#2B1D54] text-white p-8 shadow-2xl shadow-indigo-900/20 overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="absolute inset-0 bg-editorial-dots-light opacity-40 pointer-events-none" />
          <div className="space-y-1 relative z-10">
            <h2 className="font-display text-2xl font-bold text-white">
              Vous préparez un anniversaire à Fourmies ?
            </h2>
            <p className="text-sm text-slate-300">
              Consultez les disponibilités et envoyez votre demande de réservation en ligne.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('/anniversaires')}
            className="relative z-10 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl rainbow-gradient text-white font-bold shadow-lg shadow-rose-500/25 hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Organiser un anniversaire</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </section>
      </div>
    </div>
  );
}
