import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

const logoUrl = "/assets/logo.jpeg";

// Deterministic particle configs (prevents SSR hydration mismatch & hover re-randomization)
const PARTICLES = [
  { size: 3.5, x: -95, y: 40, duration: 4.4, delay: 0.2 },
  { size: 4.5, x: 75, y: 110, duration: 5.2, delay: 0.9 },
  { size: 2.8, x: -45, y: 170, duration: 4.0, delay: 1.5 },
  { size: 5.0, x: 25, y: 65, duration: 5.8, delay: 0.4 },
  { size: 3.2, x: -15, y: 135, duration: 4.7, delay: 2.1 },
  { size: 4.0, x: 100, y: 30, duration: 5.0, delay: 1.1 },
  { size: 3.0, x: -80, y: 190, duration: 4.3, delay: 0.7 },
  { size: 5.2, x: 55, y: 150, duration: 6.1, delay: 1.8 },
  { size: 2.5, x: -60, y: 85, duration: 3.9, delay: 2.3 },
  { size: 4.2, x: 10, y: 205, duration: 5.5, delay: 0.5 },
  { size: 3.6, x: -105, y: 120, duration: 4.8, delay: 1.3 },
  { size: 4.8, x: 85, y: 80, duration: 5.4, delay: 2.0 },
  { size: 2.9, x: -30, y: 50, duration: 4.1, delay: 0.8 },
  { size: 3.8, x: 42, y: 185, duration: 5.1, delay: 1.6 },
  { size: 4.4, x: -70, y: 155, duration: 5.6, delay: 0.1 },
  { size: 3.1, x: 65, y: 45, duration: 4.5, delay: 2.4 },
  { size: 4.6, x: -5, y: 95, duration: 5.9, delay: 1.0 },
  { size: 2.7, x: 92, y: 165, duration: 4.2, delay: 1.9 },
];

