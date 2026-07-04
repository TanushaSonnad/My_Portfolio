import React, { useRef, useState, MouseEvent } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  key?: React.Key;
}

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 77, 0, 0.15)",
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div className="relative group/glow-wrapper overflow-visible h-full w-full">
      {/* External Magic Backlight Glow - Bleeds outside the card boundary for a beautiful halo effect */}
      <div 
        className="pointer-events-none absolute -inset-4 transition-opacity duration-500 rounded-none blur-2xl z-0"
        style={{
          opacity: opacity * 0.7,
          background: `radial-gradient(180px circle at ${position.x + 16}px ${position.y + 16}px, rgba(255, 77, 0, 0.25), transparent 75%)`,
        }}
      />

      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`group relative overflow-hidden bg-gradient-to-br from-[#121212] to-[#0D0D0D] border border-[rgba(229,229,229,0.06)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(255,77,0,0.3)] hover:border-[#FF4D00]/50 z-10 ${className}`}
        {...props}
      >
        {/* Outer Glowing Border Spotlight */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-500 z-10"
          style={{
            opacity,
            background: `radial-gradient(240px circle at ${position.x}px ${position.y}px, rgba(255, 77, 0, 0.55), transparent 70%)`,
          }}
        />

        {/* Inner Mask to reveal 1px border gap */}
        <div className="absolute inset-[1px] bg-[#121212]/96 group-hover:bg-[#121212]/92 z-10 transition-colors duration-500" />

        {/* Soft Inner Ambient Spotlight */}
        <div
          className="pointer-events-none absolute inset-[1px] transition-opacity duration-500 z-20"
          style={{
            opacity,
            background: `radial-gradient(300px circle at ${position.x}px ${position.y}px, rgba(255, 77, 0, 0.12), transparent 85%)`,
          }}
        />

        {/* Subtle white highlight tracking the mouse */}
        <div
          className="pointer-events-none absolute inset-[1px] transition-opacity duration-500 z-20"
          style={{
            opacity,
            background: `radial-gradient(140px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.04), transparent 70%)`,
          }}
        />

        {/* Card Content */}
        <div className="relative z-30 h-full w-full">
          {children}
        </div>
      </div>
    </div>
  );
}
