import { Instagram, ArrowUp } from 'lucide-react';

const navLinks = [
  { label: 'Studio', href: '#about' },
  { label: 'Artistes', href: '#artists' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Réserver', href: '#booking' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const handleNav = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-ink border-t border-[#1a1a1a]">
      {/* CTA band */}
      <div className="border-b border-[#1a1a1a] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="font-bebas text-[clamp(2rem,5vw,4rem)] leading-none text-cream tracking-[0.05em]">
              PRÊT À PASSER À L'ENCRE ?
            </div>
            <p className="text-[#5a5550] font-sans text-sm mt-2">Votre projet mérite le meilleur. Rencontrons-nous.</p>
          </div>
          <button
            onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary flex-shrink-0"
          >
            Prendre rendez-vous
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="font-bebas text-3xl tracking-[0.15em] text-cream mb-4">
              NOIR <span className="text-gold">INK</span>
            </div>
            <p className="text-[#5a5550] font-sans text-sm leading-relaxed max-w-xs">
              Studio de tatouage haut de gamme au coeur de Lille. L'art permanent, sur mesure.
            </p>
            <a
              href="https://instagram.com/noirink.lille"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 text-[#5a5550] hover:text-gold transition-colors duration-300 text-sm font-sans"
            >
              <Instagram size={16} />
              @noirink.lille
            </a>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase font-sans text-[#3a3a3a] mb-6">Navigation</div>
            <nav className="space-y-3">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  className="block text-[#5a5550] font-sans text-sm hover:text-gold transition-colors duration-300"
                >
                  {l.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase font-sans text-[#3a3a3a] mb-6">Studio</div>
            <div className="space-y-3 text-[#5a5550] font-sans text-sm">
              <div>42 Rue de la Monnaie<br />59000 Lille, France</div>
              <a href="tel:+33320000000" className="block hover:text-gold transition-colors duration-300">+33 (0)3 20 00 00 00</a>
              <a href="mailto:contact@noirink.fr" className="block hover:text-gold transition-colors duration-300">contact@noirink.fr</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#3a3a3a] font-sans text-xs tracking-[0.1em]">
            © 2024 Noir Ink — Tous droits réservés
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[#3a3a3a] font-sans text-xs hover:text-[#5a5550] cursor-pointer transition-colors duration-300">
              Mentions légales
            </span>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-[#5a5550] hover:border-gold hover:text-gold transition-all duration-300"
              aria-label="Retour en haut"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
