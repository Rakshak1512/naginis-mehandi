import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { BUSINESS } from '../data/index.js';
import { HeroMandala } from '../three/Scenes.jsx';

function handleExplore() {
  const el = document.querySelector('#services');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function HeroSection() {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    mouse.current = {
      x: (e.clientX / window.innerWidth  - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    };
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 30% 50%, #2C1810 0%, #0D0608 40%, #080305 100%)',
      }}
    >
      {/* 3D Canvas Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }} data-cursor="artwork">
        <Canvas
          camera={{ position: [0, 0, 12], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <HeroMandala mouse={mouse} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at center, transparent 20%, rgba(8,3,5,0.6) 80%)',
        pointerEvents: 'none',
      }} />

      {/* Gold orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '8%',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 1, pointerEvents: 'none',
        animation: 'float 7s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '10%',
        width: 250, height: 250,
        background: 'radial-gradient(circle, rgba(114,47,55,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 1, pointerEvents: 'none',
        animation: 'float 9s ease-in-out infinite reverse',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        padding: '2rem',
        maxWidth: 900,
      }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.65rem',
            fontWeight: 600,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '1.5rem',
          }}
        >
          ✦ Bengaluru's Premier Mehendi Artist ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.5rem, 12vw, 9rem)',
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            marginBottom: '0.1em',
            color: 'var(--ivory)',
            textShadow: '0 0 80px rgba(201,168,76,0.15)',
          }}
        >
          NAGINI'S
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.6rem, 5vw, 4rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            lineHeight: 1.1,
            letterSpacing: '0.02em',
            color: 'var(--gold-light)',
          }}
        >
          MEHENDI &amp; MAKEUP
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          style={{
            width: 80, height: 1,
            background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
            margin: '2rem auto',
          }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'var(--champagne)',
            marginBottom: '0.75rem',
            letterSpacing: '0.03em',
          }}
        >
          {BUSINESS.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 1 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)',
            fontWeight: 400,
            letterSpacing: '0.18em',
            color: 'var(--warm-beige)',
            marginBottom: '3rem',
            textTransform: 'uppercase',
          }}
        >
          {BUSINESS.subTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button className="btn-primary" onClick={handleExplore} data-cursor="hover">
            <span>EXPLORE OUR ART</span>
          </button>
        </motion.div>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            marginTop: '3rem',
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'var(--warm-beige)',
            letterSpacing: '0.1em',
          }}
        >
          <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>★★★★★</span>
          <span>{BUSINESS.rating} · {BUSINESS.reviewCount} Reviews · Google</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--gold-dim)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.6rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          style={{ width: 1, height: 30, background: 'linear-gradient(to bottom, var(--gold), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
