import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

const steps = [
  {
    num: "01",
    title: "Private Consultation",
    desc: "A comprehensive discussion of your goals, history, and concerns in a relaxed environment."
  },
  {
    num: "02",
    title: "Digital Diagnosis",
    desc: "3D scanning, radiographic analysis, and photographic documentation to map your oral architecture."
  },
  {
    num: "03",
    title: "Precision Treatment",
    desc: "Execution of your customized plan using the finest materials and microscopic precision."
  },
  {
    num: "04",
    title: "Long-Term Care",
    desc: "Ongoing maintenance and review to ensure the longevity and health of your new smile."
  }
];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="py-32 lg:py-48 bg-brand-bg relative z-20" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif"
          >
            Your Journey at AURELIS
          </motion.h2>
        </div>

        <div className="relative">
          {/* Progress Line Background */}
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-brand-border" />
          
          {/* Animated Progress Line */}
          <motion.div 
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-brand-accent origin-left"
            style={{ scaleX }}
          />

          <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="relative flex flex-col pt-8 lg:pt-16 border-t border-brand-border lg:border-t-0"
              >
                {/* Node Point (Desktop) */}
                <div className="hidden lg:block absolute top-[20px] left-0 w-2 h-2 rounded-full bg-brand-bg border border-brand-accent z-10" />
                
                <span className="text-brand-accent font-sans text-xs tracking-widest mb-6">
                  {step.num}
                </span>
                
                <h3 className="text-xl font-serif mb-4 text-brand-text">
                  {step.title}
                </h3>
                
                <p className="font-sans text-brand-muted text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
