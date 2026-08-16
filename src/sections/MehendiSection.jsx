import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  MandalaPattern, PaisleyPattern, FloralPattern,
  LeafPattern, DotsRingsPattern, SymmetryBloom
} from '../patterns/MehendiPatterns.jsx';

const PATTERNS = [
  { id: 'mandala',   label: 'Classic Mandala',  desc: 'Concentric circles of devotion', Component: MandalaPattern, props: { size: 220, color: '#C9A84C', rings: 5 } },
  { id: 'paisley',   label: 'Paisley Vine',      desc: 'Teardrop motifs of tradition',  Component: PaisleyPattern,  props: { size: 220, color: '#E8C97A' } },
  { id: 'floral',    label: 'Floral Center',     desc: 'Blooms of celebration',          Component: FloralPattern,   props: { size: 220, color: '#C9A84C', petals: 14 } },
  { id: 'leaf',      label: 'Leaf Trellis',      desc: 'Nature woven in henna',          Component: LeafPattern,     props: { size: 220, color: '#D4B896' } },
  { id: 'dots',      label: 'Dots & Rings',      desc: 'Rhythm of the sacred circle',   Component: DotsRingsPattern, props: { size: 220, color: '#C9A84C' } },
  { id: 'bloom',     label: 'Symmetry Bloom',    desc: 'Perfect balance and grace',     Component: SymmetryBloom,   props: { size: 220, color: '#E8C97A' } },
];

function PatternCard({ pattern, index, inView }) {
  const { Component, props } = pattern;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.9 }}
      whileHover={{ scale: 1.04, rotateY: 5 }}
      style={{
        position: 'relative',
        padding: '2rem',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(201,168,76,0.12)',
        borderRadius: 2,
        textAlign: 'center',
        cursor: 'none',
        overflow: 'hidden',
        transformStyle: 'preserve-3d',
      }}
      data-cursor="artwork"
    >
      {/* Pattern SVG */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
        <Component {...props} animate={false} />
      </div>

      <h3 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--gold-light)',
        marginBottom: '0.4rem',
        letterSpacing: '0.03em',
      }}>
        {pattern.label}
      </h3>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.75rem',
        fontWeight: 300,
        color: 'var(--warm-beige)',
        letterSpacing: '0.05em',
      }}>
        {pattern.desc}
      </p>

      {/* Hover shimmer */}
      <motion.div
        initial={{ x: '-100%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'absolute', top: 0, left: 0,
          width: '40%', height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.05), transparent)',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  );
}

export default function MehendiSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="mehendi"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #0f0508 60%, #080305 100%)',
        position: 'relative',
      }}
    >
      {/* Background vine decoration */}
      <div style={{
        position: 'absolute', left: 0, top: '20%',
        opacity: 0.05, pointerEvents: 'none',
        transform: 'rotate(-15deg) translateX(-30%)',
      }}>
        <SymmetryBloom size={400} color="#C9A84C" />
      </div>

      <div className="container" style={{ maxWidth: 1300, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span
            className="section-tag"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            ✦ Handcrafted Artistry
          </motion.span>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 1 }}
          >
            The Art of{' '}
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Mehendi</em>
          </motion.h2>

          <span className="gold-line" />

          <motion.p
            className="section-subheading"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 1 }}
            style={{ margin: '0 auto' }}
          >
            Six signature pattern families — each a world of intricate lines, curves,
            dots and florals, created entirely by hand.
          </motion.p>
        </div>

        {/* Pattern grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {PATTERNS.map((pattern, i) => (
            <PatternCard key={pattern.id} pattern={pattern} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
