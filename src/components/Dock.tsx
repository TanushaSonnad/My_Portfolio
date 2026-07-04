import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface DockProps {
  items: DockItem[];
  activeSection: string;
  className?: string;
}

export default function Dock({ items, activeSection, className = "" }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`flex h-14 items-end gap-3 bg-[#121212]/90 border border-[rgba(229,229,229,0.1)] px-3 pb-2 rounded-2xl backdrop-blur-md shadow-2xl ${className}`}
    >
      {items.map((item) => (
        <DockIcon
          key={item.id}
          mouseX={mouseX}
          active={activeSection === item.id}
          icon={item.icon}
          label={item.label}
          onClick={item.onClick}
        />
      ))}
    </motion.div>
  );
}

function DockIcon({
  mouseX,
  icon,
  label,
  onClick,
  active,
}: {
  key?: React.Key;
  mouseX: any;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  // Calculate distance to cursor
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Map distance to width and height (magnification effect)
  const sizeTransform = useTransform(distance, [-150, 0, 150], [40, 56, 40]);

  // Apply smooth springs
  const size = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 180,
    damping: 15,
  });

  return (
    <div className="relative group flex items-center justify-center">
      <motion.button
        ref={ref}
        onClick={onClick}
        style={{ width: size, height: size }}
        className={`relative flex items-center justify-center rounded-xl border transition-all duration-300 ${
          active
            ? "bg-[#FF4D00] border-[#FF4D00] text-white shadow-[0_0_15px_rgba(255,77,0,0.4)]"
            : "bg-[#181818]/85 border-[rgba(229,229,229,0.1)] text-stone-300 hover:bg-[#202020] hover:text-white hover:border-[#FF4D00]"
        }`}
      >
        <div className="flex h-5 w-5 items-center justify-center">
          {icon}
        </div>

        {/* Active Underline Dot */}
        {active && (
          <span className="absolute bottom-1 w-1.5 h-1.5 bg-white rounded-full" />
        )}
      </motion.button>

      {/* Tooltip */}
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none whitespace-nowrap bg-[#121212] border border-[rgba(229,229,229,0.15)] text-white text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded shadow-lg z-50">
        {label}
      </span>
    </div>
  );
}
