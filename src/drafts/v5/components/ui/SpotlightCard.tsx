"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

type Props = {
  children: ReactNode;
  glowColor?: string;
  borderGlow?: string;
  className?: string;
};

/**
 * Aceternity UI Card Spotlight 패턴:
 * 마우스 커서를 따라 카드 표면과 테두리에 지정 컬러 빛이 부드럽게 반응합니다.
 */
export default function SpotlightCard({
  children,
  glowColor = "rgba(212, 180, 117, 0.16)",
  borderGlow = "rgba(212, 180, 117, 0.42)",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const surfaceGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 75%)`;
  const rimGlow = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, ${borderGlow}, transparent 72%)`;

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function onMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* 커서 반응 테두리 광택 */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: rimGlow }}
      />
      {/* 커서 반응 내부 스포트라이트 */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: surfaceGlow }}
      />
      <div className="relative z-20 flex h-full flex-col">{children}</div>
    </div>
  );
}
