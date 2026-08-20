import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from './lib/utils';

gsap.registerPlugin(ScrollTrigger);

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Treatments } from './components/Treatments';
import { SmileDesign } from './components/SmileDesign';
import { ToothConstruction } from './components/ToothConstruction';
import { BeforeAfter } from './components/BeforeAfter';
import { Journey } from './components/Journey';
import { Specialists } from './components/Specialists';
import { ClinicExperience } from './components/ClinicExperience';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0, 0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <div className="bg-brand-bg text-brand-text min-h-screen selection:bg-brand-accent selection:text-brand-bg">
      <Navbar onBookClick={() => setIsModalOpen(true)} />
      
      <main>
        <Hero onBookClick={() => setIsModalOpen(true)} />
        <Philosophy />
        <Treatments />
        <SmileDesign />
        <ToothConstruction />
        <BeforeAfter />
        <Journey />
        <Specialists />
        <ClinicExperience />
        <Testimonials />
      </main>

      <Footer onBookClick={() => setIsModalOpen(true)} />

      <AnimatePresence>
        {isModalOpen && <BookingModal onClose={() => setIsModalOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
