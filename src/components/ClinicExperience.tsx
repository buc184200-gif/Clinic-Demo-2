import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const images = [
  {
    src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80",
    alt: "Private Treatment Suite",
    className: "col-span-12 md:col-span-8 aspect-[16/9] md:aspect-[21/9]"
  },
  {
    src: "https://images.unsplash.com/photo-1595180470923-d3cc68202f5a?auto=format&fit=crop&q=80",
    alt: "Consultation Lounge",
    className: "col-span-12 md:col-span-4 aspect-[4/3] md:aspect-[3/4]"
  },
  {
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80",
    alt: "Digital Scanning Technology",
    className: "col-span-12 md:col-span-4 aspect-[4/3] md:aspect-[3/4]"
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80",
    alt: "Material Selection Table",
    className: "col-span-12 md:col-span-8 aspect-[16/9] md:aspect-[21/9]"
  }
];

function GalleryImage({ src, alt, className, index }: { src: string, alt: string, className: string, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Subtle parallax effect based on index
  const y = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? 50 : -50, index % 2 === 0 ? -50 : 50]);

  return (
    <div ref={ref} className={`${className} overflow-hidden rounded-sm relative group`}>
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full"
      >
        <motion.img 
          style={{ y, scale: 1.1 }} // Scale slightly to prevent edges showing during parallax
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700"
        />
      </motion.div>
      <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="bg-brand-bg/80 backdrop-blur-md text-brand-text text-xs uppercase tracking-widest px-4 py-2 rounded-sm border border-brand-border/50">
          {alt}
        </span>
      </div>
    </div>
  );
}

export function ClinicExperience() {
  return (
    <section className="py-32 lg:py-48 bg-brand-bg relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
                The Environment
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif"
            >
              A Space Designed <br />
              <span className="text-brand-muted italic">for Calm.</span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-muted max-w-sm text-sm leading-relaxed">
              Every detail of our atelier is curated to remove the clinical anxiety of traditional dentistry, replacing it with an atmosphere of refined comfort.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-8">
          {images.map((img, i) => (
            <GalleryImage key={i} index={i} {...img} />
          ))}
        </div>

      </div>
    </section>
  );
}
