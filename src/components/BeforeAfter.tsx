import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { GripVertical } from 'lucide-react';

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section id="results" className="py-32 lg:py-48 bg-brand-secondary relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-6"
          >
            Subtle Changes.<br />
            <span className="text-brand-muted">Remarkable Confidence.</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto relative select-none touch-pan-y"
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          <div className="relative aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-sm cursor-ew-resize">
            
            {/* Base Image (AFTER) */}
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fea5ce5146c1?auto=format&fit=crop&q=80" 
              alt="Smile After Treatment" 
              className="absolute inset-0 w-full h-full object-cover object-center"
              draggable="false"
            />
            
            {/* Clipped Image (BEFORE) */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80" 
                alt="Smile Before Treatment" 
                className="absolute inset-0 w-full h-full object-cover object-center max-w-none"
                style={{ width: `${100 / (sliderPosition / 100)}%` }}
                draggable="false"
              />
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10"
              style={{ left: `${sliderPosition}%` }}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-bg absolute -left-5">
                <GripVertical size={20} />
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-6 left-6 bg-brand-bg/60 backdrop-blur-md text-brand-text text-xs uppercase tracking-widest px-4 py-2 rounded-sm border border-brand-border/50">
              Before
            </div>
            <div className="absolute top-6 right-6 bg-brand-bg/60 backdrop-blur-md text-brand-text text-xs uppercase tracking-widest px-4 py-2 rounded-sm border border-brand-border/50">
              After
            </div>

          </div>
          
          <div className="mt-6 text-center">
            <p className="text-brand-muted text-xs font-sans tracking-wide">
              Example result. Treatment suitability and outcomes vary based on individual clinical assessment.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
