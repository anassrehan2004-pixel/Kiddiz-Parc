import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, AlertCircle, Users, CreditCard } from 'lucide-react';
import type { BirthdayBooking, SiteContent } from '../types/kiddiz.ts';
import { PHOTO_PATHS, PhotoImage, RainbowBackdrop } from './Media.tsx';

interface BirthdayPageProps {
  content: SiteContent;
}

interface SlotAvailability {
  slot: string;
  bookedCount: number;
  remaining: number;
}

export function BirthdayPage({ content }: BirthdayPageProps) {
  const { settings, birthdayPackages } = content;

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    birthdayPackages[0]?.id || 'pre-reservation'
  );
  const [preferredDate, setPreferredDate] = useState<string>('2026-12-12');
  const [preferredTime, setPreferredTime] = useState<string>(settings.bookingSlots[0] || '');
  const [childrenCount, setChildrenCount] = useState<number>(8);
  const [childFirstName, setChildFirstName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [availability, setAvailability] = useState<SlotAvailability[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BirthdayBooking | null>(null);

  useEffect(() => {
    if (birthdayPackages.length > 0 && selectedPackageId === 'pre-reservation') {
      setSelectedPackageId(birthdayPackages[0].id);
    }
  }, [birthdayPackages, selectedPackageId]);

  useEffect(() => {
    if (!preferredDate) return;
    let active = true;
    setLoadingSlots(true);
    fetch(`/api/availability?date=${encodeURIComponent(preferredDate)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const slots = Array.isArray(data.slots) ? (data.slots as SlotAvailability[]) : [];
        setAvailability(slots);
        if (slots.length > 0 && !slots.some((s) => s.slot === preferredTime && s.remaining > 0)) {
          const firstOpen = slots.find((s) => s.remaining > 0);
          if (firstOpen) setPreferredTime(firstOpen.slot);
        }
      })
      .catch(() => {
        if (!active) return;
        setAvailability(
          settings.bookingSlots.map((slot) => ({
            slot,
            bookedCount: 0,
            remaining: settings.maxBookingsPerSlot,
          }))
        );
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [preferredDate, settings.bookingSlots, settings.maxBookingsPerSlot]);

  const activePackage = birthdayPackages.find((p) => p.id === selectedPackageId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId: activePackage ? activePackage.id : 'pre-reservation',
          packageName: activePackage
            ? activePackage.name
            : 'Demande de pré-réservation anniversaire',
          preferredDate,
          preferredTime,
          childrenCount,
          childFirstName,
          childAge,
          parentName,
          parentEmail,
          parentPhone,
          notes,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Impossible d’enregistrer la demande pour le moment.');
        return;
      }
      setConfirmedBooking(data.booking as BirthdayBooking);
    } catch {
      setErrorMsg('Erreur de connexion au serveur. Merci de réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative bg-white py-12 md:py-16 overflow-x-hidden">
      <RainbowBackdrop intensity="rich" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-sm font-bold text-[#F43F5E]">
              Anniversaires · {settings.city}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
              Organiser un <span className="rainbow-text">anniversaire joyeux</span> à Kiddiz Parc
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Sélectionnez votre date et votre créneau horaire à partir de décembre 2026, indiquez
              vos coordonnées et transmettez votre demande en quelques clics.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="lg:col-span-6"
          >
            <div className="p-1.5 rounded-[2rem] rainbow-gradient shadow-2xl shadow-rose-500/20">
              <div className="overflow-hidden rounded-[1.7rem] aspect-[16/10] bg-white">
                <PhotoImage
                  src={PHOTO_PATHS.birthdayFiesta}
                  alt="Salle d'anniversaire colorée avec gâteau et arche de ballons à Kiddiz Parc"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-amber-50 via-orange-50/70 to-rose-50/70 border border-amber-200/80 p-5 sm:p-6 flex items-start gap-4">
          <CreditCard className="w-5 h-5 text-[#FF5A36] shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm text-slate-700">
            <p className="font-bold text-slate-900">
              État du module de réservation et de paiement en ligne
            </p>
            <p className="leading-relaxed">{settings.bookingNotice}</p>
            <p className="text-xs text-slate-500 pt-1">
              Paiement en ligne :{' '}
              {settings.paymentProviderConfigured
                ? 'Actif'
                : settings.paymentProviderLabel}{' '}
              · E-mails automatiques :{' '}
              {settings.emailConfirmationConfigured
                ? 'Configurés'
                : 'À configurer (validation manuelle par l’équipe)'}
            </p>
          </div>
        </div>

        <section className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            01. Formule d’anniversaire
          </h2>

          {birthdayPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {birthdayPackages.map((pkg) => {
                const isSelected = selectedPackageId === pkg.id;
                return (
                  <motion.button
                    key={pkg.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    onClick={() => {
                      setSelectedPackageId(pkg.id);
                      if (childrenCount < pkg.minChildren) {
                        setChildrenCount(pkg.minChildren);
                      }
                    }}
                    className={`text-left rounded-3xl p-6 border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                      isSelected
                        ? 'bg-gradient-to-br from-rose-50 to-orange-50 border-[#FF5A36] ring-4 ring-[#FF5A36]/20 shadow-lg'
                        : 'bg-white border-slate-200 hover:border-slate-400 shadow-sm'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-slate-900">
                          {pkg.name}
                        </h3>
                        <span className="font-display text-lg font-extrabold text-[#FF5A36] tabular-nums">
                          {pkg.priceLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#00B49A] font-bold">
                        {pkg.duration} · Min. {pkg.minChildren} enfants
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-600 pt-2">
                        {pkg.includedItems.map((item, idx) => (
                          <li key={idx}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      {isSelected ? 'Formule sélectionnée' : 'Choisir cette formule'}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-sm text-slate-600 leading-relaxed">
              Aucune formule tarifaire chiffrée n’a encore été publiée par Kiddiz Parc. Votre
              demande ci-dessous sera enregistrée comme{' '}
              <strong className="font-semibold text-slate-900">
                demande de pré-réservation anniversaire
              </strong>{' '}
              et recontactée dès validation des formules officielles.
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-white border border-purple-200/80 p-6 sm:p-10 shadow-xl shadow-purple-500/10">
          {confirmedBooking ? (
            <div className="space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#00B49A] font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Demande enregistrée</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-slate-900">
                Merci {confirmedBooking.parentName} !
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Votre demande de réservation pour l’anniversaire de{' '}
                <strong className="text-slate-900">{confirmedBooking.childFirstName}</strong> a bien
                été enregistrée sous la référence{' '}
                <strong className="font-mono text-[#FF5A36]">{confirmedBooking.reference}</strong>.
              </p>

              <dl className="rounded-2xl bg-gradient-to-br from-emerald-50/70 to-sky-50/70 border border-teal-200/80 p-5 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Formule</dt>
                  <dd className="font-semibold text-slate-900">{confirmedBooking.packageName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Date souhaitée</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {confirmedBooking.preferredDate}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Créneau</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {confirmedBooking.preferredTime}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Enfants prévus</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    {confirmedBooking.childrenCount}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Paiement</dt>
                  <dd className="font-semibold text-[#00B49A]">
                    Aucun paiement encaissé en ligne (validation par l’équipe)
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  setNotes('');
                }}
                className="px-5 py-3 rounded-2xl bg-[#131B3A] text-white text-sm font-bold hover:bg-[#1E2B58] transition-colors cursor-pointer"
              >
                Faire une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  02. Date, créneau et coordonnées
                </h2>
                <p className="text-sm text-slate-500">
                  Les créneaux affichent le nombre de disponibilités en temps réel.
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 text-red-900 p-4 flex items-center gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-4 space-y-2">
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-2 text-sm font-bold text-slate-900"
                  >
                    <Calendar className="w-4 h-4 text-[#FF5A36]" />
                    <span>Date souhaitée</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min="2026-12-01"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <div className="md:col-span-5 space-y-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Clock className="w-4 h-4 text-[#00B49A]" />
                    <span>Créneau horaire</span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(availability.length > 0
                      ? availability
                      : settings.bookingSlots.map((slot) => ({
                          slot,
                          bookedCount: 0,
                          remaining: settings.maxBookingsPerSlot,
                        }))
                    ).map((item) => {
                      const isFull = item.remaining <= 0;
                      const isSelected = preferredTime === item.slot;
                      return (
                        <button
                          key={item.slot}
                          type="button"
                          disabled={isFull || loadingSlots}
                          onClick={() => setPreferredTime(item.slot)}
                          className={`rounded-xl px-3 py-2.5 border text-left transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#2B95D6] to-[#8B5CF6] text-white border-transparent shadow-md'
                              : 'bg-white text-slate-900 border-slate-300 hover:border-[#8B5CF6]'
                          }`}
                        >
                          <div className="text-xs font-bold tabular-nums">{item.slot}</div>
                          <div
                            className={`text-[11px] mt-0.5 tabular-nums ${
                              isSelected ? 'text-white/85' : 'text-slate-500'
                            }`}
                          >
                            {isFull ? 'Complet' : `${item.remaining} place(s)`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="md:col-span-3 space-y-2">
                  <label
                    htmlFor="booking-children"
                    className="flex items-center gap-2 text-sm font-bold text-slate-900"
                  >
                    <Users className="w-4 h-4 text-[#8B5CF6]" />
                    <span>Nombre d’enfants</span>
                  </label>
                  <input
                    id="booking-children"
                    type="number"
                    min={activePackage ? activePackage.minChildren : 1}
                    max={60}
                    required
                    value={childrenCount}
                    onChange={(e) => setChildrenCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 tabular-nums focus:outline-none focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4 border-t border-slate-200">
                <div className="space-y-1.5">
                  <label htmlFor="child-name" className="text-sm font-semibold text-slate-900">
                    Prénom de l’enfant fêté *
                  </label>
                  <input
                    id="child-name"
                    type="text"
                    required
                    placeholder="Ex. Léa"
                    value={childFirstName}
                    onChange={(e) => setChildFirstName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="child-age" className="text-sm font-semibold text-slate-900">
                    Âge fêté
                  </label>
                  <input
                    id="child-age"
                    type="text"
                    placeholder="Ex. 6 ans"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="parent-name" className="text-sm font-semibold text-slate-900">
                    Nom & prénom du parent *
                  </label>
                  <input
                    id="parent-name"
                    type="text"
                    required
                    placeholder="Ex. Camille Martin"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="parent-email" className="text-sm font-semibold text-slate-900">
                    Adresse e-mail *
                  </label>
                  <input
                    id="parent-email"
                    type="email"
                    required
                    placeholder="parent@exemple.fr"
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="parent-phone" className="text-sm font-semibold text-slate-900">
                    Téléphone *
                  </label>
                  <input
                    id="parent-phone"
                    type="tel"
                    required
                    placeholder="06 00 00 00 00"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
                  <label htmlFor="booking-notes" className="text-sm font-semibold text-slate-900">
                    Précisions ou allergies
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    placeholder="Informations utiles pour l'équipe"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500 max-w-md">
                  {settings.paymentProviderConfigured
                    ? 'Le règlement sera proposé à l’étape suivante.'
                    : 'Aucun paiement en ligne requis aujourd’hui : votre demande est transmise à l’équipe Kiddiz Parc pour confirmation.'}
                </p>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#8B5CF6] text-white font-bold shadow-lg shadow-rose-500/25 hover:brightness-105 transition-all disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {submitting ? 'Envoi en cours...' : 'Envoyer la demande de réservation'}
                </motion.button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