// Floating Golden Particle Component
function ParticleSystem({ isHovered, isMobile }) {
  const list = isMobile ? PARTICLES.slice(0, 6) : PARTICLES;
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {list.map((p, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 bottom-10 rounded-full bg-gradient-to-t from-chai-gold to-chai-orange"
          style={{
            width: p.size,
            height: p.size,
            x: p.x,
            boxShadow: isMobile ? "none" : "0 0 8px #ffb13b",
          }}
          animate={{
            y: [-p.y, -p.y - (isMobile ? 120 : 160)],
            x: [p.x, p.x + (i % 2 === 0 ? 16 : -16)],
            opacity: [0, isHovered ? 0.95 : 0.75, 0],
            scale: [0.6, isHovered ? 1.35 : 1.05, 0.2],
          }}
          transition={{
            duration: isHovered ? p.duration * 0.75 : p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

const STEAM_WISPS = [
  { left: "38%", delay: 0, scale: 1 },
  { left: "47%", delay: 0.7, scale: 1.2 },
  { left: "56%", delay: 1.4, scale: 0.9 },
  { left: "64%", delay: 2.1, scale: 1.1 },
];

// Rising Steam Wisps Component (gradient fade instead of per-frame blur filter)
function SteamAnimation({ isHovered, isMobile }) {
  const wisps = isMobile ? STEAM_WISPS.slice(0, 2) : STEAM_WISPS;

  return (
    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-40 sm:w-48 h-28 pointer-events-none z-20 overflow-visible">
      {wisps.map((wisp, index) => (
        <motion.div
          key={index}
          className="absolute top-8 w-3 rounded-full"
          style={{
            left: wisp.left,
            height: "60px",
            background:
              "radial-gradient(ellipse at center, rgba(255,247,232,0.5) 0%, rgba(255,177,59,0.28) 45%, transparent 75%)",
          }}
          animate={{
            y: [-10, -80],
            x: [0, index % 2 === 0 ? 14 : -14, index % 2 === 0 ? -8 : 8],
            opacity: [0, isHovered ? 0.85 : 0.65, 0],
            scaleX: [1 * wisp.scale, 1.7 * wisp.scale, 2.2 * wisp.scale],
            scaleY: [1, 1.35, 1.7],
          }}
          transition={{
            duration: isHovered ? 2.2 : 2.8,
            repeat: Infinity,
            delay: wisp.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Rotating Translucent Energy Ring
function EnergyRing({ isHovered, isMobile }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
      {/* Outer Ring */}
      <motion.div
        className="w-[270px] h-[270px] xs:w-[310px] xs:h-[310px] sm:w-[380px] sm:h-[380px] rounded-full border border-chai-orange/35 border-dashed"
        style={{
          boxShadow: isHovered
            ? "0 0 35px rgba(244, 123, 0, 0.4), inset 0 0 35px rgba(255, 177, 59, 0.3)"
            : "0 0 22px rgba(244, 123, 0, 0.22)",
        }}
        animate={
          isMobile
            ? { rotate: 360 }
            : {
                rotate: 360,
                scale: isHovered ? [1.02, 1.06, 1.02] : [1, 1.04, 1],
              }
        }
        transition={{
          rotate: {
            duration: isMobile ? 24 : isHovered ? 12 : 18,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />

      {/* Inner Glowing Ring */}
      <motion.div
        className="absolute w-[230px] h-[230px] xs:w-[270px] xs:h-[270px] sm:w-[330px] sm:h-[330px] rounded-full border-2 border-chai-gold/30"
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: isMobile ? 28 : isHovered ? 15 : 22,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

const SPARKLES = [
  { top: "15%", left: "18%", delay: 0 },
  { top: "25%", left: "80%", delay: 0.8 },
  { top: "75%", left: "15%", delay: 1.5 },
  { top: "80%", left: "75%", delay: 2.2 },
  { top: "50%", left: "88%", delay: 1.1 },
];

// Sparkle Twinkle Effects
function Sparkles({ isHovered, isMobile }) {
  const list = isMobile ? SPARKLES.slice(0, 3) : SPARKLES;

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {list.map((sp, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: sp.top, left: sp.left }}
          animate={{
            scale: [0, isHovered ? 1.4 : 1.15, 0],
            opacity: [0, 1, 0],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: isMobile ? 2.4 : 2,
            repeat: Infinity,
            delay: sp.delay,
            ease: "easeInOut",
          }}
        >
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-chai-gold" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function FloatingLogo() {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const isMobile = useIsMobile();

  // Mouse Parallax & 3D Cursor Tilt (desktop/laptop only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 18 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
  const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), springConfig);
  const translateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-18, 18]), springConfig);

  const handleMouseMove = (e) => {
    if (isMobile || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      mouseX.set(0);
      mouseY.set(0);
    }
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      className="relative mx-auto w-full max-w-[320px] xs:max-w-md lg:max-w-none aspect-square flex items-center justify-center cursor-pointer select-none perspective-1000"
    >
      {/* Radial Light & Orange Ambient Glow behind logo (no heavy CSS blur filter) */}
      <motion.div
        animate={
          isMobile
            ? { opacity: [0.55, 0.72, 0.55] }
            : {
                scale: isHovered ? [1.15, 1.25, 1.15] : [1.05, 1.18, 1.05],
                opacity: isHovered ? [0.65, 0.85, 0.65] : [0.5, 0.7, 0.5],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 xs:inset-2 sm:inset-6 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(244,123,0,0.5) 0%, rgba(255,177,59,0.22) 42%, transparent 70%)",
        }}
      />

      {/* Translucent Energy Rings */}
      <EnergyRing isHovered={isHovered} isMobile={isMobile} />

      {/* Floating Golden Particles */}
      <ParticleSystem isHovered={isHovered} isMobile={isMobile} />

      {/* Steam Wisps */}
      <SteamAnimation isHovered={isHovered} isMobile={isMobile} />

      {/* Sparkles */}
      <Sparkles isHovered={isHovered} isMobile={isMobile} />

      {/* Anti-Gravity Floating Centerpiece Container */}
      <motion.div
        style={
          isMobile
            ? undefined
            : {
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                transformStyle: "preserve-3d",
              }
        }
        animate={
          isMobile
            ? {
                y: [0, -10, 0],
              }
            : {
                y: isHovered ? [0, -12, 0] : [0, -14, 0],
                rotate: isHovered ? [-1, 1, -1] : [-2, 2, -2],
                scale: isHovered ? 1.06 : [1, 1.04, 1],
              }
        }
        transition={
          isMobile
            ? { y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" } }
            : {
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
              }
        }
        className="relative z-10 flex items-center justify-center"
      >
        {/* Logo Outer Halo & Frame (no backdrop-blur on moving frame to prevent frame drops) */}
        <div
          className={`relative h-56 w-56 xs:h-64 xs:w-64 sm:h-80 sm:w-80 rounded-full p-2 sm:p-2.5 transition-[box-shadow,transform] duration-500 bg-chai-charcoal/45 border border-chai-gold/15 ${
            isHovered
              ? "ring-4 ring-chai-orange shadow-[0_0_55px_rgba(244,123,0,0.8),0_0_90px_rgba(255,177,59,0.45)]"
              : "ring-2 ring-chai-orange/60 shadow-[0_0_36px_rgba(244,123,0,0.55)]"
          }`}
        >
          {/* Internal Image Container */}
          <div className="w-full h-full rounded-full overflow-hidden relative shadow-inner bg-chai-black">
            <img
              src={logoUrl}
              alt="Chaiway Café Premium Outlet Logo"
              decoding="async"
              fetchPriority="high"
              className={`h-full w-full object-cover transition-transform duration-700 ${
                isHovered ? "scale-110" : "scale-100"
              }`}
            />

            {/* Subtle Volumetric Light Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-chai-gold/10 to-chai-orange/20 pointer-events-none" />
          </div>

          {/* Golden Badge Border Highlight */}
          <div className="absolute inset-0 rounded-full border border-chai-gold/40 pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
}
