import React from "react";

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export default function ShinyText({ text, disabled = false, speed = 5, className = "" }: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`text-transparent bg-clip-text inline-block bg-gradient-to-r from-stone-400 via-white to-stone-400 bg-[length:200%_auto] ${className}`}
      style={{
        backgroundImage: disabled
          ? "none"
          : "linear-gradient(120deg, rgba(229, 229, 229, 0.4) 40%, rgba(255, 255, 255, 0.9) 50%, rgba(229, 229, 229, 0.4) 60%)",
        backgroundSize: "200% 100%",
        animation: disabled ? "none" : `shine ${animationDuration} linear infinite`,
      }}
    >
      {text}
    </span>
  );
}
