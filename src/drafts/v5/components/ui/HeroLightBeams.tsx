"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

const BEAM_PATHS = [
  "M -120 140 C 260 220, 560 40, 1020 180 C 1320 270, 1520 120, 1720 40",
  "M -80 340 C 340 240, 620 420, 1080 280 C 1380 190, 1560 310, 1740 220",
  "M 180 -60 C 440 220, 740 310, 1140 520 C 1360 640, 1540 760, 1720 880",
  "M 520 -80 C 780 180, 980 360, 1280 560 C 1460 680, 1600 780, 1760 920",
  "M -140 620 C 280 520, 640 660, 1060 510 C 1380 390, 1560 490, 1760 360",
];

/**
 * Aceternity UI의 Background Beams + Spotlight 패턴을 결합한 움직이는 빛 배경.
 * - 대각선으로 천천히 유영하는 태양 광원 스포트라이트
 * - SVG 경로를 따라 끊임없이 흐르는 샴페인 골드 빛줄기(motion.linearGradient)
 * - 마우스 포인터에 은은하게 반응하는 인터랙티브 광휘
 */
export default function HeroLightBeams() {
  const mouseX = useMotionValue(1050);
  const mouseY = useMotionValue(360);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24 });

  const cursorGlow = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, rgba(212, 180, 117, 0.14), rgba(212, 180, 117, 0.03) 45%, transparent 72%)`;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. 천천히 숨 쉬며 대각선으로 이동하는 골드 광원 스포트라이트 */}
      <div
        className="v5-light-drift absolute -right-[8%] -top-[18%] h-[78vh] w-[62vw] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(237, 214, 167, 0.24), rgba(212, 180, 117, 0.09) 48%, transparent 74%)",
        }}
      />

      {/* 2. 대각선 빛줄기(Background Beams) SVG 애니메이션 */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full opacity-75"
      >
        <defs>
          {BEAM_PATHS.map((_, i) => (
            <motion.linearGradient
              key={i}
              id={`v5-beam-grad-${i}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: "-20%", y1: "-10%", x2: "0%", y2: "10%" }}
              animate={{ x1: ["0%", "100%"], y1: ["0%", "85%"], x2: ["18%", "118%"], y2: ["18%", "103%"] }}
              transition={{
                duration: 7.5 + i * 1.8,
                repeat: Infinity,
                repeatType: "loop",
                ease: "linear",
                delay: i * 1.1,
              }}
            >
              <stop offset="0%" stopColor="#d4b475" stopOpacity="0" />
              <stop offset="45%" stopColor="#edd6a7" stopOpacity="0.55" />
              <stop offset="65%" stopColor="#fff6e0" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#d4b475" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>

        {/* 미세 정적 궤적 */}
        {BEAM_PATHS.map((d, i) => (
          <path key={`base-${i}`} d={d} fill="none" stroke="rgba(237, 214, 167, 0.06)" strokeWidth="1" />
        ))}

        {/* 흐르는 빛 빔 */}
        {BEAM_PATHS.map((d, i) => (
          <path
            key={`beam-${i}`}
            d={d}
            fill="none"
            stroke={`url(#v5-beam-grad-${i})`}
            strokeWidth={i % 2 === 0 ? "1.6" : "1.15"}
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* 3. 마우스 커서를 따라 부드럽게 반응하는 인터랙티브 광휘 */}
      <motion.div className="absolute inset-0" style={{ background: cursorGlow }} />
    </div>
  );
}
