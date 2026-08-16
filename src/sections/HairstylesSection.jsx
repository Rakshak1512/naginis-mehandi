import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useInView } from 'framer-motion';
import { HairSculpture } from '../three/Scenes.jsx';

const STYLES = [
  { label: 'Bridal Bun',         desc: 'Elaborate floral adorned buns for the wedding day.' },
  { label: 'Traditional Braids', desc: 'Intricate traditional braids with gold accessories.' },
  { label: 'Floral Arrangements',desc: 'Fresh and silk florals woven into elegant updos.' },
  { label: 'Half-Up Styles',     desc: 'Modern half-up looks blending tradition with fashion.' },
];

export default function HairstylesSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="hairstyles"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #0f0810 50%, #080305 100%)',
        position: 'relative',
      }}
    >
      <div className="container" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}>
          {/* Text */}
          <div>
            <motion.span
              className="section-tag"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              ✦ Hairstyling
            </motion.span>

            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 1 }}
            >
              Crowns of{' '}
              <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Beauty</em>
            </motion.h2>

            <span className="gold-line gold-line-left" />

            <motion.p
              className="section-subheading"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ marginBottom: '2.5rem' }}
            >
              A bride's hair is her crown. At Nagini's, we sculpt hairstyles that
              elevate the entire bridal ensemble — from intricate braids with golden
              threads to voluminous buns adorned with jasmine and roses.
            </motion.p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {STYLES.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.8 }}
                  style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                >
                  <div style={{
                    width: 6, height: 6, flexShrink: 0,
                    background: 'var(--gold)',
                    borderRadius: '50%',
                    marginTop: 6,
                    boxShadow: '0 0 8px var(--gold)',
                  }} />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--gold-light)',
                      marginBottom: '0.2rem',
                    }}>
                      {s.label}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      fontWeight: 300,
                      color: 'var(--warm-beige)',
                      lineHeight: 1.6,
                    }}>
                      {s.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3D Hair sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2 }}
            style={{ height: 420, position: 'relative' }}
            data-cursor="artwork"
          >
            <Canvas
              camera={{ position: [0, 0, 6], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: 'transparent' }}
            >
              <Suspense fallback={null}>
                <HairSculpture />
              </Suspense>
            </Canvas>

            {/* Label */}
            <div style={{
              position: 'absolute', bottom: '1rem', left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.65rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--gold-dim)',
            }}>
              Abstract 3D Sculpture
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
