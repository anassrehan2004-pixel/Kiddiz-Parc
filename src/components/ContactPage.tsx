import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, MapPin, Phone, Mail, ArrowUpRight, Send } from 'lucide-react';
import type { SiteContent } from '../types/kiddiz.ts';
import { RainbowBackdrop } from './Media.tsx';

interface ContactPageProps {
  content: SiteContent;
}

export function ContactPage({ content }: ContactPageProps) {
  const { settings } = content;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Renseignements généraux');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Impossible d’envoyer votre message.');
        return;
      }
      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg('Erreur réseau lors de l’envoi. Merci de réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative bg-white py-12 md:py-16 overflow-x-hidden">
      <RainbowBackdrop intensity="rich" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <header className="space-y-3 max-w-2xl">
          <p className="text-sm font-bold text-[#00B49A]">
            Contact & accès · {settings.city} ({settings.region})
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
            Écrire à <span className="rainbow-text">l’équipe Kiddiz Parc</span>
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Une question sur l’ouverture de décembre 2026, l’organisation d’un anniversaire ou un
            partenariat local dans l’Avesnois ? Utilisez le formulaire ci-dessous.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 rounded-3xl bg-white/95 backdrop-blur-sm border border-purple-200/80 p-6 sm:p-8 shadow-xl shadow-purple-500/10">
            {sent ? (
              <div className="space-y-5 py-6">
                <div className="inline-flex items-center gap-2 text-[#00B49A] font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Message transmis</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Merci pour votre message !
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Votre demande a bien été enregistrée et est consultable par l’équipe Kiddiz Parc.
                  Nous vous répondrons dans les meilleurs délais.
                </p>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSent(false)}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#2B95D6] to-[#8B5CF6] text-white text-sm font-bold shadow-md cursor-pointer"
                >
                  Envoyer un autre message
                </motion.button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Formulaire de contact
                </h2>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 text-red-900 p-4 flex items-center gap-3 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-sm font-semibold text-slate-900">
                      Nom & prénom *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-sm font-semibold text-slate-900">
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.fr"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#2B95D6] focus:ring-4 focus:ring-[#2B95D6]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="text-sm font-semibold text-slate-900">
                      Téléphone (facultatif)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="06 00 00 00 00"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#00C49A] focus:ring-4 focus:ring-[#00C49A]/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="text-sm font-semibold text-slate-900"
                    >
                      Objet
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                    >
                      <option value="Renseignements généraux">Renseignements généraux</option>
                      <option value="Anniversaires & groupes">Anniversaires & groupes</option>
                      <option value="Centres de loisirs & écoles">
                        Centres de loisirs & écoles
                      </option>
                      <option value="Autre demande">Autre demande</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-sm font-semibold text-slate-900">
                    Votre message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Comment pouvons-nous vous aider ?"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/15"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#8B5CF6] text-white font-bold shadow-lg shadow-orange-500/25 hover:brightness-105 transition-all disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Envoi en cours...' : 'Envoyer le message'}</span>
                </motion.button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="rounded-3xl bg-gradient-to-br from-amber-50/90 via-orange-50/70 to-rose-50/70 border border-amber-200/80 p-6 shadow-xl shadow-amber-500/10 space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF5A36] to-[#FFB800] text-white flex items-center justify-center shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Coordonnées & localisation
                  </h2>
                  <p className="text-xs font-semibold text-slate-500">
                    {settings.openingDateLabel}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF5A36] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">{settings.addressLine}</p>
                    <p>
                      {settings.postalCode} {settings.city} · {settings.region}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#00B49A] shrink-0" />
                  <span>
                    {settings.phone ? (
                      <a href={`tel:${settings.phone}`} className="underline text-slate-900">
                        {settings.phone}
                      </a>
                    ) : (
                      'Numéro de téléphone à communiquer avant l’ouverture'
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#2B95D6] shrink-0" />
                  <span>
                    {settings.email ? (
                      <a href={`mailto:${settings.email}`} className="underline text-slate-900">
                        {settings.email}
                      </a>
                    ) : (
                      'Adresse e-mail à communiquer avant l’ouverture'
                    )}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-900 hover:border-[#2B95D6] hover:text-[#2B95D6] transition-colors shadow-xs"
                >
                  <span>Itinéraire Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                {settings.facebookUrl && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-900 hover:border-[#2B95D6]"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-900 hover:border-[#F43F5E]"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>

            <div className="p-1.5 rounded-3xl rainbow-gradient shadow-xl shadow-sky-500/15">
              <div className="rounded-[1.35rem] overflow-hidden bg-white h-64">
                <iframe
                  title="Localisation Kiddiz Parc à Fourmies"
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
    </div>
  );
}
