import React from "react";

export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Dark Vignette Overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 40%, rgba(8, 6, 4, 0.8) 100%)",
        }}
      />

      {/* Ambient Orange Glows — soft radial gradients (zero expensive CSS blur filters) */}
      <div
        className="animate-ambient-1 absolute -top-44 -left-24 h-[460px] w-[460px] sm:h-[680px] sm:w-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,123,0,0.20) 0%, rgba(244,123,0,0.07) 42%, transparent 70%)",
        }}
      />

      <div
        className="animate-ambient-2 absolute top-1/3 -right-24 h-[480px] w-[480px] sm:h-[720px] sm:w-[720px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,177,59,0.14) 0%, rgba(255,177,59,0.05) 42%, transparent 70%)",
        }}
      />

      <div
        className="animate-ambient-3 hidden sm:block absolute -bottom-44 left-1/3 h-[640px] w-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,123,0,0.14) 0%, rgba(244,123,0,0.04) 45%, transparent 70%)",
        }}
      />

      {/* Light Rays */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] opacity-15"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 160deg, rgba(244, 123, 0, 0.3) 180deg, transparent 200deg)",
        }}
      />

      {/* Optimized Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffb13b 1px, transparent 1px),
            linear-gradient(to bottom, #ffb13b 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
