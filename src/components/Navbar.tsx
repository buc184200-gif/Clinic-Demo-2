import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Technology', href: '#technology' },
    { name: 'Results', href: '#results' },
    { name: 'Specialists', href: '#specialists' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled 
          ? "bg-brand-bg/80 backdrop-blur-md border-b border-brand-border py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <a 
          href="#" 
          className="flex flex-col z-50 group"
          onClick={(e) => handleLinkClick(e, 'body')}
        >
          <span className="font-serif text-xl md:text-2xl tracking-widest text-brand-text group-hover:text-brand-accent transition-colors">
            AURELIS
          </span>
          <span className="font-sans text-[0.6rem] md:text-xs tracking-[0.2em] text-brand-muted uppercase">
            Dental Atelier
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-sans text-brand-muted hover:text-brand-text transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 z-50">
          <button
            onClick={onBookClick}
            className="hidden md:block bg-transparent border border-brand-accent text-brand-accent px-6 py-2 text-sm uppercase tracking-wider hover:bg-brand-accent hover:text-brand-bg transition-all duration-300 rounded-sm"
          >
            Book Consultation
          </button>

          <button 
            className="lg:hidden text-brand-text"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-brand-bg z-40 pt-24 px-6 flex flex-col h-screen"
          >
            <div className="flex flex-col gap-6 mt-8">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-2xl font-serif text-brand-text border-b border-brand-border pb-4"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-auto pb-12">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full bg-brand-accent text-brand-bg px-6 py-4 text-sm uppercase tracking-wider text-center rounded-sm font-medium"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
