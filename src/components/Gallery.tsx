import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const categories = ['Tous', 'Réalisme', 'Géométrique', 'Japonais', 'Old School', 'Minimaliste'];

const works = [
  { id: 1, category: 'Réalisme', size: 'large', image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=800&q=80', artist: 'Léa Moreau' },
  { id: 2, category: 'Géométrique', size: 'small', image: 'https://images.pexels.com/photos/5632400/pexels-photo-5632400.jpeg?auto=compress&cs=tinysrgb&w=600&q=80', artist: 'Théo Vasseur' },
  { id: 3, category: 'Japonais', size: 'small', image: 'https://images.pexels.com/photos/5632401/pexels-photo-5632401.jpeg?auto=compress&cs=tinysrgb&w=600&q=80', artist: 'Camille Durand' },
  { id: 4, category: 'Old School', size: 'medium', image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800&q=80', artist: 'Marc Fontaine' },
  { id: 5, category: 'Minimaliste', size: 'small', image: 'https://images.pexels.com/photos/5632403/pexels-photo-5632403.jpeg?auto=compress&cs=tinysrgb&w=600&q=80', artist: 'Léa Moreau' },
  { id: 6, category: 'Réalisme', size: 'medium', image: 'https://images.pexels.com/photos/5632404/pexels-photo-5632404.jpeg?auto=compress&cs=tinysrgb&w=800&q=80', artist: 'Léa Moreau' },
  { id: 7, category: 'Géométrique', size: 'large', image: 'https://images.pexels.com/photos/5632405/pexels-photo-5632405.jpeg?auto=compress&cs=tinysrgb&w=800&q=80', artist: 'Théo Vasseur' },
  { id: 8, category: 'Old School', size: 'small', image: 'https://images.pexels.com/photos/5632406/pexels-photo-5632406.jpeg?auto=compress&cs=tinysrgb&w=600&q=80', artist: 'Marc Fontaine' },
  { id: 9, category: 'Japonais', size: 'small', image: 'https://images.pexels.com/photos/5632407/pexels-photo-5632407.jpeg?auto=compress&cs=tinysrgb&w=600&q=80', artist: 'Camille Durand' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [lightbox, setLightbox] = useState<(typeof works)[0] | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = activeCategory === 'Tous' ? works : works.filter((w) => w.category === activeCategory);

  return (
    <section id="gallery" ref={sectionRef} className="py-24 md:py-36 bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="reveal mb-4">
              <span className="section-label">Portfolio</span>
            </div>
            <h2 className="reveal stagger-1 font-bebas text-[clamp(3rem,7vw,6rem)] leading-none text-cream tracking-[0.05em]">
              NOS <span className="text-gold">CRÉATIONS</span>
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="reveal stagger-2 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs tracking-[0.15em] uppercase font-sans font-medium transition-all duration-300 border ${
                  activeCategory === cat
                    ? 'border-gold bg-gold text-ink'
                    : 'border-[#2a2a2a] text-[#5a5550] hover:border-[#5a5550] hover:text-cream'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {filtered.map((work, i) => (
            <div
              key={work.id}
              className={`break-inside-avoid group relative overflow-hidden cursor-pointer transition-all duration-500 ${
                work.size === 'large' ? 'aspect-[3/4]' : work.size === 'medium' ? 'aspect-square' : 'aspect-[4/5]'
              }`}
              onClick={() => setLightbox(work)}
              style={{
                animation: `slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards`,
                animationDelay: `${(i % 6) * 0.1}s`,
              }}
            >
              <img
                src={work.image}
                alt={`${work.category} by ${work.artist}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/60 transition-all duration-300 flex flex-col items-center justify-center">
                <ZoomIn size={28} className="text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0" />
                <div className="mt-2 text-cream text-xs tracking-[0.15em] uppercase font-sans opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                  {work.artist}
                </div>
              </div>
              <div className="absolute top-3 left-3 px-2 py-1 bg-ink/80 backdrop-blur-sm text-[9px] tracking-[0.15em] uppercase text-gold font-sans">
                {work.category}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-[#5a5550] hover:text-gold transition-colors duration-300"
          >
            <X size={28} />
          </button>
          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.image}
              alt={lightbox.category}
              className="w-full max-h-[75vh] object-contain"
            />
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#2a2a2a]">
              <div>
                <div className="font-bebas text-xl text-cream tracking-[0.1em]">{lightbox.category}</div>
                <div className="text-xs text-[#5a5550] tracking-[0.15em] uppercase font-sans">{lightbox.artist}</div>
              </div>
              <button
                onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline text-xs px-5 py-2.5"
              >
                Style similaire
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
