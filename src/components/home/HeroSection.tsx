import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const bottleParallaxRef = useRef<HTMLDivElement>(null);
  const copyParallaxRef = useRef<HTMLDivElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const toggleVideoPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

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
      className="relative mt-[112px] min-h-[calc(100vh-112px)] w-full flex flex-col items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Looping Cinema Background Video (public/videos/hero-bg.mp4) */}
      {!videoFailed && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-1000 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center opacity-75 scale-[1.03]"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>

          {/* Luxury Dark Vignette for Headline & Bottle Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/75 via-[#0A0A0B]/35 to-[#0A0A0B]/95" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, transparent 35%, rgba(10, 10, 11, 0.78) 100%)',
            }}
          />
        </div>
      )}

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
            className="h-[64vh] max-h-[560px] w-auto object-contain will-change-transform"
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

      {/* Subtle Video Play / Pause Toggle (shown when hero-bg.mp4 is loaded) */}
      {videoReady && !videoFailed && (
        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-label={isPaused ? 'Play background video' : 'Pause background video'}
          className="absolute bottom-6 left-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#111114]/75 backdrop-blur-md border border-white/[0.16] hover:border-[#E8C57B]/60 px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] uppercase text-[#D4CEC4] hover:text-[#E8C57B] transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3" />
              Play Film
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" />
              Pause Film
            </>
          )}
        </button>
      )}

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
