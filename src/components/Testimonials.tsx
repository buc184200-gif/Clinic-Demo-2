import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    initials: "A.R.",
    treatment: "Full-Mouth Rehabilitation",
    quote: "The precision and artistry at Aurelis transformed not just my smile, but my entire confidence. A truly exceptional standard of care."
  },
  {
    initials: "E.L.",
    treatment: "Porcelain Veneers",
    quote: "From the digital design to the final placement, the process was seamless. The result is completely natural and beautifully balanced."
  },
  {
    initials: "J.M.",
    treatment: "Dental Implants",
    quote: "Surgical excellence in an environment that feels like a private lounge. Dr. Malhotra's expertise is immediately apparent."
  },
  {
    initials: "S.K.",
    treatment: "Digital Smile Design",
    quote: "Seeing the architectural approach to my smile before any treatment began gave me absolute confidence in their vision."
  },
  {
    initials: "V.P.",
    treatment: "Invisible Orthodontics",
    quote: "Discreet, efficient, and perfectly monitored. The team's attention to biological detail sets them apart completely."
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-brand-surface relative z-20 overflow-hidden border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <div className="w-12 h-[1px] bg-brand-accent"></div>
          <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
            Patient Outcomes
          </span>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative flex overflow-x-hidden group">
        <motion.div 
          className="flex gap-6 px-6 lg:px-0 whitespace-nowrap min-w-full"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* Double the array for seamless looping */}
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="w-[300px] md:w-[450px] flex-shrink-0 bg-brand-bg border border-brand-border p-8 md:p-10 rounded-sm whitespace-normal"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 rounded-full bg-brand-surface flex items-center justify-center font-serif text-brand-text text-xl">
                  {t.initials}
                </div>
                <div className="flex items-center gap-2 bg-brand-surface px-3 py-1.5 rounded-sm border border-brand-border/50">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent" />
                  <span className="text-[0.6rem] font-sans tracking-widest uppercase text-brand-muted">Verified</span>
                </div>
              </div>
              
              <p className="font-serif text-lg md:text-xl text-brand-text/90 leading-relaxed mb-8">
                "{t.quote}"
              </p>
              
              <div className="text-xs font-sans text-brand-accent tracking-widest uppercase">
                {t.treatment}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
