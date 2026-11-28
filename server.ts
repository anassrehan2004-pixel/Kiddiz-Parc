import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { DEFAULT_SITE_CONTENT } from './src/data/defaultContent.ts';
import type {
  BirthdayBooking,
  ContactMessage,
  SiteContent,
} from './src/types/kiddiz.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const CMS_PIN = process.env.CMS_PIN || 'kiddiz2026';
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'kiddiz-store.json');

interface StoreData {
  content: SiteContent;
  bookings: BirthdayBooking[];
  contacts: ContactMessage[];
}

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = {
      content: DEFAULT_SITE_CONTENT,
      bookings: [],
      contacts: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      content: parsed.content ?? DEFAULT_SITE_CONTENT,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
  } catch {
    const fallback: StoreData = {
      content: DEFAULT_SITE_CONTENT,
      bookings: [],
      contacts: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function verifyCmsPin(req: express.Request): boolean {
  const pin = req.header('x-kiddiz-pin') || '';
  return pin === CMS_PIN;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  ensureStore();

  // Public: get CMS content
  app.get('/api/content', (_req, res) => {
    const store = ensureStore();
    res.json(store.content);
  });

  // CMS: verify access PIN
  app.post('/api/cms/verify', (req, res) => {
    const pin = typeof req.body?.pin === 'string' ? req.body.pin.trim() : '';
    if (pin !== CMS_PIN) {
      res.status(401).json({ ok: false, error: 'Code d’accès incorrect.' });
      return;
    }
    res.json({ ok: true });
  });

  // CMS: update content
  app.put('/api/content', (req, res) => {
    if (!verifyCmsPin(req)) {
      res.status(401).json({ error: 'Accès non autorisé.' });
      return;
    }
    const nextContent = req.body as SiteContent;
    if (!nextContent || !nextContent.settings || !Array.isArray(nextContent.openingHours)) {
      res.status(400).json({ error: 'Format de contenu invalide.' });
      return;
    }
    const store = ensureStore();
    store.content = nextContent;
    saveStore(store);
    res.json({ ok: true, content: store.content });
  });

  // Public: check birthday slot availability for a date
  app.get('/api/availability', (req, res) => {
    const date = typeof req.query.date === 'string' ? req.query.date : '';
    const store = ensureStore();
    const slots = store.content.settings.bookingSlots || [];
    const maxPerSlot = store.content.settings.maxBookingsPerSlot || 3;

    const counts: Record<string, number> = {};
    for (const slot of slots) {
      counts[slot] = 0;
    }

    if (date) {
      for (const booking of store.bookings) {
        if (booking.preferredDate === date && booking.status !== 'annulee') {
          counts[booking.preferredTime] = (counts[booking.preferredTime] || 0) + 1;
        }
      }
    }

    res.json({
      date,
      maxPerSlot,
      slots: slots.map((slot) => ({
        slot,
        bookedCount: counts[slot] || 0,
        remaining: Math.max(0, maxPerSlot - (counts[slot] || 0)),
      })),
    });
  });

  // Public: submit a birthday booking request
  app.post('/api/bookings', (req, res) => {
    const body = req.body || {};
    const parentName = String(body.parentName || '').trim();
    const parentEmail = String(body.parentEmail || '').trim();
    const parentPhone = String(body.parentPhone || '').trim();
    const childFirstName = String(body.childFirstName || '').trim();
    const childAge = String(body.childAge || '').trim();
    const preferredDate = String(body.preferredDate || '').trim();
    const preferredTime = String(body.preferredTime || '').trim();
    const packageId = String(body.packageId || 'pre-reservation').trim();
    const packageName = String(body.packageName || 'Pré-réservation anniversaire').trim();
    const childrenCount = Number(body.childrenCount || 0);
    const notes = String(body.notes || '').trim().slice(0, 1000);

    if (!parentName || parentName.length < 2) {
      res.status(400).json({ error: 'Merci d’indiquer le nom du parent responsable.' });
      return;
    }
    if (!isValidEmail(parentEmail)) {
      res.status(400).json({ error: 'Merci d’indiquer une adresse e-mail valide.' });
      return;
    }
    if (!parentPhone || parentPhone.replace(/\D/g, '').length < 8) {
      res.status(400).json({ error: 'Merci d’indiquer un numéro de téléphone valide.' });
      return;
    }
    if (!childFirstName) {
      res.status(400).json({ error: 'Merci d’indiquer le prénom de l’enfant fêté.' });
      return;
    }
    if (!preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      res.status(400).json({ error: 'Merci de choisir une date valide.' });
      return;
    }
    if (!preferredTime) {
      res.status(400).json({ error: 'Merci de choisir un créneau horaire.' });
      return;
    }
    if (!Number.isFinite(childrenCount) || childrenCount < 1 || childrenCount > 60) {
      res.status(400).json({ error: 'Le nombre d’enfants doit être compris entre 1 et 60.' });
      return;
    }

    const store = ensureStore();
    const maxPerSlot = store.content.settings.maxBookingsPerSlot || 3;
    const existingInSlot = store.bookings.filter(
      (b) =>
        b.preferredDate === preferredDate &&
        b.preferredTime === preferredTime &&
        b.status !== 'annulee'
    ).length;

    if (existingInSlot >= maxPerSlot) {
      res.status(409).json({
        error: 'Ce créneau est complet pour la date choisie. Merci de sélectionner un autre horaire.',
      });
      return;
    }

    const reference = `KP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const newBooking: BirthdayBooking = {
      id: crypto.randomUUID(),
      reference,
      createdAt: new Date().toISOString(),
      packageId,
      packageName,
      preferredDate,
      preferredTime,
      childrenCount,
      childFirstName,
      childAge,
      parentName,
      parentEmail,
      parentPhone,
      notes,
      status: 'demande_recue',
      paymentStatus: store.content.settings.paymentProviderConfigured
        ? 'en_attente_configuration'
        : 'demande_sans_paiement',
    };

    store.bookings.unshift(newBooking);
    saveStore(store);

    res.status(201).json({
      ok: true,
      booking: newBooking,
      paymentProviderConfigured: store.content.settings.paymentProviderConfigured,
      emailConfirmationConfigured: store.content.settings.emailConfirmationConfigured,
    });
  });

  // CMS: list bookings
  app.get('/api/bookings', (req, res) => {
    if (!verifyCmsPin(req)) {
      res.status(401).json({ error: 'Accès non autorisé.' });
      return;
    }
    const store = ensureStore();
    res.json(store.bookings);
  });

  // CMS: update booking status
  app.patch('/api/bookings/:id', (req, res) => {
    if (!verifyCmsPin(req)) {
      res.status(401).json({ error: 'Accès non autorisé.' });
      return;
    }
    const { id } = req.params;
    const status = req.body?.status;
    if (status !== 'demande_recue' && status !== 'confirmee' && status !== 'annulee') {
      res.status(400).json({ error: 'Statut invalide.' });
      return;
    }
    const store = ensureStore();
    const booking = store.bookings.find((b) => b.id === id);
    if (!booking) {
      res.status(404).json({ error: 'Demande introuvable.' });
      return;
    }
    booking.status = status;
    saveStore(store);
    res.json({ ok: true, booking });
  });

  // Public: submit contact message
  app.post('/api/contact', (req, res) => {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const subject = String(body.subject || 'Demande d’informations').trim();
    const message = String(body.message || '').trim();

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Merci d’indiquer votre nom.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Merci d’indiquer une adresse e-mail valide.' });
      return;
    }
    if (!message || message.length < 10) {
      res.status(400).json({ error: 'Votre message doit contenir au moins 10 caractères.' });
      return;
    }

    const store = ensureStore();
    const entry: ContactMessage = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      subject,
      message: message.slice(0, 2000),
      status: 'nouveau',
    };

    store.contacts.unshift(entry);
    saveStore(store);

    res.status(201).json({ ok: true, messageId: entry.id });
  });

  // CMS: list contact messages
  app.get('/api/contact', (req, res) => {
    if (!verifyCmsPin(req)) {
      res.status(401).json({ error: 'Accès non autorisé.' });
      return;
    }
    const store = ensureStore();
    res.json(store.contacts);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kiddiz Parc server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
