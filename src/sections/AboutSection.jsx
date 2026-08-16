import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MandalaPattern } from '../patterns/MehendiPatterns.jsx';

/* Self-drawing SVG vine that animates on scroll */
function DrawingVine({ inView }) {
  const pathRef = useRef();

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = inView ? 0 : len;
  }, [inView]);

  return (
    <svg viewBox="0 0 600 200" width="100%" style={{ maxWidth: 600, margin: '2rem auto', display: 'block' }}>
      {/* Main vine */}
      <path
        ref={pathRef}
        d="M 20 100 C 80 40, 140 160, 200 100 C 260 40, 320 160, 380 100 C 440 40, 500 160, 580 100"
        fill="none"
        stroke="#C9A84C"
        strokeWidth="1.5"
        style={{ transition: 'stroke-dashoffset 2.5s cubic-bezier(0.16,1,0.3,1)' }}
      />
      {/* Leaves along vine */}
      {[60, 140, 220, 300, 380, 460, 540].map((x, i) => {
        const y = i % 2 === 0 ? 75 : 125;
        const rot = i % 2 === 0 ? -30 : 30;
        return (
          <g key={x} transform={`translate(${x},${y}) rotate(${rot})`}
             style={{ opacity: inView ? 1 : 0, transition: `opacity 0.4s ${0.3 + i * 0.15}s` }}>
            <path
              d={`M 0 0 Q 8 -10 0 -20 Q -8 -10 0 0 Z`}
              fill="#C9A84C" fillOpacity={0.25}
              stroke="#C9A84C" strokeWidth={0.6}
            />
          </g>
        );
      })}
      {/* Dots */}
      {[40, 120, 200, 280, 360, 440, 520].map((x, i) => (
        <circle
          key={`d-${x}`} cx={x} cy={100}
          r={2.5} fill="#C9A84C"
          style={{ opacity: inView ? 0.8 : 0, transition: `opacity 0.3s ${0.5 + i * 0.1}s` }}
        />
      ))}
    </svg>
  );
}

export default function AboutSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #0D0608 30%, #150a0d 70%, #080305 100%)',
        position: 'relative',
      }}
    >
      {/* Background mandala watermark */}
      <div style={{
        position: 'absolute', right: '-5%', top: '10%',
        opacity: 0.04, pointerEvents: 'none',
        transform: 'rotate(15deg)',
      }}>
        <MandalaPattern size={500} color="#C9A84C" rings={7} animate={false} />
      </div>

      <div className="container" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}>
          {/* Left: Text */}
          <div>
            <motion.span
              className="section-tag"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              ✦ Our Story
            </motion.span>

            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 1 }}
            >
              The Art<br />
              <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Behind the</em><br />
              Beauty
            </motion.h2>

            <span className="gold-line gold-line-left" style={{ marginLeft: 0 }} />

            <motion.p
              className="section-subheading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ marginBottom: '1.5rem' }}
            >
              At Nagini's, every pattern tells a story. Rooted in centuries of Indian tradition,
              our art celebrates the sacred moments of life — weddings, engagements, and
              festivals — with intricate mehendi designs crafted by hand.
            </motion.p>

            <motion.p
              className="section-subheading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45, duration: 1 }}
            >
              Based in the heart of Bengaluru, we bring together the elegance of traditional
              Indian aesthetics and the refinement of modern bridal beauty — to create an
              experience as timeless as the art itself.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 1 }}
              style={{
                display: 'flex',
                gap: '2.5rem',
                marginTop: '2.5rem',
                flexWrap: 'wrap',
              }}
            >
              {[
                { label: 'Rating', value: '5.0 ★' },
                { label: 'Reviews', value: '6+' },
                { label: 'Location', value: 'Bengaluru' },
              ].map(stat => (
                <div key={stat.label}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    color: 'var(--gold-light)',
                    fontWeight: 700,
                    lineHeight: 1,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--warm-beige)',
                    marginTop: '0.3rem',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Animated SVG Art */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 1.2 }}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            data-cursor="artwork"
          >
            {/* Outer glow ring */}
            <div style={{
              position: 'absolute',
              width: 380, height: 380,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
              animation: 'float 6s ease-in-out infinite',
            }} />

            {/* Main mandala */}
            <div style={{
              position: 'relative',
              width: 320, height: 320,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <MandalaPattern size={320} color="#C9A84C" strokeWidth={0.9} rings={6} animate={true} />

              {/* Inner counter-rotating */}
              <div style={{
                position: 'absolute',
                animation: 'spin-reverse 60s linear infinite',
              }}>
                <MandalaPattern size={180} color="#722F37" strokeWidth={0.7} rings={4} animate={false} />
              </div>

              {/* Center dot */}
              <div style={{
                position: 'absolute',
                width: 12, height: 12,
                borderRadius: '50%',
                background: 'var(--gold)',
                boxShadow: '0 0 20px var(--gold)',
              }} />
            </div>

            {/* Corner ornaments */}
            {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(pos => (
              <div
                key={pos}
                style={{
                  position: 'absolute',
                  width: 40, height: 40,
                  [pos.includes('top')    ? 'top'    : 'bottom']: 0,
                  [pos.includes('left')   ? 'left'   : 'right']: 0,
                  borderTop:    pos.includes('top')    ? '1px solid var(--gold)' : 'none',
                  borderBottom: pos.includes('bottom') ? '1px solid var(--gold)' : 'none',
                  borderLeft:   pos.includes('left')   ? '1px solid var(--gold)' : 'none',
                  borderRight:  pos.includes('right')  ? '1px solid var(--gold)' : 'none',
                  opacity: 0.5,
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Drawing vine */}
        <DrawingVine inView={inView} />
      </div>
    </section>
  );
}
