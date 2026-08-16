import { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useInView } from 'framer-motion';
import { BUSINESS } from '../data/index.js';
import { LocationPin } from '../three/Scenes.jsx';

export default function ContactSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #0f0610 100%)',
        position: 'relative',
      }}
    >
      <div className="container" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}>
          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <span className="section-tag">✦ Find Nagini's</span>

            <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
              Visit{' '}
              <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Us</em>
            </h2>

            <span className="gold-line gold-line-left" />

            {/* 3D Pin */}
            <div style={{ height: 200, margin: '1.5rem 0' }} data-cursor="artwork">
              <Canvas
                camera={{ position: [0, 0, 3.5], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
              >
                <Suspense fallback={null}>
                  <LocationPin />
                </Suspense>
              </Canvas>
            </div>

            {/* Address */}
            <div style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(201,168,76,0.12)',
              padding: '1.75rem',
              marginBottom: '1.5rem',
            }}>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '0.75rem',
              }}>
                Address
              </div>
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1rem',
                fontWeight: 400,
                color: 'var(--champagne)',
                lineHeight: 1.6,
              }}>
                {BUSINESS.address}
              </p>
            </div>

            <a
              href={BUSINESS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex' }}
              data-cursor="hover"
            >
              <span>GET DIRECTIONS</span>
            </a>
          </motion.div>

          {/* Call Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 1 }}
          >
            <span className="section-tag">✦ Reach Out</span>

            <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
              Call{' '}
              <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Now</em>
            </h2>

            <span className="gold-line gold-line-left" />

            {/* Phone number */}
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 5vw, 3rem)',
              fontWeight: 700,
              color: 'var(--gold-light)',
              letterSpacing: '-0.02em',
              margin: '2rem 0',
            }}>
              {BUSINESS.phone}
            </div>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              fontWeight: 300,
              color: 'var(--warm-beige)',
              lineHeight: 1.7,
              marginBottom: '2rem',
              maxWidth: '38ch',
            }}>
              Ready to book or have a question? Call us directly — we'd love to help
              create something beautiful for your special occasion.
            </p>

            <a
              href={BUSINESS.phoneLink}
              className="btn-secondary"
              style={{ display: 'inline-flex' }}
              data-cursor="hover"
            >
              <span>CALL NOW</span>
            </a>

            {/* Hours note */}
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              fontWeight: 400,
              color: 'var(--warm-beige)',
              opacity: 0.5,
              marginTop: '1.5rem',
              letterSpacing: '0.05em',
            }}>
              Bengaluru, Karnataka · India
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
