import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const specialists = [
  {
    name: "Dr. Armaan Kapoor",
    role: "Cosmetic & Restorative Dentist",
    qualifications: "BDS, MSc (Aesthetic Dentistry)",
    experience: "15+ Years",
    interests: "Complex Smile Makeovers, Veneers, Biomimetic Restorations",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80"
  },
  {
    name: "Dr. Rhea Malhotra",
    role: "Implant & Oral Surgery Specialist",
    qualifications: "MDS (Oral & Maxillofacial Surgery)",
    experience: "12+ Years",
    interests: "Full-Arch Implants, Bone Grafting, Surgical Extractions",
    image: "https://images.unsplash.com/photo-1594824436951-7f12bc5a6f23?auto=format&fit=crop&q=80"
  }
];

export function Specialists() {
  return (
    <section id="specialists" className="py-32 lg:py-48 bg-brand-surface relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-12 h-[1px] bg-brand-accent"></div>
            <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
              Clinical Excellence
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1]"
          >
            Experts in <span className="text-brand-muted italic">Every Detail.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8">
          {specialists.map((doc, i) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-8">
                <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover scale-[1.02] group-hover:scale-105 transition-transform duration-1000 ease-out mix-blend-luminosity group-hover:mix-blend-normal opacity-90 group-hover:opacity-100"
                />
              </div>

              <div className="flex flex-col">
                <h3 className="text-3xl font-serif mb-2 text-brand-text group-hover:text-brand-accent transition-colors">
                  {doc.name}
                </h3>
                <p className="text-brand-accent font-sans text-sm tracking-widest uppercase mb-6">
                  {doc.role}
                </p>

                <div className="space-y-4 border-t border-brand-border pt-6 mb-8">
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-xs text-brand-muted font-sans uppercase tracking-widest">Credentials</span>
                    <span className="col-span-2 text-sm font-sans text-brand-text/90">{doc.qualifications}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-xs text-brand-muted font-sans uppercase tracking-widest">Experience</span>
                    <span className="col-span-2 text-sm font-sans text-brand-text/90">{doc.experience}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="text-xs text-brand-muted font-sans uppercase tracking-widest">Focus</span>
                    <span className="col-span-2 text-sm font-sans text-brand-text/90">{doc.interests}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-sans tracking-widest uppercase text-brand-text group-hover:text-brand-accent transition-colors">
                  View Profile
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
