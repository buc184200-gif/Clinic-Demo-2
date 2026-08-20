import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';

export function Footer({ onBookClick }: { onBookClick: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle live background animation (particle drift / contour lines)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Abstract contour lines setup
    let time = 0;
    
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.005;
      
      ctx.strokeStyle = 'rgba(200, 169, 107, 0.05)'; // Luxury accent with low opacity
      ctx.lineWidth = 1;

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 50) {
          const y = height / 2 + Math.sin(x * 0.003 + time + i) * 100 + Math.cos(x * 0.002 - time * 0.5 + i * 0.5) * 50;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      requestAnimationFrame(render);
    };
    
    let animId = requestAnimationFrame(render);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <footer id="contact" className="relative min-h-screen flex flex-col justify-between bg-brand-bg overflow-hidden border-t border-brand-border pt-32">
      
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-brand-bg z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex-grow flex flex-col justify-center items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-8 h-[1px] bg-brand-accent"></div>
          <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
            Next Steps
          </span>
          <div className="w-8 h-[1px] bg-brand-accent"></div>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-brand-text leading-[1.1] mb-8 text-balance max-w-4xl mx-auto"
        >
          Your New Smile Begins With a Conversation.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-brand-muted text-base md:text-lg font-sans max-w-xl mx-auto leading-relaxed mb-12"
        >
          Arrange a private consultation and discover a treatment plan designed around your face, health, and goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button 
            onClick={onBookClick}
            className="group relative px-10 py-5 bg-brand-accent text-brand-bg overflow-hidden rounded-sm w-full sm:w-auto"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative font-sans text-sm uppercase tracking-wider font-semibold">
              Book Consultation
            </span>
          </button>
          
          <a 
            href="tel:+442071234567"
            className="group px-10 py-5 bg-transparent border border-brand-border text-brand-text hover:border-brand-accent transition-colors rounded-sm w-full sm:w-auto font-sans text-sm uppercase tracking-wider"
          >
            Call the Clinic
          </a>
        </motion.div>

      </div>

      <div className="relative z-10 w-full border-t border-brand-border bg-brand-bg/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div>
            <h4 className="font-serif text-lg mb-4 text-brand-text">AURELIS</h4>
            <p className="text-xs font-sans text-brand-muted leading-loose uppercase tracking-widest">
              Dental Atelier<br/>
              Precision Dentistry
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-sans text-brand-accent uppercase tracking-widest mb-4">Location</h4>
            <p className="text-sm font-sans text-brand-muted leading-relaxed">
              124 Harley Street<br/>
              Marylebone, London<br/>
              W1G 7JN, UK
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-sans text-brand-accent uppercase tracking-widest mb-4">Contact</h4>
            <a href="tel:+442071234567" className="block text-sm font-sans text-brand-muted hover:text-brand-text mb-2 transition-colors">
              +44 207 123 4567
            </a>
            <a href="mailto:concierge@aurelis.dental" className="block text-sm font-sans text-brand-muted hover:text-brand-text transition-colors">
              concierge@aurelis.dental
            </a>
          </div>
          
          <div>
            <h4 className="text-xs font-sans text-brand-accent uppercase tracking-widest mb-4">Hours</h4>
            <ul className="text-sm font-sans text-brand-muted space-y-2">
              <li className="flex justify-between"><span className="opacity-70">Mon-Thu:</span> <span>09:00 - 18:00</span></li>
              <li className="flex justify-between"><span className="opacity-70">Friday:</span> <span>09:00 - 16:00</span></li>
              <li className="flex justify-between"><span className="opacity-70">Weekend:</span> <span>Private Apt Only</span></li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-brand-border py-6 flex justify-center">
          <p className="text-xs font-sans text-brand-muted/50 tracking-widest uppercase">
            &copy; {new Date().getFullYear()} AURELIS Dental Atelier. All rights reserved.
          </p>
        </div>
      </div>

    </footer>
  );
}
