import { useEffect, useRef } from 'react';
import { MapPin, Clock, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';

const hours = [
  { day: 'Lundi', time: 'Fermé' },
  { day: 'Mardi – Vendredi', time: '10h – 19h' },
  { day: 'Samedi', time: '10h – 17h' },
  { day: 'Dimanche', time: 'Fermé' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-36 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <div className="reveal mb-4">
              <span className="section-label">Nous trouver</span>
            </div>
            <h2 className="reveal stagger-1 font-bebas text-[clamp(3rem,6vw,5rem)] leading-none text-cream tracking-[0.05em] mb-10">
              VENEZ NOUS <br />
              <span className="text-gold">RENDRE VISITE</span>
            </h2>

            <div className="reveal stagger-2 space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#2a2a2a] flex items-center justify-center">
                  <MapPin size={16} className="text-gold" />
                </div>
                <div>
                  <div className="text-cream font-sans text-sm font-medium mb-0.5">Adresse</div>
                  <div className="text-[#5a5550] font-sans text-sm">42 Rue de la Monnaie</div>
                  <div className="text-[#5a5550] font-sans text-sm">59000 Lille, France</div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#2a2a2a] flex items-center justify-center">
                  <Phone size={16} className="text-gold" />
                </div>
                <div>
                  <div className="text-cream font-sans text-sm font-medium mb-0.5">Téléphone</div>
                  <a href="tel:+33320000000" className="text-[#5a5550] font-sans text-sm hover:text-gold transition-colors duration-300">
                    +33 (0)3 20 00 00 00
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#2a2a2a] flex items-center justify-center">
                  <Mail size={16} className="text-gold" />
                </div>
                <div>
                  <div className="text-cream font-sans text-sm font-medium mb-0.5">Email</div>
                  <a href="mailto:contact@noirink.fr" className="text-[#5a5550] font-sans text-sm hover:text-gold transition-colors duration-300">
                    contact@noirink.fr
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#2a2a2a] flex items-center justify-center">
                  <Instagram size={16} className="text-gold" />
                </div>
                <div>
                  <div className="text-cream font-sans text-sm font-medium mb-0.5">Instagram</div>
                  <a
                    href="https://instagram.com/noirink.lille"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5a5550] font-sans text-sm hover:text-gold transition-colors duration-300 flex items-center gap-1 group"
                  >
                    @noirink.lille
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="reveal stagger-3 border border-[#2a2a2a] p-6">
              <div className="flex items-center gap-2 mb-5">
                <Clock size={14} className="text-gold" />
                <span className="text-[11px] tracking-[0.2em] uppercase font-sans text-[#5a5550]">Horaires d'ouverture</span>
              </div>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center">
                    <span className="text-[#9a9287] font-sans text-sm">{h.day}</span>
                    <span className={`font-sans text-sm font-medium ${h.time === 'Fermé' ? 'text-[#3a3a3a]' : 'text-cream'}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Map placeholder */}
          <div className="reveal-right">
            <div className="relative h-full min-h-[400px] lg:min-h-0">
              <div className="absolute inset-0 bg-[#111] border border-[#2a2a2a] flex items-center justify-center overflow-hidden">
                {/* Decorative map grid */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                <div className="relative text-center z-10">
                  <div className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin size={24} className="text-gold" />
                  </div>
                  <div className="font-bebas text-2xl text-cream tracking-[0.1em] mb-1">NOIR INK</div>
                  <div className="text-[#5a5550] font-sans text-sm">42 Rue de la Monnaie, Lille</div>
                  <a
                    href="https://maps.google.com/?q=42+Rue+de+la+Monnaie,+Lille"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 text-gold text-xs tracking-[0.15em] uppercase font-sans hover:text-gold-light transition-colors duration-300"
                  >
                    Ouvrir dans Maps
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
