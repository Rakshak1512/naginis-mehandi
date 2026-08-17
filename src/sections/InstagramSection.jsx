import { useState } from 'react';
import { motion } from 'framer-motion';
import { MandalaPattern } from '../patterns/MehendiPatterns.jsx';

/* Mehendi corner filigree decoration */
function MehendiCorner({ position = 'top-left' }) {
  const isRight = position.includes('right');
  const isBottom = position.includes('bottom');
  return (
    <div
      style={{
        position: 'absolute',
        top: isBottom ? 'auto' : 16,
        bottom: isBottom ? 16 : 'auto',
        left: isRight ? 'auto' : 16,
        right: isRight ? 16 : 'auto',
        transform: `scale(${isRight ? -1 : 1}, ${isBottom ? -1 : 1})`,
        pointerEvents: 'none',
        opacity: 0.75,
      }}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path
          d="M2 24 C2 12, 12 2, 24 2 C28 2, 34 5, 38 9 C43 14, 46 20, 46 24"
          stroke="var(--gold)"
          strokeWidth="1.2"
          strokeDasharray="2 3"
        />
        <path
          d="M2 2 L2 20 C2 10, 10 2, 20 2 L2 2 Z"
          fill="rgba(201,168,76,0.12)"
          stroke="var(--gold-light)"
          strokeWidth="1"
        />
        <circle cx="12" cy="12" r="3" fill="var(--gold)" />
        <circle cx="20" cy="8" r="1.8" fill="var(--gold-light)" />
        <circle cx="8" cy="20" r="1.8" fill="var(--gold-light)" />
        <circle cx="28" cy="6" r="1.2" fill="var(--gold)" />
        <circle cx="6" cy="28" r="1.2" fill="var(--gold)" />
        <path
          d="M4 4 Q 16 16 28 4 Q 16 16 4 28"
          stroke="var(--gold-light)"
          strokeWidth="0.8"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

export default function InstagramSection() {
  const [copied, setCopied] = useState(false);
  const handle = '@MAKEOVER_BY_NAGINITHANESH';
  const instaUrl = 'https://www.instagram.com/makeover_by_naginithanesh/';

  const copyHandle = () => {
    navigator.clipboard.writeText(handle);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="instagram"
      style={{
        padding: 'clamp(5rem, 9vw, 8rem) 1.5rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #080305 0%, #16060B 50%, #080305 100%)',
      }}
    >
      {/* Background Mandala Watermarks */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          opacity: 0.12,
        }}
      >
        <MandalaPattern size={680} color="var(--gold)" />
      </div>

      {/* Ambient background glow */}
      <div
        style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '520px',
          height: '520px',
          background: 'radial-gradient(circle, rgba(128,0,32,0.25) 0%, rgba(201,168,76,0.1) 45%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 1.1rem',
              borderRadius: '9999px',
              border: '1px solid rgba(201,168,76,0.3)',
              background: 'rgba(201,168,76,0.08)',
              backdropFilter: 'blur(8px)',
              marginBottom: '1.25rem',
            }}
          >
            <span style={{ color: 'var(--gold-light)', fontSize: '0.75rem' }}>✦</span>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
              }}
            >
              Follow us on Instagram
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
              fontWeight: 600,
              color: 'var(--ivory)',
              lineHeight: 1.15,
              marginBottom: '1rem',
              letterSpacing: '0.02em',
            }}
          >
            Nagini's Mehendi &{' '}
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Makeover</em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.92rem',
              color: 'var(--warm-beige)',
              maxWidth: '52ch',
              margin: '0 auto',
              lineHeight: 1.7,
              opacity: 0.85,
            }}
          >
            Scan our official QR code to explore bridal transformations, organic henna stain
            reels, and real client stories.
          </motion.p>
        </div>

        {/* Premium Glassmorphism QR Card */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          style={{
            position: 'relative',
            background:
              'linear-gradient(145deg, rgba(38, 12, 19, 0.75) 0%, rgba(14, 5, 9, 0.92) 100%)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(201, 168, 76, 0.35)',
            borderRadius: '28px',
            padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1.5rem, 4vw, 3rem)',
            boxShadow:
              '0 24px 64px rgba(0,0,0,0.65), 0 0 35px rgba(201,168,76,0.16), inset 0 1px 2px rgba(255,255,255,0.12)',
            transition: 'box-shadow 0.4s ease, border-color 0.4s ease',
          }}
        >
          {/* Corner Mehendi Flourishes */}
          <MehendiCorner position="top-left" />
          <MehendiCorner position="top-right" />
          <MehendiCorner position="bottom-left" />
          <MehendiCorner position="bottom-right" />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.75rem',
            }}
          >
            {/* Top Card Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.4rem 1rem',
                borderRadius: '9999px',
                background: 'rgba(8, 3, 5, 0.65)',
                border: '1px solid rgba(201, 168, 76, 0.25)',
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#22c55e',
                  boxShadow: '0 0 8px #22c55e',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--champagne)',
                }}
              >
                Official Instagram Profile
              </span>
            </div>

            {/* Exact Scannable QR Code Frame */}
            <div
              style={{
                position: 'relative',
                background: '#FAF7F2',
                padding: '1.2rem',
                borderRadius: '22px',
                boxShadow:
                  '0 16px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(201, 168, 76, 0.4)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Corner Framing Accents */}
              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  width: 14,
                  height: 14,
                  borderTop: '2.5px solid var(--gold)',
                  borderLeft: '2.5px solid var(--gold)',
                  borderRadius: '4px 0 0 0',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  width: 14,
                  height: 14,
                  borderTop: '2.5px solid var(--gold)',
                  borderRight: '2.5px solid var(--gold)',
                  borderRadius: '0 4px 0 0',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 8,
                  left: 8,
                  width: 14,
                  height: 14,
                  borderBottom: '2.5px solid var(--gold)',
                  borderLeft: '2.5px solid var(--gold)',
                  borderRadius: '0 0 0 4px',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 8,
                  right: 8,
                  width: 14,
                  height: 14,
                  borderBottom: '2.5px solid var(--gold)',
                  borderRight: '2.5px solid var(--gold)',
                  borderRadius: '0 0 4px 0',
                }}
              />

              {/* Verified Accurate QR SVG Image */}
              <img
                src="/instagram-qr.svg"
                alt="Instagram QR Code for @MAKEOVER_BY_NAGINITHANESH"
                style={{
                  width: '210px',
                  height: '210px',
                  display: 'block',
                  borderRadius: '12px',
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* Handle & Details */}
            <div style={{ maxWidth: '440px', width: '100%' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.25rem, 3.5vw, 1.65rem)',
                  fontWeight: 600,
                  color: 'var(--gold-light)',
                  letterSpacing: '0.04em',
                  marginBottom: '0.4rem',
                  textShadow: '0 0 16px rgba(201,168,76,0.3)',
                }}
              >
                {handle}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.76rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--warm-beige)',
                  opacity: 0.75,
                  marginBottom: '1.5rem',
                }}
              >
                Bridal Mehendi • HD Makeover • Hairstyling
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <a
                  href={instaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.75rem 1.6rem',
                    borderRadius: '9999px',
                    background:
                      'linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%)',
                    color: '#16060A',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textDecoration: 'none',
                    boxShadow: '0 8px 24px rgba(201,168,76,0.35)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow =
                      '0 12px 32px rgba(201,168,76,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow =
                      '0 8px 24px rgba(201,168,76,0.35)';
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  Visit Profile
                </a>

                <button
                  type="button"
                  onClick={copyHandle}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.4rem',
                    borderRadius: '9999px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(201,168,76,0.3)',
                    color: 'var(--ivory)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    cursor: 'pointer',
                    transition: 'background 0.25s ease, border-color 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(201,168,76,0.15)';
                    e.currentTarget.style.borderColor = 'var(--gold)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)';
                  }}
                >
                  {copied ? (
                    <>
                      <span style={{ color: 'var(--gold-light)' }}>✓</span> Copied!
                    </>
                  ) : (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      Copy Handle
                    </>
                  )}
                </button>
              </div>

              {/* Instructions */}
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  color: 'var(--warm-beige)',
                  opacity: 0.55,
                  marginTop: '1.25rem',
                  letterSpacing: '0.03em',
                }}
              >
                Scan with any smartphone camera or your Instagram app scanner.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
