import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useInView } from 'framer-motion';
import { SignatureSculpture } from '../three/Scenes.jsx';

export default function SignatureSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current = {
      x: ((e.clientX - rect.left) / rect.width  - 0.5) * 2,
      y: ((e.clientY - rect.top)  / rect.height - 0.5) * 2,
    };
  };

  return (
    <section
      style={{
        padding: 'clamp(6rem, 14vw, 12rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #150810 50%, #080305 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Background text */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(6rem, 20vw, 18rem)',
        fontWeight: 900,
        color: 'rgba(201,168,76,0.02)',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        letterSpacing: '-0.05em',
        userSelect: 'none',
      }}>
        NAGINI'S
      </div>

      <div className="container" style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <motion.span
          className="section-tag"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          ✦ The Signature Experience
        </motion.span>

        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 1 }}
          ref={ref}
        >
          Crafted in{' '}
          <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Every Curve</em>
        </motion.h2>

        <span className="gold-line" />

        <motion.p
          className="section-subheading"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{ margin: '0 auto 4rem' }}
        >
          Move your mouse to interact with our signature 3D mandala sculpture.
          Watch as golden lines illuminate and particles respond to your touch.
        </motion.p>

        {/* 3D Signature Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 1.5 }}
          style={{
            width: '100%',
            maxWidth: 700,
            height: 600,
            margin: '0 auto',
            position: 'relative',
          }}
          data-cursor="artwork"
        >
          <Canvas
            camera={{ position: [0, 0, 10], fov: 50 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
              <SignatureSculpture mouse={mouse} />
            </Suspense>
          </Canvas>

          {/* Radial glow */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.04) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />
        </motion.div>

        {/* Labels */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 1 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            marginTop: '3rem',
            flexWrap: 'wrap',
          }}
        >
          {['Tradition', 'Precision', 'Artistry'].map(label => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--gold-light)',
                marginBottom: '0.25rem',
              }}>
                {label}
              </div>
              <div style={{ width: 30, height: 1, background: 'var(--gold)', margin: '0 auto', opacity: 0.5 }} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
