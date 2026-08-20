import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '../lib/utils';

export function Philosophy() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const principles = [
    {
      num: "01",
      title: "Clinical Precision",
      desc: "Every procedure is executed with microscopic accuracy, ensuring longevity and optimal biological integration."
    },
    {
      num: "02",
      title: "Natural Aesthetics",
      desc: "We do not believe in artificial uniformity. We design smiles that harmonize with your unique facial architecture."
    },
    {
      num: "03",
      title: "Long-Term Care",
      desc: "Our relationship extends beyond the final appointment, focusing on maintaining your oral health for a lifetime."
    }
  ];

  return (
    <section id="philosophy" ref={containerRef} className="bg-brand-warm text-brand-text-dark py-32 lg:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-balance mb-8"
            >
              Dentistry Without <span className="italic text-brand-muted">Compromise.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl font-sans text-brand-text-dark/80 max-w-lg leading-relaxed"
            >
              Every treatment begins with careful diagnosis, thoughtful planning, and an understanding of how your smile belongs to your face.
            </motion.p>
          </div>
          
          <div className="lg:col-span-5 relative">
            <motion.div 
              style={{ y }}
              className="aspect-[4/5] relative overflow-hidden rounded-sm"
            >
              <div className="absolute inset-0 bg-brand-secondary/10 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80" 
                alt="Clinic Interior" 
                className="w-full h-full object-cover scale-110"
              />
            </motion.div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-24 pt-16 border-t border-brand-text-dark/10">
          {principles.map((p, i) => (
            <motion.div 
              key={p.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="flex flex-col"
            >
              <span className="text-brand-accent font-sans text-sm tracking-widest mb-6">
                {p.num}
              </span>
              <h3 className="text-xl font-serif mb-4">{p.title}</h3>
              <p className="font-sans text-brand-text-dark/70 text-sm leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
