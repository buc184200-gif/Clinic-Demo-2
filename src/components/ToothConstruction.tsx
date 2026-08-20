import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

function ScrollTooth({ progress }: { progress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Progress goes from 0 to 1
  // 0.0 - 0.2: Wireframe
  // 0.2 - 0.4: Root structure appears
  // 0.4 - 0.6: Dentin layer forms
  // 0.6 - 0.8: Enamel layer closes around it
  // 0.8 - 1.0: Final polish / rotation

  useFrame((state) => {
    if (groupRef.current) {
      // Base rotation
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2 + progress * Math.PI * 2;
      groupRef.current.position.y = THREE.MathUtils.lerp(-1, 0, progress * 2);
    }
  });

  const wireframeOpacity = progress < 0.3 ? 1 : Math.max(0, 1 - (progress - 0.3) * 5);
  const rootScale = progress > 0.2 ? Math.min(1, (progress - 0.2) * 5) : 0;
  const dentinScale = progress > 0.4 ? Math.min(1, (progress - 0.4) * 5) : 0;
  const enamelOpacity = progress > 0.6 ? Math.min(1, (progress - 0.6) * 5) : 0;
  
  return (
    <group ref={groupRef} scale={1.5}>
      {/* 1. Wireframe */}
      <mesh visible={wireframeOpacity > 0}>
        <capsuleGeometry args={[1.2, 1.5, 16, 32]} />
        <meshBasicMaterial color="#C8A96B" wireframe transparent opacity={wireframeOpacity * 0.3} />
      </mesh>

      {/* 2. Root Structure */}
      <mesh visible={rootScale > 0} position-y={-0.8} scale={rootScale}>
        <coneGeometry args={[0.8, 1.5, 32]} />
        <meshStandardMaterial color="#8E8A83" roughness={0.8} />
      </mesh>

      {/* 3. Dentin Layer */}
      <mesh visible={dentinScale > 0} position-y={0.2} scale={dentinScale * 0.9}>
        <capsuleGeometry args={[1, 1.2, 32, 32]} />
        <meshStandardMaterial color="#E8DFD1" roughness={0.4} />
      </mesh>

      {/* 4. Enamel Layer */}
      <mesh visible={enamelOpacity > 0}>
        <capsuleGeometry args={[1.2, 1.5, 32, 64]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={1.5}
          roughness={0.1 - progress * 0.05} // Gets smoother at the end
          transmission={0.9}
          ior={1.5}
          color="#ffffff"
          transparent
          opacity={enamelOpacity}
        />
      </mesh>
    </group>
  );
}

export function ToothConstruction() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useLayoutEffect(() => {
    if (isMobile) return; // Disable pinning on mobile for better UX

    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: scrollWrapperRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  const activeStep = progress < 0.2 ? 0 : progress < 0.4 ? 1 : progress < 0.6 ? 2 : progress < 0.8 ? 3 : 4;

  const steps = [
    "Digital Wireframe Mapping",
    "Biological Root Integration",
    "Internal Dentin Layering",
    "Ceramic Enamel Fusion",
    "Final Hand-Polish & Glaze"
  ];

  return (
    <section ref={containerRef} className="bg-brand-bg relative z-20">
      <div 
        ref={scrollWrapperRef} 
        className={isMobile ? "py-32" : "h-screen flex items-center relative overflow-hidden"}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center h-full">
          
          <div className="order-2 lg:order-1 flex flex-col justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[1px] bg-brand-accent"></div>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-accent font-sans">
                The Anatomy of Perfection
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1] mb-12"
            >
              Built Layer <br />
              <span className="text-brand-muted italic">by Layer.</span>
            </motion.h2>

            <div className="flex flex-col gap-6">
              {steps.map((step, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center gap-6 transition-all duration-500 ${
                    (isMobile ? true : activeStep >= idx) 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-30 -translate-x-4'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-sans transition-colors duration-500 ${
                    (isMobile ? true : activeStep === idx)
                      ? 'border-brand-accent text-brand-accent'
                      : (isMobile ? true : activeStep > idx)
                        ? 'border-brand-muted text-brand-muted bg-brand-surface'
                        : 'border-brand-border text-brand-border'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className={`text-lg font-serif transition-colors duration-500 ${
                    (isMobile ? true : activeStep === idx) ? 'text-brand-text' : 'text-brand-muted'
                  }`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 h-[50vh] lg:h-[80vh] w-full relative bg-brand-surface/30 rounded-sm overflow-hidden">
            <Canvas 
              camera={{ position: [0, 0, 5], fov: 45 }}
              dpr={isMobile ? [1, 1.5] : [1, 2]}
            >
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
              <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} color="#C8A96B" />
              
              <ScrollTooth progress={isMobile ? 1 : progress} />
              
              <Environment preset="studio" />
            </Canvas>
          </div>

        </div>
      </div>
    </section>
  );
}
