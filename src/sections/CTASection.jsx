import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { BUSINESS } from '../data/index.js';
import { MandalaPattern } from '../patterns/MehendiPatterns.jsx';

function handleExplore() {
  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
}

export default function CTASection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      style={{
        padding: 'clamp(6rem, 15vw, 14rem) 2rem',
        background: 'linear-gradient(180deg, #0f0610 0%, #080305 100%)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Giant background mandala */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: 0.06,
        pointerEvents: 'none',
        animation: 'spin-slow 80s linear infinite',
      }}>
        <MandalaPattern size={800} color="#C9A84C" rings={8} animate={false} />
      </div>
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: 0.04,
        pointerEvents: 'none',
        animation: 'spin-reverse 50s linear infinite',
      }}>
        <MandalaPattern size={600} color="#722F37" rings={6} animate={false} />
      </div>

      {/* Gradient overlays */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(8,3,5,0.8) 80%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <motion.span
          className="section-tag"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          ✦ Begin Your Journey
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 1.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 10vw, 7.5rem)',
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            color: 'var(--ivory)',
            marginBottom: '0.5rem',
          }}
        >
          YOUR STORY.
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 1.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 10vw, 7.5rem)',
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            color: 'var(--gold-light)',
            marginBottom: '0.5rem',
          }}
        >
          YOUR ART.
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 1.2 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 10vw, 7.5rem)',
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            color: 'var(--ivory)',
            marginBottom: '3rem',
          }}
        >
          YOUR BEAUTY.
        </motion.h2>

        <span className="gold-line" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 1 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'var(--champagne)',
            maxWidth: '55ch',
            margin: '1.5rem auto 3rem',
            lineHeight: 1.6,
          }}
        >
          Discover the elegance of mehendi, makeup and traditional beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.75, duration: 0.8 }}
          style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button className="btn-primary" onClick={handleExplore} data-cursor="hover">
            <span>EXPLORE OUR ART</span>
          </button>
          <a href={BUSINESS.phoneLink} className="btn-secondary" data-cursor="hover">
            <span>CALL NOW</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
