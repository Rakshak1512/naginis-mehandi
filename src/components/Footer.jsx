import { NAV_LINKS, BUSINESS } from '../data/index.js';

function handleLink(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer style={{
      background: '#040103',
      borderTop: '1px solid rgba(201,168,76,0.1)',
      padding: 'clamp(4rem, 8vw, 6rem) 2rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top gold rule */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)',
      }} />

      <div className="container" style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem',
        }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 600,
              color: 'var(--gold-light)',
              letterSpacing: '0.05em',
              marginBottom: '0.5rem',
            }}>
              Nagini's
            </div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: 'var(--gold-dim)',
              marginBottom: '1.5rem',
            }}>
              MEHENDI • MAKEUP • HAIRSTYLING
            </div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.82rem',
              fontWeight: 300,
              color: 'var(--warm-beige)',
              lineHeight: 1.7,
              maxWidth: '34ch',
              opacity: 0.7,
            }}>
              Premium bridal mehendi, makeup and hairstyling in Bengaluru.
              Where tradition meets timeless beauty.
            </p>

            {/* Rating */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '1.5rem',
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              color: 'var(--warm-beige)',
              opacity: 0.6,
            }}>
              <span style={{ color: 'var(--gold)', letterSpacing: '2px' }}>★★★★★</span>
              <span>{BUSINESS.rating} / 5 · {BUSINESS.reviewCount} Reviews</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '1.25rem',
            }}>
              Navigation
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={e => { e.preventDefault(); handleLink(link.href); }}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.82rem',
                      fontWeight: 300,
                      color: 'var(--warm-beige)',
                      opacity: 0.7,
                      textDecoration: 'none',
                      transition: 'color 0.3s, opacity 0.3s',
                    }}
                    onMouseEnter={e => { e.target.style.color = 'var(--gold-light)'; e.target.style.opacity = 1; }}
                    onMouseLeave={e => { e.target.style.color = 'var(--warm-beige)'; e.target.style.opacity = 0.7; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '1.25rem',
            }}>
              Contact
            </div>

            <a
              href={BUSINESS.phoneLink}
              style={{
                display: 'block',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--champagne)',
                textDecoration: 'none',
                marginBottom: '1rem',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--gold-light)'}
              onMouseLeave={e => e.target.style.color = 'var(--champagne)'}
            >
              {BUSINESS.phone}
            </a>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.78rem',
              fontWeight: 300,
              color: 'var(--warm-beige)',
              opacity: 0.6,
              lineHeight: 1.6,
            }}>
              {BUSINESS.address}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(201,168,76,0.08)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 300,
            color: 'var(--warm-beige)',
            opacity: 0.4,
            letterSpacing: '0.05em',
          }}>
            © 2024 {BUSINESS.fullName} · Bengaluru, Karnataka
          </p>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 300,
            color: 'var(--warm-beige)',
            opacity: 0.4,
            letterSpacing: '0.05em',
          }}>
            Premium Bridal Mehendi Artist
          </div>
        </div>
      </div>
    </footer>
  );
}
