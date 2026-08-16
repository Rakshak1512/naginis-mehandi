import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { REVIEWS, BUSINESS } from '../data/index.js';

function StarRating({ count = 5 }) {
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: 'var(--gold)', fontSize: '1.1rem' }}>★</span>
      ))}
    </div>
  );
}

function ReviewCard({ review, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.9 }}
      whileHover={{ scale: 1.02, rotateY: 3 }}
      style={{
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(201,168,76,0.15)',
        padding: '2.5rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'none',
      }}
      data-cursor="hover"
    >
      {/* Quote mark */}
      <div style={{
        position: 'absolute',
        top: '1rem', left: '1.5rem',
        fontFamily: 'var(--font-display)',
        fontSize: '5rem',
        lineHeight: 1,
        color: 'var(--gold)',
        opacity: 0.1,
        fontWeight: 900,
        userSelect: 'none',
      }}>
        "
      </div>

      <StarRating count={review.stars} />

      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
        fontWeight: 400,
        fontStyle: 'italic',
        color: 'var(--champagne)',
        lineHeight: 1.5,
        margin: '1.25rem 0',
        position: 'relative',
        zIndex: 1,
      }}>
        "{review.text}"
      </p>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
      }}>
        {/* Avatar placeholder */}
        <div style={{
          width: 36, height: 36,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--burgundy), var(--gold-dim))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.75rem',
          color: 'var(--ivory)',
          fontWeight: 600,
        }}>
          G
        </div>
        <div>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'var(--warm-beige)',
            letterSpacing: '0.05em',
          }}>
            {review.author}
          </div>
        </div>
      </div>

      {/* Glow effect */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0, height: '50%',
        background: 'linear-gradient(to top, rgba(201,168,76,0.04), transparent)',
        pointerEvents: 'none',
      }} />
    </motion.div>
  );
}

export default function ReviewsSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="reviews"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #100810 50%, #080305 100%)',
        position: 'relative',
      }}
    >
      <div className="container" style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span
            className="section-tag"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >
            ✦ What Clients Say
          </motion.span>

          {/* Rating hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1, duration: 0.9 }}
            style={{ marginBottom: '1.5rem' }}
          >
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(4rem, 12vw, 7rem)',
              fontWeight: 900,
              color: 'var(--gold-light)',
              lineHeight: 1,
            }}>
              {BUSINESS.rating}
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '4px',
              margin: '0.5rem 0',
            }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} style={{ fontSize: '1.5rem', color: 'var(--gold)' }}>★</span>
              ))}
            </div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--warm-beige)',
            }}>
              {BUSINESS.reviewCount} Reviews on Google
            </div>
          </motion.div>

          <span className="gold-line" />
        </div>

        {/* Review cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem',
        }}>
          {REVIEWS.map((review, i) => (
            <ReviewCard key={i} review={review} index={i} inView={inView} />
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 400,
            color: 'var(--warm-beige)',
            opacity: 0.5,
            letterSpacing: '0.05em',
          }}
        >
          Genuine reviews from Google · All {BUSINESS.reviewCount} reviews are 5 stars
        </motion.p>
      </div>
    </section>
  );
}
