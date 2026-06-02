import { useEffect, useRef } from 'react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

const posts = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/4123897/pexels-photo-4123897.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    likes: 284,
    comments: 18,
    caption: 'Réalisme noir & gris — session de 6h #noirink #tattoolille',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    likes: 412,
    comments: 31,
    caption: 'Minimaliste géométrique. Simple. Éternel. #tattoo #lille',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/3052651/pexels-photo-3052651.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    likes: 196,
    comments: 12,
    caption: 'Old school modern twist 🔥 #noirink #oldschooltattoo',
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/955938/pexels-photo-955938.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    likes: 523,
    comments: 44,
    caption: 'Portrait réaliste en 8h — résultat bluffant #realismetattoo',
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/2183130/pexels-photo-2183130.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    likes: 339,
    comments: 22,
    caption: 'Géométrique fineline — douceur et précision #geometrictattoo',
  },
  {
    id: 6,
    image: 'https://images.pexels.com/photos/1070945/pexels-photo-1070945.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    likes: 267,
    comments: 15,
    caption: 'Style japonais contemporain #japanesetattoo #noirink',
  },
];

export default function InstagramSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section id="instagram" ref={sectionRef} className="py-24 md:py-36 bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <div className="reveal mb-4">
              <span className="section-label">Suivez-nous</span>
            </div>
            <h2 className="reveal stagger-1 font-bebas text-[clamp(3rem,7vw,6rem)] leading-none text-cream tracking-[0.05em]">
              INSTAGRAM
            </h2>
          </div>
          <a
            href="https://instagram.com/noirink.lille"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal stagger-2 flex items-center gap-3 group"
          >
            <div className="w-12 h-12 border border-[#2a2a2a] group-hover:border-gold transition-colors duration-300 flex items-center justify-center">
              <Instagram size={20} className="text-[#5a5550] group-hover:text-gold transition-colors duration-300" />
            </div>
            <div>
              <div className="text-cream font-sans text-sm font-medium group-hover:text-gold transition-colors duration-300">@noirink.lille</div>
              <div className="text-[#5a5550] text-xs font-sans">12.4k abonnés</div>
            </div>
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {posts.map((post, i) => (
            <a
              key={post.id}
              href="https://instagram.com/noirink.lille"
              target="_blank"
              rel="noopener noreferrer"
              className={`reveal stagger-${Math.min(i + 1, 6)} group relative overflow-hidden aspect-square`}
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/75 transition-all duration-300 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-cream font-sans text-sm">
                    <Heart size={16} fill="currentColor" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2 text-cream font-sans text-sm">
                    <MessageCircle size={16} />
                    <span>{post.comments}</span>
                  </div>
                </div>
                <p className="text-[#9a9287] text-xs font-sans text-center px-4 max-w-[200px] leading-relaxed line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal stagger-3 text-center mt-10">
          <a
            href="https://instagram.com/noirink.lille"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <Instagram size={16} />
            Voir tout le portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
