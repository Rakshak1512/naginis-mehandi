import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SERVICES } from '../data/index.js';
import { MandalaPattern, PaisleyPattern, FloralPattern, DotsRingsPattern } from '../patterns/MehendiPatterns.jsx';

/* Service card visual based on type */
function ServiceVisual({ visual, active }) {
  const visuals = {
    mandala: <MandalaPattern size={100} color="#C9A84C" strokeWidth={0.8} rings={4} animate={false} />,
    paisley: <PaisleyPattern size={100} color="#C9A84C" />,
    floral:  <FloralPattern size={100} color="#C9A84C" petals={10} />,
    mirror:  (
      <svg viewBox="0 0 100 100" width={100} height={100}>
        <circle cx={50} cy={50} r={36} fill="none" stroke="#C9A84C" strokeWidth={1.2} opacity={0.9} />
        <circle cx={50} cy={50} r={28} fill="#1a0a0d" stroke="#C9A84C" strokeWidth={0.6} opacity={0.7} />
        <circle cx={50} cy={50} r={20} fill="none" stroke="#E8C97A" strokeWidth={0.5} strokeDasharray="3 3" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={50 + Math.cos(a) * 32} cy={50 + Math.sin(a) * 32} r={2.5} fill="#C9A84C" />;
        })}
        <circle cx={50} cy={50} r={4} fill="#E8C97A" />
      </svg>
    ),
    braid:   (
      <svg viewBox="0 0 100 100" width={100} height={100}>
        {[0, 1, 2].map(i => (
          <path
            key={i}
            d={`M ${30 + i * 15} 10 C ${20 + i * 15} 30, ${50 + i * 10} 50, ${30 + i * 15} 70 C ${20 + i * 15} 85, ${40 + i * 10} 95, ${30 + i * 15} 90`}
            fill="none"
            stroke={i === 1 ? "#C9A84C" : "#E8C97A"}
            strokeWidth={i === 1 ? 2 : 1.2}
            opacity={0.7 + i * 0.1}
          />
        ))}
        {[20, 45, 70].map(y => (
          <ellipse key={y} cx={50} cy={y} rx={18} ry={4} fill="none" stroke="#C9A84C" strokeWidth={0.5} opacity={0.4} />
        ))}
      </svg>
    ),
    star:    (
      <svg viewBox="0 0 100 100" width={100} height={100}>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              x1={50} y1={50}
              x2={50 + Math.cos(a) * 38}
              y2={50 + Math.sin(a) * 38}
              stroke="#C9A84C"
              strokeWidth={0.8}
              opacity={0.6}
            />
          );
        })}
        <circle cx={50} cy={50} r={14} fill="none" stroke="#C9A84C" strokeWidth={1} />
        <circle cx={50} cy={50} r={6}  fill="#C9A84C" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={50 + Math.cos(a) * 38} cy={50 + Math.sin(a) * 38} r={2} fill="#E8C97A" />;
        })}
      </svg>
    ),
  };
  return visuals[visual] || visuals.mandala;
}

function ServiceCard({ service, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 + 0.2, duration: 0.8 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="hover"
      style={{
        position: 'relative',
        padding: '2.5rem 2rem',
        background: hovered
          ? 'rgba(201,168,76,0.06)'
          : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? 'rgba(201,168,76,0.4)' : 'rgba(201,168,76,0.1)'}`,
        transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
        transform: hovered ? 'translateY(-8px) rotateX(2deg)' : 'translateY(0) rotateX(0)',
        cursor: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Corner accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 50, height: 50,
        borderTop: '1px solid rgba(201,168,76,0.4)',
        borderRight: '1px solid rgba(201,168,76,0.4)',
        opacity: hovered ? 1 : 0.3,
        transition: 'opacity 0.4s',
      }} />

      {/* Number */}
      <div style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '0.75rem',
        fontWeight: 400,
        letterSpacing: '0.15em',
        color: 'var(--gold)',
        marginBottom: '1.5rem',
        opacity: 0.7,
      }}>
        {service.num}
      </div>

      {/* Visual */}
      <div style={{
        marginBottom: '1.5rem',
        display: 'flex',
        justifyContent: 'center',
        transform: hovered ? 'scale(1.05) rotate(5deg)' : 'scale(1) rotate(0)',
        transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
        opacity: hovered ? 1 : 0.75,
      }}
        data-cursor="artwork"
      >
        <ServiceVisual visual={service.visual} active={hovered} />
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
        fontWeight: 600,
        color: hovered ? 'var(--gold-light)' : 'var(--ivory)',
        marginBottom: '0.75rem',
        letterSpacing: '0.03em',
        transition: 'color 0.4s',
      }}>
        {service.title}
      </h3>

      {/* Description */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.82rem',
        fontWeight: 300,
        lineHeight: 1.7,
        color: 'var(--warm-beige)',
        opacity: hovered ? 1 : 0.7,
        transition: 'opacity 0.4s',
      }}>
        {service.desc}
      </p>

      {/* Hover line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        width: hovered ? '100%' : '0%',
        transition: 'width 0.6s ease',
      }} />
    </motion.div>
  );
}

export default function ServicesSection() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="services"
      ref={ref}
      style={{
        padding: 'clamp(5rem, 12vw, 10rem) 2rem',
        background: 'linear-gradient(180deg, #080305 0%, #100608 50%, #080305 100%)',
        position: 'relative',
      }}
    >
      <div className="container" style={{ maxWidth: 1300, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span
            className="section-tag"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            ✦ What We Offer
          </motion.span>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 1 }}
          >
            Our Services
          </motion.h2>

          <span className="gold-line" />

          <motion.p
            className="section-subheading"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 1 }}
            style={{ margin: '0 auto' }}
          >
            Six premium offerings, each crafted to perfection for your most special moments.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.num} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
