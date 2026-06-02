import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, ChevronDown, CheckCircle } from 'lucide-react';

const styles = ['Réalisme', 'Géométrique', 'Japonais', 'Old School', 'Minimaliste', 'Noir & Gris', 'Aquarelle', 'Autre'];
const sizes = ['Petit (< 5cm)', 'Moyen (5–15cm)', 'Grand (15–25cm)', 'Très grand (> 25cm)', 'Plein dos / Sleeve'];
const artists = ['Léa Moreau', 'Théo Vasseur', 'Camille Durand', 'Marc Fontaine', 'Pas de préférence'];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  artist: string;
  style: string;
  size: string;
  placement: string;
  message: string;
  preferredDate: string;
}

const initialForm: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  artist: '',
  style: '',
  size: '',
  placement: '',
  message: '',
  preferredDate: '',
};

export default function Booking() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.firstName) newErrors.firstName = 'Requis';
    if (!form.lastName) newErrors.lastName = 'Requis';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Email invalide';
    if (!form.style) newErrors.style = 'Requis';
    if (!form.size) newErrors.size = 'Requis';
    if (!form.message) newErrors.message = 'Requis';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-[11px] tracking-[0.2em] uppercase font-sans text-[#5a5550] mb-2">{label}</label>
      {children}
      {error && <p className="mt-1 text-[11px] text-[#c0392b]">{error}</p>}
    </div>
  );

  const inputClass = (error?: string) =>
    `w-full bg-[#0d0d0d] border ${error ? 'border-[#c0392b]' : 'border-[#2a2a2a]'} text-cream font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300 placeholder-[#3a3a3a]`;

  const selectClass = (error?: string) =>
    `w-full bg-[#0d0d0d] border ${error ? 'border-[#c0392b]' : 'border-[#2a2a2a]'} text-cream font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300 appearance-none cursor-pointer`;

  if (submitted) {
    return (
      <section id="booking" className="py-24 md:py-36 bg-[#0d0d0d]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 border border-gold/30 rounded-full mb-8">
            <CheckCircle size={36} className="text-gold" />
          </div>
          <h2 className="font-bebas text-5xl text-cream tracking-[0.05em] mb-4">DEMANDE ENVOYÉE</h2>
          <p className="text-[#9a9287] font-sans leading-relaxed mb-8">
            Merci pour votre demande de rendez-vous. Notre équipe vous contactera dans les 48h pour confirmer votre consultation.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm); }}
            className="btn-outline"
          >
            Nouvelle demande
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" ref={sectionRef} className="py-24 md:py-36 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Left info */}
          <div className="lg:col-span-2">
            <div className="reveal mb-4">
              <span className="section-label">Rendez-vous</span>
            </div>
            <h2 className="reveal stagger-1 font-bebas text-[clamp(3rem,6vw,5rem)] leading-none text-cream tracking-[0.05em] mb-8">
              RÉSERVEZ <br />
              <span className="text-gold">VOTRE</span> <br />
              SESSION
            </h2>
            <p className="reveal stagger-2 text-[#9a9287] font-sans text-sm leading-relaxed mb-10">
              Remplissez ce formulaire pour soumettre votre demande. Nous vous répondrons sous 48h pour planifier
              votre consultation gratuite et discuter de votre projet.
            </p>

            <div className="reveal stagger-3 space-y-6">
              {[
                { icon: Calendar, label: 'Consultation gratuite', desc: '30 min pour discuter votre projet' },
                { icon: Clock, label: 'Délai de réponse', desc: 'Sous 48 heures ouvrées' },
                { icon: User, label: 'Artiste dédié', desc: 'Suivi personnalisé de A à Z' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 border border-[#2a2a2a] flex items-center justify-center">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-cream font-sans text-sm font-medium">{label}</div>
                    <div className="text-[#5a5550] font-sans text-xs mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="reveal stagger-2 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Prénom" error={errors.firstName}>
                  <input
                    type="text"
                    placeholder="Marie"
                    className={inputClass(errors.firstName)}
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  />
                </Field>
                <Field label="Nom" error={errors.lastName}>
                  <input
                    type="text"
                    placeholder="Dupont"
                    className={inputClass(errors.lastName)}
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Email" error={errors.email}>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3a3a3a]" />
                    <input
                      type="email"
                      placeholder="marie@email.com"
                      className={`${inputClass(errors.email)} pl-9`}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </Field>
                <Field label="Téléphone (optionnel)">
                  <div className="relative">
                    <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3a3a3a]" />
                    <input
                      type="tel"
                      placeholder="+33 6 00 00 00 00"
                      className={`${inputClass()} pl-9`}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Style souhaité" error={errors.style}>
                  <div className="relative">
                    <select
                      className={selectClass(errors.style)}
                      value={form.style}
                      onChange={(e) => setForm({ ...form, style: e.target.value })}
                    >
                      <option value="">Choisir un style...</option>
                      {styles.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a5550] pointer-events-none" />
                  </div>
                </Field>
                <Field label="Artiste préféré">
                  <div className="relative">
                    <select
                      className={selectClass()}
                      value={form.artist}
                      onChange={(e) => setForm({ ...form, artist: e.target.value })}
                    >
                      <option value="">Choisir...</option>
                      {artists.map((a) => <option key={a} value={a}>{a}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a5550] pointer-events-none" />
                  </div>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Taille estimée" error={errors.size}>
                  <div className="relative">
                    <select
                      className={selectClass(errors.size)}
                      value={form.size}
                      onChange={(e) => setForm({ ...form, size: e.target.value })}
                    >
                      <option value="">Choisir...</option>
                      {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a5550] pointer-events-none" />
                  </div>
                </Field>
                <Field label="Emplacement souhaité">
                  <input
                    type="text"
                    placeholder="ex: avant-bras gauche"
                    className={inputClass()}
                    value={form.placement}
                    onChange={(e) => setForm({ ...form, placement: e.target.value })}
                  />
                </Field>
              </div>

              <Field label="Date souhaitée (optionnel)">
                <input
                  type="date"
                  className={inputClass()}
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  style={{ colorScheme: 'dark' }}
                />
              </Field>

              <Field label="Description de votre projet" error={errors.message}>
                <textarea
                  rows={5}
                  placeholder="Décrivez votre idée de tatouage, inspirations, couleurs, références..."
                  className={`${inputClass(errors.message)} resize-none`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gold text-ink font-sans font-semibold text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  'Envoyer ma demande'
                )}
              </button>

              <p className="text-[10px] text-[#3a3a3a] font-sans text-center tracking-[0.1em]">
                En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
