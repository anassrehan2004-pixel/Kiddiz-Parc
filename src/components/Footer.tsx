import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import type { PageRoute, SiteSettings } from '../types/kiddiz.ts';
import { BrandMark, PHOTO_PATHS, PlayfulFloatingShapes, WaveDivider } from './Media.tsx';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ settings, onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer
      className="relative overflow-hidden bg-cover bg-center md:bg-fixed text-slate-100 mt-8"
      style={{ backgroundImage: `url(${PHOTO_PATHS.hero})` }}
    >
      {/* Rich Deep Indigo-Violet Contrast Scrim over Fixed Background Photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/88 via-[#1A204E]/84 to-[#281648]/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_75%,rgba(0,196,154,0.18),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(255,90,54,0.18),transparent_45%)]"
      />
      <PlayfulFloatingShapes dark />

      {/* Organic Cloud Wave Transition from White Content Above */}
      <div className="relative z-10 -mt-px">
        <WaveDivider variant="cloud" fillClass="fill-white" flip />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/15">
          {/* Playful Frosted Brand Card */}
          <motion.div
            whileHover={{ y: -4, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="md:col-span-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4 shadow-xl md:-rotate-1"
          >
            <div className="inline-flex items-center gap-3">
              <BrandMark className="w-9 h-9" />
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                {settings.parkName}
              </span>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed">
              Parc de jeux couvert de {settings.surfaceLabel} pour les enfants et les familles de
              Fourmies, de l’Avesnois et du Nord. {settings.openingDateLabel}.
            </p>
            <div className="flex items-start gap-2.5 text-sm text-white/95">
              <MapPin className="w-4 h-4 text-[#FFD54F] shrink-0 mt-0.5" />
              <span>
                {settings.addressLine} · {settings.postalCode} {settings.city} ({settings.region})
              </span>
            </div>
          </motion.div>

          {/* Navigation Frosted Card */}
          <motion.div
            whileHover={{ y: -4, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="md:col-span-4 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4 shadow-xl md:rotate-1"
          >
            <h2 className="inline-flex items-center gap-2 font-display text-base font-extrabold text-[#FFD54F]">
              <Sparkles className="w-4 h-4" />
              <span>Explorer le parc</span>
            </h2>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-slate-100 font-medium">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-[#FFD54F] transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="/le-parc" onClick={(e) => go(e, '/le-parc')} className="hover:text-[#FFD54F] transition-colors">
                  Le parc
                </a>
              </li>
              <li>
                <a href="/tarifs-horaires" onClick={(e) => go(e, '/tarifs-horaires')} className="hover:text-[#FFD54F] transition-colors">
                  Tarifs & horaires
                </a>
              </li>
              <li>
                <a href="/anniversaires" onClick={(e) => go(e, '/anniversaires')} className="hover:text-[#FFD54F] transition-colors">
                  Anniversaires
                </a>
              </li>
              <li>
                <a href="/snack" onClick={(e) => go(e, '/snack')} className="hover:text-[#FFD54F] transition-colors">
                  Snack
                </a>
              </li>
              <li>
                <a href="/galerie" onClick={(e) => go(e, '/galerie')} className="hover:text-[#FFD54F] transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#FFD54F] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Frosted Card */}
          <motion.div
            whileHover={{ y: -4, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="md:col-span-3 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4 shadow-xl md:-rotate-1"
          >
            <h2 className="font-display text-base font-extrabold text-[#5EEAD4]">
              Contact & accès
            </h2>
            <div className="space-y-2.5 text-sm text-slate-100">
              <p>
                Téléphone :{' '}
                {settings.phone ? (
                  <a href={`tel:${settings.phone}`} className="text-white font-semibold hover:underline">
                    {settings.phone}
                  </a>
                ) : (
                  <span className="text-slate-300">À communiquer</span>
                )}
              </p>
              <p>
                E-mail :{' '}
                {settings.email ? (
                  <a href={`mailto:${settings.email}`} className="text-white font-semibold hover:underline">
                    {settings.email}
                  </a>
                ) : (
                  <span className="text-slate-300">À communiquer</span>
                )}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFD54F] text-slate-950 hover:bg-white transition-colors font-bold text-xs shadow-sm"
                >
                  <span>Itinéraire Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                {settings.facebookUrl && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-[#FFD54F] transition-colors text-xs font-semibold"
                  >
                    Facebook <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-[#FFD54F] transition-colors text-xs font-semibold"
                  >
                    Instagram <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} {settings.parkName} · Fourmies (59610), Avesnois, Nord.
          </p>
        </div>
      </div>
    </footer>
  );
}
