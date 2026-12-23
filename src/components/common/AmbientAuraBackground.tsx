import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export default function AmbientAuraBackground() {
  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(42);

  const smoothX = useSpring(cursorX, { stiffness: 36, damping: 26, mass: 0.9 });
  const smoothY = useSpring(cursorY, { stiffness: 36, damping: 26, mass: 0.9 });

  const cursorGlow = useMotionTemplate`radial-gradient(560px circle at ${smoothX}% ${smoothY}%, rgba(226, 188, 118, 0.14), transparent 68%)`;

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      cursorX.set((e.clientX / window.innerWidth) * 100);
      cursorY.set((e.clientY / window.innerHeight) * 100);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Full-Page Continuous Live Studio Background (covers top Hero through Footer seamlessly) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#070708]"
      >
        {/* Top Hero Zone: Warm Champagne & Cognac Studio Glow */}
        <motion.div
          animate={{
            x: ['-10%', '12%', '-6%', '-10%'],
            y: ['-4%', '6%', '0%', '-4%'],
            scale: [1, 1.15, 0.96, 1],
            opacity: [0.55, 0.85, 0.62, 0.55],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-[6%] left-[12%] h-[780px] w-[76vw] rounded-full blur-[130px] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(226, 182, 102, 0.28) 0%, rgba(154, 98, 42, 0.11) 48%, transparent 74%)',
          }}
        />

        {/* Upper-Left Champagne Silk Accent */}
        <motion.div
          animate={{
            x: ['-8%', '14%', '-4%', '-8%'],
            y: ['0%', '8%', '-4%', '0%'],
            opacity: [0.4, 0.72, 0.45, 0.4],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[12%] -left-[12%] h-[620px] w-[58vw] rounded-full blur-[135px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 194, 120, 0.22) 0%, rgba(140, 88, 36, 0.08) 50%, transparent 72%)',
          }}
        />

        {/* Mid-Page Zone (Curated Signatures / Collection): Warm Cognac & Gold Horizon */}
        <motion.div
          animate={{
            x: ['10%', '-14%', '6%', '10%'],
            scale: [0.96, 1.14, 1, 0.96],
            opacity: [0.5, 0.8, 0.55, 0.5],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[42%] left-[18%] h-[720px] w-[70vw] rounded-full blur-[135px] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(196, 136, 64, 0.26) 0%, rgba(122, 68, 28, 0.1) 50%, transparent 74%)',
          }}
        />

        {/* Lower-Page Zone (Above Footer): Smoked Bronze & Champagne Glow */}
        <motion.div
          animate={{
            x: ['-12%', '14%', '-6%', '-12%'],
            scale: [1.04, 0.92, 1.12, 1.04],
            opacity: [0.45, 0.76, 0.5, 0.45],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-[4%] right-[6%] h-[680px] w-[74vw] rounded-full blur-[140px] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(182, 118, 52, 0.25) 0%, rgba(108, 58, 26, 0.1) 50%, transparent 74%)',
          }}
        />

        {/* Full-Height Diagonal Satin Light Sweep */}
        <motion.div
          animate={{
            x: ['-22%', '22%', '-22%'],
            opacity: [0.16, 0.3, 0.16],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 rotate-[-12deg] blur-[110px] will-change-transform"
          style={{
            background:
              'linear-gradient(90deg, transparent 22%, rgba(232, 197, 123, 0.15) 50%, transparent 78%)',
          }}
        />
      </div>

      {/* Fixed Viewport Cursor Key Light */}
      <motion.div
        aria-hidden="true"
        style={{ background: cursorGlow }}
        className="pointer-events-none fixed inset-0 z-0"
      />
    </>
  );
}
