import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Studio', href: '#about' },
  { label: 'Artistes', href: '#artists' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-ink/95 backdrop-blur-md border-b border-[#2a2a2a]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 md:h-20 flex items-center justify-between">
          <button
            onClick={() => handleLink('#hero')}
            className="font-bebas text-2xl md:text-3xl tracking-[0.15em] text-cream hover:text-gold transition-colors duration-300"
          >
            NOIR <span className="text-gold">INK</span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleLink(l.href)}
                className="font-sans text-xs tracking-[0.2em] uppercase text-[#9a9287] hover:text-cream transition-colors duration-300 relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          <button
            onClick={() => handleLink('#booking')}
            className="hidden md:inline-flex items-center px-6 py-2.5 border border-gold text-gold text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold hover:text-ink transition-all duration-300"
          >
            Réserver
          </button>

          <button
            className="md:hidden text-cream p-1"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-ink/98 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {links.map((l, i) => (
            <button
              key={l.href}
              onClick={() => handleLink(l.href)}
              className="font-bebas text-4xl tracking-[0.2em] text-cream hover:text-gold transition-colors duration-300"
              style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleLink('#booking')}
            className="mt-4 px-10 py-4 border border-gold text-gold font-bebas text-2xl tracking-[0.2em] hover:bg-gold hover:text-ink transition-all duration-300"
          >
            RÉSERVER
          </button>
        </nav>
      </div>
    </>
  );
}
