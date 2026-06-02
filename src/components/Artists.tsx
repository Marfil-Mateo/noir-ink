import { useEffect, useRef, useState } from 'react';
import { Instagram } from 'lucide-react';

const artists = [
  {
    name: 'Léa Moreau',
    role: 'Fondatrice & Artiste',
    specialty: 'Noir & Gris • Réalisme',
    years: '10 ans d\'expérience',
    bio: 'Spécialisée dans le réalisme monochrome, Léa transforme chaque idée en portrait vivant avec une précision remarquable.',
    image: 'https://images.pexels.com/photos/3094218/pexels-photo-3094218.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    instagram: 'lea.noirink',
  },
  {
    name: 'Théo Vasseur',
    role: 'Artiste Senior',
    specialty: 'Géométrique • Minimaliste',
    years: '8 ans d\'expérience',
    bio: 'Maître des lignes fines et des compositions géométriques, Théo crée des oeuvres d\'une élégance intemporelle.',
    image: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    instagram: 'theo.noirink',
  },
  {
    name: 'Camille Durand',
    role: 'Artiste',
    specialty: 'Japonais • Neo-Trad',
    years: '6 ans d\'expérience',
    bio: 'Influencée par l\'estampe japonaise, Camille fusionne tradition et modernité dans des compositions audacieuses.',
    image: 'https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    instagram: 'camille.noirink',
  },
  {
    name: 'Marc Fontaine',
    role: 'Artiste',
    specialty: 'Old School • Flash',
    years: '5 ans d\'expérience',
    bio: 'Passionné par l\'esthétique old school américaine, Marc réinterprète les classiques avec une touche française raffinée.',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    instagram: 'marc.noirink',
  },
];

export default function Artists() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeArtist, setActiveArtist] = useState(0);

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
    <section id="artists" ref={sectionRef} className="py-24 md:py-36 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal mb-4">
            <span className="section-label">Notre équipe</span>
          </div>
          <h2 className="reveal stagger-1 font-bebas text-[clamp(3rem,7vw,6rem)] leading-none text-cream tracking-[0.05em]">
            LES <span className="text-gold">ARTISTES</span>
          </h2>
        </div>

        {/* Artist tabs */}
        <div className="reveal stagger-2 flex flex-wrap justify-center gap-1 mb-12 border border-[#2a2a2a] p-1 max-w-2xl mx-auto">
          {artists.map((artist, i) => (
            <button
              key={artist.name}
              onClick={() => setActiveArtist(i)}
              className={`flex-1 min-w-[120px] px-4 py-3 text-xs tracking-[0.15em] uppercase font-sans font-semibold transition-all duration-300 ${
                activeArtist === i
                  ? 'bg-gold text-ink'
                  : 'text-[#5a5550] hover:text-cream'
              }`}
            >
              {artist.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Active artist display */}
        <div className="reveal stagger-3 grid md:grid-cols-2 gap-0 max-w-5xl mx-auto border border-[#2a2a2a]">
          <div className="relative overflow-hidden h-72 md:h-auto md:min-h-[500px]">
            {artists.map((artist, i) => (
              <img
                key={artist.name}
                src={artist.image}
                alt={artist.name}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ${
                  activeArtist === i ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-ink/60" />
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center bg-[#0d0d0d]">
            {artists.map((artist, i) => (
              <div
                key={artist.name}
                className={`transition-all duration-500 ${activeArtist === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute pointer-events-none'}`}
                style={{ display: activeArtist === i ? 'block' : 'none' }}
              >
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold font-sans mb-2">{artist.role}</div>
                <h3 className="font-bebas text-5xl text-cream leading-none mb-2 tracking-[0.05em]">{artist.name}</h3>
                <div className="text-xs tracking-[0.15em] text-[#5a5550] uppercase font-sans mb-6">{artist.specialty}</div>
                <p className="text-[#9a9287] font-sans leading-relaxed text-sm mb-8">{artist.bio}</p>
                <div className="flex items-center gap-6 pt-6 border-t border-[#2a2a2a]">
                  <div>
                    <div className="font-bebas text-2xl text-cream">{artist.years}</div>
                  </div>
                  <a
                    href={`https://instagram.com/${artist.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto flex items-center gap-2 text-[#5a5550] hover:text-gold transition-colors duration-300 text-xs tracking-[0.15em] uppercase font-sans"
                  >
                    <Instagram size={16} />
                    @{artist.instagram}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Artist cards grid (all) */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {artists.map((artist, i) => (
            <button
              key={artist.name}
              onClick={() => setActiveArtist(i)}
              className={`reveal stagger-${i + 1} group relative overflow-hidden h-48 transition-all duration-300 ${
                activeArtist === i ? 'ring-1 ring-gold' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={artist.image}
                alt={artist.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
              <div className="absolute bottom-0 left-0 p-3">
                <div className="font-bebas text-cream text-lg leading-none">{artist.name}</div>
                <div className="text-[9px] tracking-[0.15em] text-[#5a5550] uppercase font-sans">{artist.specialty.split(' • ')[0]}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
