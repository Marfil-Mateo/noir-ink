import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      videoRef.current?.querySelectorAll('.hero-animate').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 150);
      });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-ink">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80"
          alt="Tattoo studio"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink" />
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#2a2a2a] to-transparent hidden lg:block" />
      <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#2a2a2a] to-transparent hidden lg:block" />

      {/* Main content */}
      <div ref={videoRef} className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="hero-animate reveal stagger-1 mb-6">
          <span className="section-label">Tattoo Studio — Lille</span>
        </div>

        <h1 className="hero-animate reveal stagger-2 font-bebas leading-none tracking-[0.05em] mb-4">
          <span className="block text-[clamp(5rem,18vw,16rem)] text-cream">NOIR</span>
          <span className="block text-[clamp(5rem,18vw,16rem)] text-gold" style={{ WebkitTextStroke: '1px #c9a84c', color: 'transparent' }}>
            INK
          </span>
        </h1>

        <p className="hero-animate reveal stagger-3 font-display italic text-[clamp(1rem,2.5vw,1.5rem)] text-[#9a9287] max-w-xl mx-auto mb-12 leading-relaxed">
          L'art permanent. La précision absolue. <br className="hidden sm:block" />
          Des créations sur mesure, pour l'éternité.
        </p>

        <div className="hero-animate reveal stagger-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Prendre rendez-vous
          </button>
          <button
            onClick={() => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline"
          >
            Voir la galerie
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#5a5550] hover:text-gold transition-colors duration-300 group"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase font-sans">Découvrir</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>

      {/* Running text marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-10 border-t border-[#1a1a1a] bg-ink/80">
        <div className="flex animate-marquee whitespace-nowrap h-full items-center">
          {Array(8).fill('NOIR INK • LILLE • TATOUAGE SUR MESURE • ART PERMANENT • ').map((text, i) => (
            <span key={i} className="font-bebas text-[#2a2a2a] text-sm tracking-[0.3em] px-4">{text}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
