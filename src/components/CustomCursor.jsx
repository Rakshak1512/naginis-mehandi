import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const ring  = useRef({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [artwork,  setArtwork]  = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const rafId = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px';
        dotRef.current.style.top  = e.clientY + 'px';
      }
      if (labelRef.current) {
        labelRef.current.style.left = e.clientX + 'px';
        labelRef.current.style.top  = (e.clientY + 32) + 'px';
      }
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.1);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.1);
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px';
        ringRef.current.style.top  = ring.current.y + 'px';
      }
      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);

    const onEnterBtn = () => setHovering(true);
    const onLeaveBtn = () => setHovering(false);
    const onEnterArt = () => { setArtwork(true); setShowLabel(true); };
    const onLeaveArt = () => { setArtwork(false); setShowLabel(false); };

    document.querySelectorAll('button, a, [data-cursor="hover"]').forEach(el => {
      el.addEventListener('mouseenter', onEnterBtn);
      el.addEventListener('mouseleave', onLeaveBtn);
    });
    document.querySelectorAll('[data-cursor="artwork"]').forEach(el => {
      el.addEventListener('mouseenter', onEnterArt);
      el.addEventListener('mouseleave', onLeaveArt);
    });

    window.addEventListener('mousemove', onMove);

    // Re-bind on DOM changes
    const observer = new MutationObserver(() => {
      document.querySelectorAll('button, a, [data-cursor="hover"]').forEach(el => {
        el.removeEventListener('mouseenter', onEnterBtn);
        el.removeEventListener('mouseleave', onLeaveBtn);
        el.addEventListener('mouseenter', onEnterBtn);
        el.addEventListener('mouseleave', onLeaveBtn);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div ref={dotRef}   className="cursor-dot" />
      <div
        ref={ringRef}
        className={`cursor-ring ${hovering ? 'hovering' : ''} ${artwork ? 'artwork' : ''}`}
      />
      <div
        ref={labelRef}
        className={`cursor-label ${showLabel ? 'visible' : ''}`}
      >
        VIEW
      </div>
    </>
  );
}
