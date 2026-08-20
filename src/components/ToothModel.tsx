import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Wireframe, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AbstractTooth({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      
      if (!isMobile) {
        // Subtle cursor reaction
        const targetX = (state.pointer.x * Math.PI) / 10;
        const targetY = (state.pointer.y * Math.PI) / 10;
        
        groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.05;
        groupRef.current.rotation.z += (targetX - groupRef.current.rotation.z) * 0.05;
      }
    }
  });

  // Procedural tooth-like shape using a custom lathe or simple distorted capsule
  const geometry = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(1.2, 1.5, 32, 64);
    // Taper the bottom (roots)
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < 0) {
        const factor = 1 - Math.abs(y) * 0.3;
        pos.setX(i, pos.getX(i) * factor);
        pos.setZ(i, pos.getZ(i) * factor);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const innerGeometry = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.8, 1, 16, 32);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < 0) {
        const factor = 1 - Math.abs(y) * 0.4;
        pos.setX(i, pos.getX(i) * factor);
        pos.setZ(i, pos.getZ(i) * factor);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1}>
        {/* Outer Enamel */}
        <mesh ref={outerRef} geometry={geometry}>
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 2 : 4}
            thickness={2}
            roughness={0.1}
            transmission={0.95}
            ior={1.5}
            chromaticAberration={0.02}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.5}
            temporalDistortion={0.0}
            color="#ffffff"
            attenuationColor="#ffffff"
            attenuationDistance={1}
          />
        </mesh>

        {/* Inner Dentin / Pulp */}
        <mesh geometry={innerGeometry} scale={0.9}>
          <meshStandardMaterial 
            color="#C8A96B" 
            roughness={0.2}
            metalness={0.8}
            wireframe={true}
            transparent
            opacity={0.3}
          />
        </mesh>
        
        {/* Core solid */}
        <mesh geometry={innerGeometry} scale={0.7}>
          <meshStandardMaterial 
            color="#121212" 
            roughness={0.5}
            metalness={0.9}
          />
        </mesh>
        
        {/* Decorative Ring */}
        <mesh rotation-x={Math.PI / 2} position-y={0.5}>
          <torusGeometry args={[1.4, 0.01, 16, 64]} />
          <meshStandardMaterial color="#C8A96B" metalness={1} roughness={0.1} />
        </mesh>
      </Float>
    </group>
  );
}

export function ToothModel() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="w-full h-full relative cursor-crosshair">
      <Canvas 
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} color="#C8A96B" />
        
        <AbstractTooth isMobile={isMobile} />
        
        <Environment preset="studio" />
      </Canvas>
      
      {/* Abstract Labels */}
      {!isMobile && (
        <>
          <div className="absolute top-[30%] right-[15%] flex items-center gap-4 text-brand-muted text-xs tracking-widest font-sans opacity-60">
            <div className="w-8 h-[1px] bg-brand-accent/50"></div>
            ENAMEL LAYER
          </div>
          <div className="absolute top-[50%] left-[15%] flex items-center gap-4 text-brand-muted text-xs tracking-widest font-sans opacity-60">
            DENTIN CORE
            <div className="w-8 h-[1px] bg-brand-accent/50"></div>
          </div>
          <div className="absolute bottom-[30%] right-[20%] flex items-center gap-4 text-brand-muted text-xs tracking-widest font-sans opacity-60">
            <div className="w-8 h-[1px] bg-brand-accent/50"></div>
            ROOT STRUCTURE
          </div>
        </>
      )}
    </div>
  );
}
