import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MandalaPattern, PaisleyPattern, FloralPattern, DotsRingsPattern, SymmetryBloom, LeafPattern } from '../patterns/MehendiPatterns.jsx';

const GALLERY_ITEMS = [
  { id: 1, title: 'Bridal Mandala',    sub: 'Full Hand Design',     Component: MandalaPattern,   props: { size: 200, color: '#C9A84C', rings: 6 } },
  { id: 2, title: 'Paisley Dreams',    sub: 'Arm Design',           Component: PaisleyPattern,   props: { size: 200, color: '#E8C97A' } },
  { id: 3, title: 'Floral Crown',      sub: 'Wrist Design',         Component: FloralPattern,    props: { size: 200, color: '#C9A84C', petals: 12 } },
  { id: 4, title: 'Leaf Garden',       sub: 'Traditional Pattern',  Component: LeafPattern,      props: { size: 200, color: '#D4B896' } },
  { id: 5, title: 'Sacred Circles',    sub: 'Foot Design',          Component: DotsRingsPattern, props: { size: 200, color: '#C9A84C' } },
  { id: 6, title: 'Bloom Symphony',    sub: 'Engagement Mehendi',   Component: SymmetryBloom,    props: { size: 200, color: '#E8C97A' } },
  { id: 7, title: 'Grand Mandala',     sub: 'Bridal Full Set',      Component: MandalaPattern,   props: { size: 200, color: '#D4B896', rings: 5 } },
  { id: 8, title: 'Vine Trails',       sub: 'Minimal Design',       Component: PaisleyPattern,   props: { size: 200, color: '#C9A84C' } },
];

function GalleryCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const { Component, props } = item;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (index % 4) * 0.12, duration: 0.9 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        perspective: 800,
        cursor: 'none',
      }}
      data-cursor="artwork"
    >
      <motion.div
        animate={{
          rotateX: hovered ? -5 : 0,
          rotateY: hovered ? 5 : 0,
          scale:   hovered ? 1.04 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: hovered
            ? 'rgba(201,168,76,0.06)'
            : 'rgba(255,255,255,0.02)',
          border: `1px solid ${hovered ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.1)'}`,
          padding: '1.75rem',
          position: 'relative',
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
          transition: 'background 0.4s, border-color 0.4s',
        }}
      >
        {/* Pattern */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '1.25rem',
          filter: hovered ? 'drop-shadow(0 0 12px rgba(201,168,76,0.4))' : 'none',
          transition: 'filter 0.4s',
        }}>
          <Component {...props} animate={false} />
        </div>

        {/* Label */}
        <div style={{ textAlign: 'center' }}>
          <h4 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1rem',
            fontWeight: 600,
            color: hovered ? 'var(--gold-light)' : 'var(--ivory)',
            marginBottom: '0.25rem',
            transition: 'color 0.4s',
          }}>
            {item.title}
          </h4>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 400,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--warm-beige)',
            opacity: 0.7,
          }}>
            {item.sub}
          </p>
        </div>

        {/* Bottom bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0,
          height: 2,
          width: hovered ? '100%' : '0%',
          background: 'linear-gradient(90deg, var(--gold-dim), var(--gold), var(--gold-light))',
          transition: 'width 0.5s ease',
        }} />
      </motion.div>
    </motion.div>
  );
}

export default function GallerySection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="gallery"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #0f0508 0%, #080305 100%)',
        position: 'relative',
      }}
    >
      <div className="container" style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span
            className="section-tag"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            ✦ Portfolio
          </motion.span>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 1 }}
          >
            Design{' '}
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Gallery</em>
          </motion.h2>

          <span className="gold-line" />

          <motion.p
            className="section-subheading"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            style={{ margin: '0 auto' }}
          >
            Hover and explore — each design is a story of tradition and artistry.
          </motion.p>
        </div>

        {/* Gallery grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: '1.5rem',
        }}>
          {GALLERY_ITEMS.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
