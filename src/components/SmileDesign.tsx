import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const styles = [
  {
    id: "natural",
    name: "Natural",
    desc: "Subtle enhancements maintaining original character and slight translucency at the incisal edges.",
    svgConfig: { path1: "M10 50 Q 50 20 90 50", path2: "M10 70 Q 50 90 90 70", color: "rgba(255, 255, 255, 0.4)" }
  },
  {
    id: "refined",
    name: "Refined",
    desc: "Perfected symmetry and balanced proportions, ideal for comprehensive veneer cases.",
    svgConfig: { path1: "M10 55 Q 50 30 90 55", path2: "M10 65 Q 50 80 90 65", color: "rgba(255, 255, 255, 0.6)" }
  },
  {
    id: "bright",
    name: "Bright",
    desc: "High-value illumination for a striking, pristine aesthetic.",
    svgConfig: { path1: "M10 45 Q 50 15 90 45", path2: "M10 75 Q 50 95 90 75", color: "rgba(255, 255, 255, 0.8)" }
  },
  {
    id: "balanced",
    name: "Balanced",
    desc: "A harmonious blend of natural contouring with slightly elevated brightness.",
    svgConfig: { path1: "M10 52 Q 50 25 90 52", path2: "M10 68 Q 50 85 90 68", color: "rgba(255, 255, 255, 0.5)" }
  }
];

export function SmileDesign() {
  const [activeStyle, setActiveStyle] = useState(styles[0]);

  return (
    <section id="technology" className="py-32 lg:py-48 bg-brand-surface relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Interactive Preview */}
          <div className="order-2 lg:order-1 relative aspect-[3/4] md:aspect-square lg:aspect-[4/5] rounded-sm overflow-hidden bg-brand-bg">
            <img 
              src="https://images.unsplash.com/photo-1549471013-3364d7ce46ce?auto=format&fit=crop&q=80" 
              alt="Digital Smile Preview" 
              className="w-full h-full object-cover mix-blend-luminosity opacity-80"
            />
            
            {/* SVG Overlay representing digital guides */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-[60%] h-auto opacity-70 drop-shadow-lg" preserveAspectRatio="none">
                <motion.path 
                  animate={{ d: activeStyle.svgConfig.path1 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  stroke={activeStyle.svgConfig.color}
                  strokeWidth="0.5"
                  fill="none"
                  className="transition-colors duration-800"
                />
                <motion.path 
                  animate={{ d: activeStyle.svgConfig.path2 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  stroke={activeStyle.svgConfig.color}
                  strokeWidth="0.5"
                  fill="none"
                  className="transition-colors duration-800"
                />
                {/* Symmetry lines */}
                <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(200, 169, 107, 0.3)" strokeWidth="0.2" strokeDasharray="1,1" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(200, 169, 107, 0.3)" strokeWidth="0.2" strokeDasharray="1,1" />
                
                {/* Dynamic facial alignment guides */}
                <motion.rect 
                  animate={{ 
                    y: activeStyle.id === 'natural' ? 20 : activeStyle.id === 'refined' ? 25 : 15 
                  }}
                  transition={{ duration: 0.8 }}
                  x="20" width="60" height="0.2" fill="rgba(200, 169, 107, 0.5)" 
                />
                <motion.rect 
                  animate={{ 
                    y: activeStyle.id === 'natural' ? 80 : activeStyle.id === 'refined' ? 75 : 85 
                  }}
                  transition={{ duration: 0.8 }}
                  x="20" width="60" height="0.2" fill="rgba(200, 169, 107, 0.5)" 
                />
              </svg>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6">
              <div className="backdrop-blur-md bg-brand-bg/60 border border-brand-border p-4 flex items-center justify-between rounded-sm">
                <div className="text-xs font-sans tracking-widest text-brand-accent uppercase">
                  AURELIS DSD System
                </div>
                <div className="flex gap-1">
                  <span className="block w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                  <span className="block w-1.5 h-1.5 rounded-full bg-brand-accent/30"></span>
                  <span className="block w-1.5 h-1.5 rounded-full bg-brand-accent/30"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Controls */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
                Interactive Architecture
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif mb-12"
            >
              Digital Smile Design.
            </motion.h2>

            <div className="flex flex-col gap-4 mb-12">
              {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setActiveStyle(style)}
                  className={cn(
                    "text-left p-6 border transition-all duration-300 relative overflow-hidden rounded-sm",
                    activeStyle.id === style.id
                      ? "border-brand-accent bg-brand-accent/5"
                      : "border-brand-border bg-transparent hover:border-brand-accent/50"
                  )}
                >
                  <div className="flex justify-between items-center relative z-10">
                    <span className={cn(
                      "font-serif text-xl transition-colors",
                      activeStyle.id === style.id ? "text-brand-accent" : "text-brand-text"
                    )}>
                      {style.name}
                    </span>
                    <div className={cn(
                      "w-3 h-3 rounded-full border transition-colors",
                      activeStyle.id === style.id ? "border-brand-accent bg-brand-accent" : "border-brand-border"
                    )} />
                  </div>
                  
                  <AnimatePresence>
                    {activeStyle.id === style.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="relative z-10"
                      >
                        <p className="text-sm font-sans text-brand-muted leading-relaxed">
                          {style.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              ))}
            </div>

            <p className="text-xs font-sans text-brand-muted/70 tracking-wide border-l border-brand-border pl-4 italic">
              Digital preview for demonstration purposes. Final treatment planning requires comprehensive clinical assessment and radiograph analysis.
            </p>
          </div>
          
        </div>

      </div>
    </section>
  );
}
