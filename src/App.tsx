import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { DEFAULT_SITE_CONTENT } from './data/defaultContent.ts';
import type { PageRoute, SiteContent } from './types/kiddiz.ts';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './components/HomePage.tsx';
import { ParkPage } from './components/ParkPage.tsx';
import { PricesHoursPage } from './components/PricesHoursPage.tsx';
import { BirthdayPage } from './components/BirthdayPage.tsx';
import { SnackPage } from './components/SnackPage.tsx';
import { GalleryPage } from './components/GalleryPage.tsx';
import { ContactPage } from './components/ContactPage.tsx';
import { CmsPanel } from './components/CmsPanel.tsx';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/le-parc',
  '/tarifs-horaires',
  '/anniversaires',
  '/snack',
  '/galerie',
  '/contact',
  '/gestion',
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'Kiddiz Parc — Parc de jeux couvert à Fourmies (Avesnois, Nord)',
  '/le-parc': 'Le parc de 1 000 m² — Kiddiz Parc Fourmies',
  '/tarifs-horaires': 'Tarifs & horaires d’ouverture — Kiddiz Parc Fourmies',
  '/anniversaires': 'Organiser un anniversaire — Kiddiz Parc Fourmies',
  '/snack': 'La carte du snack — Kiddiz Parc Fourmies',
  '/galerie': 'Galerie photos — Kiddiz Parc Fourmies',
  '/contact': 'Contact & accès — Kiddiz Parc Fourmies',
  '/gestion': 'Espace gestion — Kiddiz Parc',
};

function resolveRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(clean as PageRoute) ? (clean as PageRoute) : '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.settings) {
          setContent(data as SiteContent);
        }
      })
      .catch(() => {
        // Keep default content if offline
      });
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [route]);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {route === '/' && <HomePage content={content} onNavigate={navigate} />}
            {route === '/le-parc' && <ParkPage content={content} onNavigate={navigate} />}
            {route === '/tarifs-horaires' && (
              <PricesHoursPage content={content} onNavigate={navigate} />
            )}
            {route === '/anniversaires' && <BirthdayPage content={content} />}
            {route === '/snack' && <SnackPage content={content} />}
            {route === '/galerie' && <GalleryPage content={content} />}
            {route === '/contact' && <ContactPage content={content} />}
            {route === '/gestion' && (
              <CmsPanel content={content} onContentUpdated={setContent} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer settings={content.settings} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
