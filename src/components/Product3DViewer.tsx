import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCw, X, Package } from 'lucide-react';
import * as THREE from 'three';

interface Product3DViewerProps {
  images: string[];
  productName: string;
  onClose: () => void;
}

// 3D Product Box Component
function ProductBox({ images, rotationY }: { images: string[]; rotationY: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        rotationY * 0.01,
        0.05
      );
    }
  });

  // Create materials for each face
  const textureLoader = new THREE.TextureLoader();
  const frontTexture = images[0] ? textureLoader.load(images[0]) : null;
  const backTexture = images[1] ? textureLoader.load(images[1]) : images[0] ? textureLoader.load(images[0]) : null;

  const materials = [
    new THREE.MeshStandardMaterial({ color: '#2d2d2d', roughness: 0.3 }), // right
    new THREE.MeshStandardMaterial({ color: '#2d2d2d', roughness: 0.3 }), // left
    new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.3 }), // top
    new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.3 }), // bottom
    new THREE.MeshStandardMaterial({ 
      map: frontTexture,
      roughness: 0.2,
      metalness: 0.1,
    }), // front
    new THREE.MeshStandardMaterial({ 
      map: backTexture,
      roughness: 0.2,
      metalness: 0.1,
    }), // back
  ];

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} castShadow receiveShadow material={materials}>
        <boxGeometry args={[3, 4, 0.3]} />
      </mesh>
      {/* Floating particles */}
      <FloatingParticles />
    </group>
  );
}

// Floating Particles Effect
function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 50;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#d4af37"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Loading Component
function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 border-2 border-lux-gold border-t-transparent rounded-full animate-spin" />
        <span className="text-lux-gold font-mono text-sm">Loading 3D...</span>
      </div>
    </Html>
  );
}

export default function Product3DViewer({ images, productName, onClose }: Product3DViewerProps) {
  const [rotationY, setRotationY] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);

  const handleRotate = (direction: 'left' | 'right') => {
    setRotationY(prev => prev + (direction === 'left' ? -45 : 45));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-lux-black/95 backdrop-blur-lg"
      >
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-6"
        >
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-lux-gold" />
            <div>
              <h3 className="text-lux-light font-display text-lg">{productName}</h3>
              <p className="text-lux-silver/60 text-xs font-mono">3D Interactive View</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-lux-gray rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-lux-light" />
          </button>
        </motion.div>

        {/* 3D Canvas */}
        <div className="w-full h-full">
          <Canvas
            shadows
            camera={{ position: [0, 0, 8], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={<Loader />}>
              <ambientLight intensity={0.4} />
              <spotLight
                position={[10, 10, 10]}
                angle={0.15}
                penumbra={1}
                intensity={1}
                castShadow
              />
              <pointLight position={[-10, -10, -10]} intensity={0.3} color="#d4af37" />
              <ProductBox images={images} rotationY={rotationY} />
              <ContactShadows
                position={[0, -2.5, 0]}
                opacity={0.4}
                scale={10}
                blur={2}
                far={4}
              />
              <Environment preset="city" />
              <OrbitControls
                enablePan={false}
                enableZoom={true}
                minDistance={4}
                maxDistance={12}
                autoRotate={autoRotate}
                autoRotateSpeed={2}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Controls */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-0 left-0 right-0 p-6"
        >
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => handleRotate('left')}
              className="p-3 bg-lux-charcoal border border-lux-gray hover:border-lux-gold rounded-full transition-all hover:scale-110"
            >
              <RotateCw className="w-5 h-5 text-lux-light" style={{ transform: 'scaleX(-1)' }} />
            </button>
            
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-6 py-3 rounded-full font-mono text-sm transition-all ${
                autoRotate
                  ? 'bg-lux-gold text-lux-black'
                  : 'bg-lux-charcoal border border-lux-gray text-lux-light hover:border-lux-gold'
              }`}
            >
              {autoRotate ? 'Stop Rotation' : 'Auto Rotate'}
            </button>

            <button
              onClick={() => handleRotate('right')}
              className="p-3 bg-lux-charcoal border border-lux-gray hover:border-lux-gold rounded-full transition-all hover:scale-110"
            >
              <RotateCw className="w-5 h-5 text-lux-light" />
            </button>
          </div>

          <p className="text-center text-lux-silver/50 text-xs mt-4 font-mono">
            Drag to rotate • Scroll to zoom • Right-click to pan
          </p>
        </motion.div>

        {/* Product Images Strip */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3"
        >
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setRotationY(idx * 90)}
              className="w-16 h-16 border-2 border-lux-gray hover:border-lux-gold rounded-lg overflow-hidden transition-all hover:scale-110"
            >
              <img
                src={img}
                alt={`View ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
