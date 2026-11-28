import React, { useEffect, useState } from 'react';
import { Lock, Save, Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import type {
  BirthdayBooking,
  ContactMessage,
  SiteContent,
} from '../types/kiddiz.ts';

interface CmsPanelProps {
  content: SiteContent;
  onContentUpdated: (next: SiteContent) => void;
}

type CmsTab =
  | 'general'
  | 'horaires_tarifs'
  | 'parc'
  | 'anniversaires'
  | 'snack'
  | 'galerie'
  | 'demandes';

export function CmsPanel({ content, onContentUpdated }: CmsPanelProps) {
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [draft, setDraft] = useState<SiteContent>(content);
  const [activeTab, setActiveTab] = useState<CmsTab>('horaires_tarifs');
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [bookings, setBookings] = useState<BirthdayBooking[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const loadInbox = async (accessPin: string) => {
    try {
      const [bRes, cRes] = await Promise.all([
        fetch('/api/bookings', { headers: { 'x-kiddiz-pin': accessPin } }),
        fetch('/api/contact', { headers: { 'x-kiddiz-pin': accessPin } }),
      ]);
      if (bRes.ok) setBookings(await bRes.json());
      if (cRes.ok) setContacts(await cRes.json());
    } catch {
      // ignore network error
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/api/cms/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      if (!res.ok) {
        setAuthError('Code d’accès incorrect.');
        return;
      }
      setUnlocked(true);
      await loadInbox(pin);
    } catch {
      setAuthError('Impossible de vérifier le code d’accès.');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveNotice(null);
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-kiddiz-pin': pin,
        },
        body: JSON.stringify(draft),
      });
      if (!res.ok) {
        setSaveNotice('Erreur lors de l’enregistrement.');
        return;
      }
      const data = await res.json();
      onContentUpdated(data.content as SiteContent);
      setSaveNotice('Modifications publiées sur le site.');
    } catch {
      setSaveNotice('Erreur réseau lors de l’enregistrement.');
    } finally {
      setSaving(false);
    }
  };

  const updateBookingStatus = async (id: string, status: BirthdayBooking['status']) => {
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-kiddiz-pin': pin,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    }
  };

  if (!unlocked) {
    return (
      <div className="bg-slate-50 py-16">
        <div className="max-w-md mx-auto px-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900">Espace gestion</h1>
                <p className="text-xs text-slate-500">
                  Mise à jour des horaires, tarifs, carte snack et réservations
                </p>
              </div>
            </div>

            {authError && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="cms-pin" className="text-sm font-semibold text-slate-900">
                  Code d’accès gérant
                </label>
                <input
                  id="cms-pin"
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Entrez votre code"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#F95738]"
                />
                <p className="text-xs text-slate-500">
                  Code initial par défaut : <code className="font-mono">kiddiz2026</code>{' '}
                  (modifiable via la variable serveur <code className="font-mono">CMS_PIN</code>)
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Ouvrir l’éditeur
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: CmsTab; label: string }[] = [
    { id: 'horaires_tarifs', label: 'Horaires & tarifs' },
    { id: 'general', label: 'Infos & contact' },
    { id: 'parc', label: 'Espaces & actus' },
    { id: 'anniversaires', label: 'Anniversaires' },
    { id: 'snack', label: 'Carte snack' },
    { id: 'galerie', label: 'Galerie photos' },
    { id: 'demandes', label: `Demandes (${bookings.length + contacts.length})` },
  ];

  return (
    <div className="bg-slate-50 py-10 min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Gestion du site Kiddiz Parc
            </h1>
            <p className="text-sm text-slate-600">
              Modifiez vos informations puis cliquez sur Enregistrer pour publier immédiatement.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saveNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600">
                <CheckCircle2 className="w-4 h-4" />
                {saveNotice}
              </span>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F95738] text-white text-sm font-semibold hover:bg-[#E14122] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'horaires_tarifs' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">Horaires d’ouverture</h2>
              <div className="space-y-3">
                {draft.openingHours.map((row, idx) => (
                  <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={row.day}
                      onChange={(e) => {
                        const next = [...draft.openingHours];
                        next[idx] = { ...row, day: e.target.value };
                        setDraft({ ...draft, openingHours: next });
                      }}
                      className="col-span-4 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium"
                    />
                    <input
                      type="text"
                      value={row.hours}
                      onChange={(e) => {
                        const next = [...draft.openingHours];
                        next[idx] = { ...row, hours: e.target.value };
                        setDraft({ ...draft, openingHours: next });
                      }}
                      className="col-span-8 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
              <textarea
                rows={2}
                value={draft.settings.hoursNote}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, hoursNote: e.target.value },
                  })
                }
                placeholder="Précision sur les horaires"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </section>

            <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-slate-900">Tarifs d’entrée</h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      pricingTiers: [
                        ...draft.pricingTiers,
                        {
                          id: `tier-${Date.now()}`,
                          label: 'Nouveau tarif',
                          ageRange: 'Âge',
                          priceLabel: '0,00 €',
                          details: '',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Ajouter un tarif
                </button>
              </div>
              <div className="space-y-4">
                {draft.pricingTiers.map((tier, idx) => (
                  <div key={tier.id} className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={tier.label}
                        onChange={(e) => {
                          const next = [...draft.pricingTiers];
                          next[idx] = { ...tier, label: e.target.value };
                          setDraft({ ...draft, pricingTiers: next });
                        }}
                        placeholder="Libellé"
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                      />
                      <input
                        type="text"
                        value={tier.priceLabel}
                        onChange={(e) => {
                          const next = [...draft.pricingTiers];
                          next[idx] = { ...tier, priceLabel: e.target.value };
                          setDraft({ ...draft, pricingTiers: next });
                        }}
                        placeholder="Prix"
                        className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-[#F95738]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            pricingTiers: draft.pricingTiers.filter((t) => t.id !== tier.id),
                          })
                        }
                        aria-label="Supprimer ce tarif"
                        className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={tier.ageRange}
                      onChange={(e) => {
                        const next = [...draft.pricingTiers];
                        next[idx] = { ...tier, ageRange: e.target.value };
                        setDraft({ ...draft, pricingTiers: next });
                      }}
                      placeholder="Tranche d'âge"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      value={tier.details}
                      onChange={(e) => {
                        const next = [...draft.pricingTiers];
                        next[idx] = { ...tier, details: e.target.value };
                        setDraft({ ...draft, pricingTiers: next });
                      }}
                      placeholder="Détails / conditions"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'general' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-900">Adresse complète</label>
              <input
                type="text"
                value={draft.settings.addressLine}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, addressLine: e.target.value },
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-900">Date d’ouverture affichée</label>
              <input
                type="text"
                value={draft.settings.openingDateLabel}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, openingDateLabel: e.target.value },
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-900">Téléphone</label>
              <input
                type="text"
                value={draft.settings.phone}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, phone: e.target.value },
                  })
                }
                placeholder="Ex. 03 27 ..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-900">E-mail de contact</label>
              <input
                type="email"
                value={draft.settings.email}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, email: e.target.value },
                  })
                }
                placeholder="contact@kiddizparc.fr"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-900">Lien Facebook</label>
              <input
                type="url"
                value={draft.settings.facebookUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, facebookUrl: e.target.value },
                  })
                }
                placeholder="https://facebook.com/..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-900">Lien Instagram</label>
              <input
                type="url"
                value={draft.settings.instagramUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, instagramUrl: e.target.value },
                  })
                }
                placeholder="https://instagram.com/..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-900">Lien Google Maps</label>
              <input
                type="url"
                value={draft.settings.googleMapsUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    settings: { ...draft.settings, googleMapsUrl: e.target.value },
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </section>
        )}

        {activeTab === 'parc' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Espaces de jeux confirmés
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      playAreas: [
                        ...draft.playAreas,
                        {
                          id: `zone-${Date.now()}`,
                          name: 'Nouvel espace',
                          ageRange: 'Ex. 1–4 ans',
                          description: '',
                          statusLabel: 'Confirmé',
                          accentColor: 'coral',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Ajouter un espace
                </button>
              </div>
              {draft.playAreas.length === 0 && (
                <p className="text-xs text-slate-500">
                  Aucun espace publié pour le moment. Ajoutez uniquement les zones confirmées.
                </p>
              )}
              {draft.playAreas.map((area, idx) => (
                <div key={area.id} className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={area.name}
                      onChange={(e) => {
                        const next = [...draft.playAreas];
                        next[idx] = { ...area, name: e.target.value };
                        setDraft({ ...draft, playAreas: next });
                      }}
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      value={area.ageRange}
                      onChange={(e) => {
                        const next = [...draft.playAreas];
                        next[idx] = { ...area, ageRange: e.target.value };
                        setDraft({ ...draft, playAreas: next });
                      }}
                      className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          playAreas: draft.playAreas.filter((a) => a.id !== area.id),
                        })
                      }
                      className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={area.description}
                    onChange={(e) => {
                      const next = [...draft.playAreas];
                      next[idx] = { ...area, description: e.target.value };
                      setDraft({ ...draft, playAreas: next });
                    }}
                    placeholder="Description courte"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              ))}
            </section>

            <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Actualités & annonces
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      news: [
                        {
                          id: `news-${Date.now()}`,
                          date: 'Décembre 2026',
                          title: 'Nouvelle annonce',
                          summary: '',
                        },
                        ...draft.news,
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Ajouter une annonce
                </button>
              </div>
              {draft.news.map((item, idx) => (
                <div key={item.id} className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...draft.news];
                        next[idx] = { ...item, title: e.target.value };
                        setDraft({ ...draft, news: next });
                      }}
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      value={item.date}
                      onChange={(e) => {
                        const next = [...draft.news];
                        next[idx] = { ...item, date: e.target.value };
                        setDraft({ ...draft, news: next });
                      }}
                      className="w-32 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          news: draft.news.filter((n) => n.id !== item.id),
                        })
                      }
                      className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={item.summary}
                    onChange={(e) => {
                      const next = [...draft.news];
                      next[idx] = { ...item, summary: e.target.value };
                      setDraft({ ...draft, news: next });
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {activeTab === 'anniversaires' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Formules d’anniversaire
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    birthdayPackages: [
                      ...draft.birthdayPackages,
                      {
                        id: `pkg-${Date.now()}`,
                        name: 'Nouvelle formule',
                        priceLabel: 'Tarif à définir',
                        minChildren: 8,
                        duration: '2h30',
                        includedItems: ['Accès aux jeux', 'Table réservée'],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Ajouter une formule
              </button>
            </div>

            {draft.birthdayPackages.map((pkg, idx) => (
              <div key={pkg.id} className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    value={pkg.name}
                    onChange={(e) => {
                      const next = [...draft.birthdayPackages];
                      next[idx] = { ...pkg, name: e.target.value };
                      setDraft({ ...draft, birthdayPackages: next });
                    }}
                    placeholder="Nom de la formule"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={pkg.priceLabel}
                    onChange={(e) => {
                      const next = [...draft.birthdayPackages];
                      next[idx] = { ...pkg, priceLabel: e.target.value };
                      setDraft({ ...draft, birthdayPackages: next });
                    }}
                    placeholder="Ex. 15 € / enfant"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-[#F95738]"
                  />
                  <input
                    type="text"
                    value={pkg.duration}
                    onChange={(e) => {
                      const next = [...draft.birthdayPackages];
                      next[idx] = { ...pkg, duration: e.target.value };
                      setDraft({ ...draft, birthdayPackages: next });
                    }}
                    placeholder="Durée"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={1}
                      value={pkg.minChildren}
                      onChange={(e) => {
                        const next = [...draft.birthdayPackages];
                        next[idx] = { ...pkg, minChildren: Number(e.target.value) };
                        setDraft({ ...draft, birthdayPackages: next });
                      }}
                      className="w-20 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          birthdayPackages: draft.birthdayPackages.filter((p) => p.id !== pkg.id),
                        })
                      }
                      className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={pkg.includedItems.join(', ')}
                  onChange={(e) => {
                    const next = [...draft.birthdayPackages];
                    next[idx] = {
                      ...pkg,
                      includedItems: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    setDraft({ ...draft, birthdayPackages: next });
                  }}
                  placeholder="Éléments inclus (séparés par des virgules)"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              </div>
            ))}
          </section>
        )}

        {activeTab === 'snack' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Produits & tarifs du snack
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    snackItems: [
                      ...draft.snackItems,
                      {
                        id: `snack-${Date.now()}`,
                        category: draft.snackCategories[0] || 'Boissons chaudes',
                        name: 'Nouveau produit',
                        description: '',
                        priceLabel: '0,00 €',
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Ajouter un produit
              </button>
            </div>
            {draft.snackItems.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl bg-slate-50 border border-slate-200 p-3 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
              >
                <select
                  value={item.category}
                  onChange={(e) => {
                    const next = [...draft.snackItems];
                    next[idx] = { ...item, category: e.target.value };
                    setDraft({ ...draft, snackItems: next });
                  }}
                  className="sm:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  {draft.snackCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => {
                    const next = [...draft.snackItems];
                    next[idx] = { ...item, name: e.target.value };
                    setDraft({ ...draft, snackItems: next });
                  }}
                  className="sm:col-span-3 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
                />
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => {
                    const next = [...draft.snackItems];
                    next[idx] = { ...item, description: e.target.value };
                    setDraft({ ...draft, snackItems: next });
                  }}
                  placeholder="Description"
                  className="sm:col-span-4 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <div className="sm:col-span-2 flex items-center gap-1">
                  <input
                    type="text"
                    value={item.priceLabel}
                    onChange={(e) => {
                      const next = [...draft.snackItems];
                      next[idx] = { ...item, priceLabel: e.target.value };
                      setDraft({ ...draft, snackItems: next });
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-[#F95738]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        snackItems: draft.snackItems.filter((s) => s.id !== item.id),
                      })
                    }
                    className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'galerie' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Photos réelles du parc
                </h2>
                <p className="text-xs text-slate-500">
                  Ajoutez une image depuis votre ordinateur pour remplacer les aperçus d’ambiance.
                </p>
              </div>
              <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold cursor-pointer hover:bg-teal-700">
                <Plus className="w-4 h-4" />
                <span>Importer une photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        setDraft((prev) => ({
                          ...prev,
                          galleryPhotos: [
                            ...prev.galleryPhotos,
                            {
                              id: `photo-${Date.now()}`,
                              url: reader.result as string,
                              caption: file.name.replace(/\.[^.]+$/, ''),
                              category: 'Espaces de jeux',
                              isRealPhoto: true,
                            },
                          ],
                        }));
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
            </div>

            {draft.galleryPhotos.map((photo, idx) => (
              <div
                key={photo.id}
                className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-col sm:flex-row gap-3 items-center"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-20 h-16 object-cover rounded-lg border border-slate-200"
                />
                <input
                  type="text"
                  value={photo.caption}
                  onChange={(e) => {
                    const next = [...draft.galleryPhotos];
                    next[idx] = { ...photo, caption: e.target.value };
                    setDraft({ ...draft, galleryPhotos: next });
                  }}
                  placeholder="Légende"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
                <input
                  type="text"
                  value={photo.category}
                  onChange={(e) => {
                    const next = [...draft.galleryPhotos];
                    next[idx] = { ...photo, category: e.target.value };
                    setDraft({ ...draft, galleryPhotos: next });
                  }}
                  placeholder="Catégorie"
                  className="w-40 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      galleryPhotos: draft.galleryPhotos.filter((p) => p.id !== photo.id),
                    })
                  }
                  className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'demandes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Demandes d’anniversaire ({bookings.length})
              </h2>
              {bookings.length === 0 ? (
                <p className="text-sm text-slate-500">Aucune demande reçue pour le moment.</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-[#F95738]">{b.reference}</span>
                        <span className="text-xs font-semibold text-slate-600">{b.status}</span>
                      </div>
                      <p className="font-semibold text-slate-900">
                        {b.parentName} · {b.childFirstName} ({b.childrenCount} enfants)
                      </p>
                      <p className="text-xs text-slate-600 tabular-nums">
                        {b.preferredDate} · {b.preferredTime} · {b.packageName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {b.parentEmail} · {b.parentPhone}
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, 'confirmee')}
                          className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirmer
                        </button>
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, 'annulee')}
                          className="px-3 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                        >
                          Annuler
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Messages de contact ({contacts.length})
              </h2>
              {contacts.length === 0 ? (
                <p className="text-sm text-slate-500">Aucun message reçu pour le moment.</p>
              ) : (
                <div className="space-y-3">
                  {contacts.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-sm"
                    >
                      <p className="font-semibold text-slate-900">
                        {c.name} · <span className="text-teal-600">{c.subject}</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {c.email} {c.phone ? `· ${c.phone}` : ''}
                      </p>
                      <p className="text-sm text-slate-700 pt-1">{c.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
