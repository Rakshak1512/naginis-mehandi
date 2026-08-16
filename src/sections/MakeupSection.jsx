import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useInView } from 'framer-motion';
import { MirrorSculpture } from '../three/Scenes.jsx';

const DETAILS = [
  { label: 'Bridal Glow', desc: 'Radiant skin preparation and luminous coverage for your wedding day.' },
  { label: 'Eye Artistry', desc: 'Dramatic or subtle eye makeup crafted to enhance your natural beauty.' },
  { label: 'Long-Lasting', desc: 'Professional products that withstand tears, celebrations and camera flashes.' },
  { label: 'Personalised', desc: 'Each look tailored to your features, skin tone and personal style.' },
];

export default function MakeupSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="makeup"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #120608 50%, #080305 100%)',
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
          {/* 3D Mirror Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2 }}
            style={{ height: 400, position: 'relative' }}
            data-cursor="artwork"
          >
            <Canvas
              camera={{ position: [0, 0, 4.5], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: 'transparent' }}
            >
              <Suspense fallback={null}>
                <MirrorSculpture />
              </Suspense>
            </Canvas>

            {/* Glow underneath */}
            <div style={{
              position: 'absolute',
              bottom: '10%', left: '50%',
              transform: 'translateX(-50%)',
              width: 200, height: 40,
              background: 'radial-gradient(ellipse, rgba(201,168,76,0.15) 0%, transparent 70%)',
              filter: 'blur(10px)',
              pointerEvents: 'none',
            }} />
          </motion.div>

          {/* Text */}
          <div>
            <motion.span
              className="section-tag"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              ✦ Bridal & Event Makeup
            </motion.span>

            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 1 }}
            >
              Beauty in{' '}
              <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Every Detail</em>
            </motion.h2>

            <span className="gold-line gold-line-left" />

            <motion.p
              className="section-subheading"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ marginBottom: '2.5rem' }}
            >
              Your makeup is the final touch of your story. At Nagini's, we craft
              bridal and event looks that are as individual as you are — luminous,
              lasting and effortlessly beautiful.
            </motion.p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {DETAILS.map((d, i) => (
                <motion.div
                  key={d.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.8 }}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{
                    width: 1, flexShrink: 0,
                    height: 40,
                    background: 'linear-gradient(to bottom, var(--gold), transparent)',
                    marginTop: 4,
                  }} />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--gold-light)',
                      marginBottom: '0.25rem',
                    }}>
                      {d.label}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      fontWeight: 300,
                      color: 'var(--warm-beige)',
                      lineHeight: 1.6,
                    }}>
                      {d.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
