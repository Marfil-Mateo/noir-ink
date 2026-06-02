import { useEffect, useRef } from 'react';

const stats = [
  { value: '8+', label: 'Années d\'expérience' },
  { value: '2000+', label: 'Tatouages réalisés' },
  { value: '4', label: 'Artistes experts' },
  { value: '100%', label: 'Sur mesure' },
];

export default function About() {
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-36 bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — image */}
          <div className="reveal-left relative">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4123897/pexels-photo-4123897.jpeg?auto=compress&cs=tinysrgb&w=900&q=80"
                alt="Tattoo artist at work"
                className="w-full h-[500px] md:h-[640px] object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 pointer-events-none" />
              {/* Year badge */}
              <div className="absolute top-6 left-6 bg-ink/90 backdrop-blur-sm border border-[#2a2a2a] px-4 py-3">
                <div className="font-bebas text-4xl text-gold leading-none">2016</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#5a5550] font-sans">Fondé à Lille</div>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div className="reveal-right">
            <div className="reveal stagger-1 mb-4">
              <span className="section-label">Notre histoire</span>
            </div>

            <h2 className="reveal stagger-2 font-bebas text-[clamp(3rem,6vw,5rem)] leading-none text-cream mb-8 tracking-[0.05em]">
              L'ENCRE <br />
              <span className="text-gold">COMME</span> <br />
              LANGAGE
            </h2>

            <div className="space-y-5 mb-10">
              <p className="reveal stagger-3 font-sans text-[#9a9287] leading-relaxed text-sm md:text-base">
                Fondé en 2016 au coeur de Lille, Noir Ink est né d'une passion commune pour l'art du tatouage
                et le design contemporain. Notre studio réunit des artistes aux styles complémentaires,
                unis par une exigence absolue de qualité.
              </p>
              <p className="reveal stagger-4 font-sans text-[#9a9287] leading-relaxed text-sm md:text-base">
                Chaque tatouage est une oeuvre unique — de la première esquisse à l'encre définitive,
                nous travaillons en collaboration étroite avec vous pour donner vie à votre vision
                avec une précision chirurgicale.
              </p>
            </div>

            {/* Stats */}
            <div className="reveal stagger-5 grid grid-cols-2 gap-6 pt-8 border-t border-[#2a2a2a]">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-bebas text-3xl md:text-4xl text-gold leading-none mb-1">{stat.value}</div>
                  <div className="text-[11px] tracking-[0.15em] uppercase text-[#5a5550] font-sans">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative text */}
      <div className="absolute -bottom-8 right-0 font-bebas text-[10rem] md:text-[16rem] text-[#0f0f0f] leading-none pointer-events-none select-none overflow-hidden opacity-30 z-0">
        STUDIO
      </div>
    </section>
  );
}
