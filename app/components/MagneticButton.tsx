"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

type MagneticButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export default function MagneticButton({
  href,
  children,
  className = "",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 160, damping: 14, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 160, damping: 14, mass: 0.1 });

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: springX, y: springY }} whileHover={{ scale: 1.03 }}>
      <Link
        ref={buttonRef}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className={`inline-flex items-center justify-center rounded-full border border-violet-300/65 bg-gradient-to-r from-[#22134a] via-[#5b2ca9] to-[#2d8de3] px-6 py-3 font-semibold text-white shadow-[0_0_20px_rgba(122,78,247,0.46)] transition duration-300 hover:shadow-[0_0_42px_rgba(133,92,255,0.92)] ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
