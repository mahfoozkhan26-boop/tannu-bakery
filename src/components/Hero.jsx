import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import ShoeModel from './ShoeModel';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          AIR MAX <br/><span className="neon-text">FUTURA</span>
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Step into tomorrow. Engineered for maximum comfort and unparalleled style.
        </motion.p>
        <motion.button 
          className="cta-button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,42,95,0.6)" }}
          transition={{ delay: 0.6 }}
        >
          Shop Now
        </motion.button>
      </div>

      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[5, 10, 5]} angle={0.15} penumbra={1} intensity={2} castShadow color="#ff2a5f" />
          <spotLight position={[-5, 10, -5]} angle={0.15} penumbra={1} intensity={2} castShadow color="#00f0ff" />
          
          <Suspense fallback={null}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
              <ShoeModel scale={10} rotation={[0, Math.PI / -4, 0]} />
            </Float>
            <Environment preset="city" />
            <ContactShadows position={[0, -1.2, 0]} opacity={0.7} scale={10} blur={2.5} far={4} color="#000000" />
          </Suspense>
          
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
        </Canvas>
      </div>
    </section>
  );
}
