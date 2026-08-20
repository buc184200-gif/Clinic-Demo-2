import { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { ToothModel } from './ToothModel';

export function Hero({ onBookClick }: { onBookClick: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen pt-24 lg:pt-0 flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/0 via-brand-bg/50 to-brand-bg z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 relative z-20">
        
        {/* Left Content */}
        <div className="flex flex-col justify-center max-w-xl pb-12 lg:pb-0 pt-12 lg:pt-24 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-[1px] bg-brand-accent"></div>
            <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans font-medium">
              The Art of Modern Dentistry
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-text leading-[1.1] mb-6 text-balance"
          >
            A Smile,<br />
            <span className="text-brand-muted">Precisely Crafted.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-brand-muted text-base md:text-lg font-sans max-w-md leading-relaxed mb-10"
          >
            Advanced cosmetic dentistry, digital smile design, and implant expertise delivered with exceptional care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <button 
              onClick={onBookClick}
              className="group relative px-8 py-4 bg-brand-accent text-brand-bg overflow-hidden rounded-sm w-full sm:w-auto text-center"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <span className="relative font-sans text-sm uppercase tracking-wider font-semibold">
                Design My Smile
              </span>
            </button>
            
            <a 
              href="#treatments"
              className="group flex items-center gap-3 text-brand-text font-sans text-sm uppercase tracking-wider hover:text-brand-accent transition-colors"
            >
              Explore Treatments
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Trust Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 pt-8 border-t border-brand-border grid grid-cols-3 gap-4"
          >
            {[
              "Digital Smile Planning",
              "Implant Specialists",
              "Private Consultations"
            ].map((text, i) => (
              <div key={i} className="text-brand-muted text-xs tracking-wider uppercase">
                {text}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right 3D Canvas */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="h-[50vh] lg:h-screen w-full relative -mt-24 lg:mt-0 order-1 lg:order-2"
        >
          <ToothModel />
        </motion.div>

      </div>
    </section>
  );
}
