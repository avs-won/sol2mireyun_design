"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/env";
import { prefersReduced } from "@/drafts/v7/lib/motion";
import type { Locale } from "../i18n";
import { targets, type TargetId } from "../content/programs";

/**
 * 꿈의 원 — 기존 사이트 "Our Business · Target" 원형 도식(청소년 · 취약계층 · 기업체 · 학부모)을 인터랙티브로 재해석
 * - 원 조각(마우스) 또는 오른쪽 탭 버튼(키보드 · 스크린리더)으로 대상을 고른다.
 * - 화면에 보이는 동안, 사용자가 건드리기 전까지 천천히 자동 순환한다.
 */
const C = 200;
const R_OUT = 182;
const R_IN = 112;
const GAP = 3;

/** 각도 0 = 3시 방향, 시계 방향 (SVG 좌표) */
const segAngles: Record<TargetId, [number, number]> = {
  youth: [180, 270],
  vulnerable: [270, 360],
  parents: [0, 90],
  corporate: [90, 180],
};

function polar(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)] as const;
}

function sector(a0: number, a1: number) {
  const s = a0 + GAP;
  const e = a1 - GAP;
  const [x0, y0] = polar(R_OUT, s);
  const [x1, y1] = polar(R_OUT, e);
  const [x2, y2] = polar(R_IN, e);
  const [x3, y3] = polar(R_IN, s);
  return `M${x0} ${y0} A${R_OUT} ${R_OUT} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${R_IN} ${R_IN} 0 0 0 ${x3} ${y3} Z`;
}

export default function DreamCircle({ locale, hint }: { locale: Locale; hint: string }) {
  const [active, setActive] = useState<TargetId>("youth");
  const [hover, setHover] = useState<TargetId | null>(null);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || prefersReduced()) return;
    const id = window.setInterval(() => {
      setActive((cur) => {
        const i = targets.findIndex((t) => t.id === cur);
        return targets[(i + 1) % targets.length].id;
      });
    }, 4200);
    return () => window.clearInterval(id);
  }, [auto, inView]);

  const pick = (id: TargetId) => {
    setAuto(false);
    setActive(id);
  };

  const focus = hover ?? active;

  return (
    <div ref={rootRef} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* 원 */}
      <div className="relative mx-auto w-full max-w-[520px] lg:col-span-6">
        <svg viewBox="0 0 400 400" className="w-full overflow-visible" role="img" aria-label={hint}>
          <circle
            cx={C}
            cy={C}
            r={196}
            fill="none"
            stroke="#d6c1c0"
            strokeDasharray="2 7"
            className="dr-badge origin-center"
            style={{ transformOrigin: "200px 200px" }}
          />
          {targets.map((t) => {
            const [a0, a1] = segAngles[t.id];
            const mid = ((a0 + a1) / 2) * (Math.PI / 180);
            const isActive = t.id === active;
            const isFocus = t.id === focus;
            const push = isActive ? 10 : isFocus ? 5 : 0;
            const [lx, ly] = polar((R_OUT + R_IN) / 2, (a0 + a1) / 2);
            return (
              <g
                key={t.id}
                className="dr-ring-seg"
                style={{ transform: `translate(${Math.cos(mid) * push}px, ${Math.sin(mid) * push}px)` }}
                onMouseEnter={() => setHover(t.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => pick(t.id)}
                aria-hidden="true"
              >
                <path
                  d={sector(a0, a1)}
                  fill={isActive ? "#862642" : isFocus ? "#e8a0b2" : "#ecd3d5"}
                  style={{ transition: "fill 400ms cubic-bezier(0.22,1,0.36,1)" }}
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={locale === "ko" ? 17 : 13}
                  fontWeight={800}
                  letterSpacing="-0.04em"
                  fill={isActive ? "#ffffff" : "#5e1a2f"}
                  style={{ transition: "fill 400ms", pointerEvents: "none" }}
                >
                  {locale === "en" && t.id === "vulnerable" ? "Vulnerable" : t.label[locale]}
                </text>
              </g>
            );
          })}
          {/* 가운데: 고른 대상의 사진이 원 안에서 바뀜 */}
          <defs>
            <clipPath id="dr-circle-photo">
              <circle cx={C} cy={C} r={R_IN - 12} />
            </clipPath>
          </defs>
          <circle cx={C} cy={C} r={R_IN - 12} fill="#ecd3d5" />
          <g clipPath="url(#dr-circle-photo)">
            {targets.map((t) => (
              <image
                key={t.id}
                href={asset(t.image)}
                x={C - (R_IN - 12)}
                y={C - (R_IN - 12)}
                width={(R_IN - 12) * 2}
                height={(R_IN - 12) * 2}
                preserveAspectRatio="xMidYMid slice"
                style={{ opacity: t.id === focus ? 1 : 0, transition: "opacity 600ms cubic-bezier(0.22,1,0.36,1)" }}
              />
            ))}
          </g>
          <circle cx={C} cy={C} r={R_IN - 12} fill="none" stroke="#ffffff" strokeWidth="4" />
        </svg>
        <p className="mt-2 text-center text-[13px] font-semibold text-ink-mute">{hint}</p>
      </div>

      {/* 대상 탭 + 프로그램 */}
      <div className="lg:col-span-6">
        <div role="tablist" aria-label={hint} className="flex flex-wrap gap-2">
          {targets.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`dr-tab-${t.id}`}
              aria-selected={t.id === active}
              aria-controls="dr-target-panel"
              onClick={() => pick(t.id)}
              onMouseEnter={() => setHover(t.id)}
              onMouseLeave={() => setHover(null)}
              className={`h-11 rounded-full border px-5 text-[14.5px] font-bold transition-colors duration-300 ${
                t.id === active
                  ? "border-wine bg-wine text-white"
                  : "border-line-strong text-ink hover:border-wine hover:text-wine"
              }`}
            >
              {t.label[locale]}
            </button>
          ))}
        </div>

        {/* 네 패널을 한 칸에 겹쳐 두어 높이가 항상 가장 긴 패널에 맞춰짐 → 자동 순환해도 아래 레이아웃이 흔들리지 않음 */}
        <div className="mt-8 grid">
          {targets.map((tg) => {
            const on = tg.id === active;
            return (
              <div
                key={tg.id}
                id={on ? "dr-target-panel" : undefined}
                role={on ? "tabpanel" : undefined}
                aria-labelledby={on ? `dr-tab-${tg.id}` : undefined}
                aria-hidden={!on}
                className={`[grid-area:1/1] ${on ? "dr-fade-in" : "invisible opacity-0"}`}
              >
                <TargetPanel target={tg} locale={locale} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TargetPanel({ target, locale }: { target: (typeof targets)[number]; locale: Locale }) {
  return (
    <>
      <p className="text-[clamp(22px,2.2vw,30px)] font-extrabold leading-[1.35] tracking-[-0.04em] text-ink">
        {target.summary[locale]}
      </p>
      <ul className="mt-7 divide-y divide-line border-y border-line">
        {target.programs.map((p, i) => (
          <li key={p.name.ko} className="grid grid-cols-[44px_1fr] items-baseline gap-2 py-5">
            <span className="text-[15px] font-extrabold tabular-nums text-wine">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-[17.5px] font-bold tracking-[-0.03em] text-ink">{p.name[locale]}</p>
              <p className="mt-1 text-[15px] leading-[1.65] text-ink-soft">{p.desc[locale]}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
