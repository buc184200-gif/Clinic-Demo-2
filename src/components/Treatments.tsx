import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const treatments = [
  {
    num: "01",
    title: "Digital Smile Design",
    desc: "Predictable, visually planned cosmetic improvements before treatment begins.",
    duration: "45 Min Consultation",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80"
  },
  {
    num: "02",
    title: "Porcelain Veneers",
    desc: "Ultra-thin ceramic restorations crafted for perfect symmetry and shade.",
    duration: "2-3 Appointments",
    image: "https://images.unsplash.com/photo-1598256989800-fea5ce5146c1?auto=format&fit=crop&q=80"
  },
  {
    num: "03",
    title: "Dental Implants",
    desc: "Permanent biological replacements for missing teeth, functionally identical.",
    duration: "Surgical + Restorative Phase",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80"
  },
  {
    num: "04",
    title: "Invisible Orthodontics",
    desc: "Clear aligner therapy for precise, discreet tooth movement.",
    duration: "6-18 Months",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80"
  },
  {
    num: "05",
    title: "Full-Mouth Rehabilitation",
    desc: "Comprehensive restoration of occlusal function and complete aesthetics.",
    duration: "Multi-Disciplinary",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80"
  },
  {
    num: "06",
    title: "Professional Whitening",
    desc: "Safe, highly effective clinical brightening of the natural enamel.",
    duration: "90 Min Session",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80"
  }
];

export function Treatments() {
  return (
    <section id="treatments" className="py-32 lg:py-48 bg-brand-bg relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
                Our Expertise
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif"
            >
              Signature Treatments
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-muted max-w-sm text-sm leading-relaxed">
              Every procedure is tailored to your unique clinical needs, utilizing world-class materials and advanced digital planning.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {treatments.map((t, i) => (
            <motion.a
              href={`#${t.title.toLowerCase().replace(/\s+/g, '-')}`}
              key={t.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.15 }}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-6 rounded-sm bg-brand-surface">
                <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={t.image} 
                  alt={t.title} 
                  className="w-full h-full object-cover scale-[1.02] group-hover:scale-105 transition-transform duration-1000 ease-out opacity-80 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal"
                />
              </div>
              
              <div className="flex flex-col">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-brand-accent font-sans text-xs tracking-widest">{t.num}</span>
                  <span className="text-brand-muted font-sans text-[0.65rem] tracking-widest uppercase">{t.duration}</span>
                </div>
                
                <h3 className="text-2xl font-serif mb-3 group-hover:text-brand-accent transition-colors duration-300">
                  {t.title}
                </h3>
                
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {t.desc}
                </p>
                
                <div className="flex items-center gap-4 text-xs font-sans tracking-widest uppercase text-brand-text group-hover:text-brand-accent transition-colors mt-auto pt-4 border-t border-brand-border group-hover:border-brand-accent/30">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
