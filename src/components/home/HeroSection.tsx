import { useEffect, useRef, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GoldParticles from '@/components/common/GoldParticles';

gsap.registerPlugin(ScrollTrigger);

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bottleParallaxRef = useRef<HTMLDivElement>(null);
  const copyParallaxRef = useRef<HTMLDivElement>(null);

  // Subtle 3D mouse-tracked depth
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.6 });

  const bottleRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const bottleRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const bottleShiftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const bottleShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const copyShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const copyShiftY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // GSAP ScrollTrigger cinematic scroll parallax (synced with Lenis)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bottleParallaxRef.current) {
        gsap.to(bottleParallaxRef.current, {
          y: 70,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (copyParallaxRef.current) {
        gsap.to(copyParallaxRef.current, {
          y: -26,
          opacity: 0.7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '85% top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="relative min-h-[92vh] w-full flex flex-col items-center justify-center overflow-hidden bg-transparent pt-24"
    >
      {/* Ambient Drifting Champagne Gold Particles */}
      <GoldParticles count={34} />

      {/* Studio Bottle Background with 3D Tilt + Scroll Parallax */}
      <div
        ref={bottleParallaxRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none mix-blend-lighten will-change-transform"
      >
        <motion.div
          style={{
            rotateX: bottleRotateX,
            rotateY: bottleRotateY,
            x: bottleShiftX,
            y: bottleShiftY,
          }}
          className="flex items-center justify-center will-change-transform"
        >
          <motion.img
            src="/images/hero-bottle.jpg"
            alt="VELORIS signature amber perfume bottle"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 36% 74% at 50% 50%, #000 54%, transparent 88%)',
              maskImage:
                'radial-gradient(ellipse 36% 74% at 50% 50%, #000 54%, transparent 88%)',
            }}
            className="h-[82vh] max-h-[760px] w-auto object-contain will-change-transform"
          />
        </motion.div>
      </div>

      {/* Centered Editorial Copy & CTA with Counter-Parallax Depth */}
      <div ref={copyParallaxRef} className="relative z-10 will-change-transform">
        <motion.div
          style={{ x: copyShiftX, y: copyShiftY }}
          className="flex flex-col items-center text-center px-6 -mt-8 will-change-transform"
        >
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="font-serif text-4xl sm:text-5xl md:text-[62px] font-light tracking-[0.18em] uppercase text-[#f5f2eb] leading-tight drop-shadow-[0_4px_28px_rgba(0,0,0,0.8)] will-change-transform"
          >
            Scent in Motion
          </motion.h1>

          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-7"
          >
            <Link
              to="/collections"
              className="inline-flex items-center justify-center rounded-full bg-[#e2be7d] hover:bg-[#edd19b] active:scale-[0.98] px-8 py-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#111111] transition-all duration-300 shadow-[0_8px_32px_rgba(226,190,125,0.22)] hover:shadow-[0_10px_38px_rgba(226,190,125,0.38)]"
            >
              Explore Collection
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.55, ease: LUXURY_EASE }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5"
      >
        <span className="text-[9px] tracking-[0.26em] uppercase text-[#8a857e]">
          Scroll
        </span>
        <div className="relative w-px h-7 overflow-hidden bg-[#8a857e]/25">
          <motion.span
            animate={{ y: ['-100%', '200%'] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="block w-px h-3.5 bg-gradient-to-b from-transparent via-[#e2be7d] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
