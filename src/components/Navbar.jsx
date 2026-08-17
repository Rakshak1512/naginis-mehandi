import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../data/index.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Check if user has scrolled near the bottom of the page
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (isAtBottom) {
        setActiveSection('#contact');
        return;
      }

      // Check each section's position
      const scrollPosition = window.scrollY + 180;
      let current = '#home';

      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = link.href;
            break;
          } else if (scrollPosition >= top) {
            current = link.href;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href) => {
    setMenuOpen(false);
    setActiveSection(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
          background: scrolled ? 'rgba(8,3,5,0.92)' : 'rgba(8,3,5,0.4)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: scrolled
            ? '1px solid rgba(201,168,76,0.25)'
            : '1px solid rgba(201,168,76,0.08)',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.55)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLink('#home');
          }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
            fontWeight: 600,
            color: 'var(--gold-light)',
            letterSpacing: '0.05em',
            textDecoration: 'none',
          }}
        >
          Nagini's
        </a>

        {/* Desktop Nav */}
        <ul
          style={{
            display: 'flex',
            gap: '0.35rem',
            listStyle: 'none',
            alignItems: 'center',
            padding: '0.25rem 0.4rem',
            background: 'rgba(15, 8, 12, 0.45)',
            borderRadius: '9999px',
            border: '1px solid rgba(201, 168, 76, 0.12)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li
                key={link.label}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                      mass: 0.8,
                    }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '9999px',
                      background:
                        'linear-gradient(135deg, rgba(201, 168, 76, 0.22) 0%, rgba(201, 168, 76, 0.08) 100%)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(232, 201, 122, 0.45)',
                      boxShadow:
                        '0 0 16px rgba(201, 168, 76, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
                      zIndex: 0,
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(link.href);
                  }}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.72rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: isActive ? 'var(--gold-light)' : 'rgba(245, 240, 232, 0.7)',
                    textShadow: isActive
                      ? '0 0 12px rgba(232, 201, 122, 0.45)'
                      : 'none',
                    textDecoration: 'none',
                    position: 'relative',
                    zIndex: 1,
                    padding: '0.45rem 0.85rem',
                    borderRadius: '9999px',
                    transition: 'color 0.25s ease, text-shadow 0.25s ease',
                  }}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hamburger */}
        <button
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="hamburger"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            padding: '8px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{
                rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                y: menuOpen ? (i === 0 ? 11 : i === 2 ? -11 : 0) : 0,
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'block',
                width: '26px',
                height: '1.5px',
                background: 'var(--gold-light)',
                borderRadius: '1px',
                transformOrigin: 'center',
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 10000,
              background: 'rgba(8,3,5,0.97)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.75rem',
            }}
          >
            {NAV_LINKS.map((link, i) => {
              const isActive = activeSection === link.href;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(link.href);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
                    color: isActive ? 'var(--gold-light)' : 'var(--ivory)',
                    textShadow: isActive
                      ? '0 0 16px rgba(232, 201, 122, 0.5)'
                      : 'none',
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                  }}
                >
                  {link.label}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger  { display: flex !important; }
        }
        .nav-link:hover {
          color: var(--gold-light) !important;
        }
      `}</style>
    </>
  );
}
