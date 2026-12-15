"use client";

import { useState } from "react";
import type { Locale } from "../i18n";
import { lenses, mapIntro, type LensKey } from "../content/practice";

/**
 * 특허맵 4가지 관점 — 탭을 바꾸면 오른쪽 '도면'이 해당 분석 모양으로 다시 그려진다.
 * 그래프는 분석 방식을 설명하는 도식이며 실제 데이터가 아니다(수치 · 눈금 없음).
 */
function LensFigure({ k }: { k: LensKey }) {
  const common = "ip-fade-in block h-auto w-full";
  if (k === "macro") {
    const bars = [0.25, 0.35, 0.3, 0.5, 0.62, 0.58, 0.8, 0.94];
    return (
      <svg key={k} viewBox="0 0 320 200" className={common} aria-hidden="true">
        <path d="M24 176H304M24 20V176" stroke="#bccbc4" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={38 + i * 33}
            y={176 - h * 146}
            width="20"
            height={h * 146}
            fill={i > 5 ? "#12543f" : "#7fd6b3"}
            style={{ transformOrigin: "center bottom", animation: `ip-grow 900ms ${i * 70}ms cubic-bezier(0.19,1,0.22,1) both` }}
          />
        ))}
        <path d="M48 140 L81 126 L114 132 L147 104 L180 86 L213 92 L246 58 L279 36" fill="none" stroke="#0f1f19" strokeWidth="1.6" strokeDasharray="4 4" />
      </svg>
    );
  }
  if (k === "micro") {
    const filled = new Set(["0-0", "0-1", "0-2", "1-0", "1-1", "2-0", "2-2", "3-0", "3-1", "1-3", "4-0", "0-4", "2-1"]);
    const gap = new Set(["2-3", "3-3", "4-2"]);
    return (
      <svg key={k} viewBox="0 0 320 200" className={common} aria-hidden="true">
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => {
            const id = `${r}-${c}`;
            const isGap = gap.has(id);
            return (
              <rect
                key={id}
                x={70 + c * 38}
                y={12 + r * 37}
                width="30"
                height="30"
                fill={filled.has(id) ? "#12543f" : isGap ? "#d9f1e7" : "#f3f6f4"}
                stroke={isGap ? "#12543f" : "#dde6e1"}
                strokeDasharray={isGap ? "3 3" : undefined}
                style={{ animation: `ip-pop 500ms ${(r + c) * 50}ms cubic-bezier(0.19,1,0.22,1) both` }}
              />
            );
          }),
        )}
        <circle cx="203" cy="138" r="26" fill="none" stroke="#b8945a" strokeWidth="1.6" style={{ animation: "ip-pop 700ms 600ms both" }} />
      </svg>
    );
  }
  if (k === "tower") {
    const towers = [
      { x: 52, h: 0.42, c: "#7fd6b3" },
      { x: 112, h: 0.78, c: "#12543f" },
      { x: 172, h: 0.56, c: "#7fd6b3" },
      { x: 232, h: 0.92, c: "#0b3a2b" },
    ];
    return (
      <svg key={k} viewBox="0 0 320 200" className={common} aria-hidden="true">
        <path d="M24 176H304" stroke="#bccbc4" />
        {towers.map((t, i) => (
          <g key={i} style={{ transformOrigin: `0 176px`, animation: `ip-grow 900ms ${i * 110}ms cubic-bezier(0.19,1,0.22,1) both` }}>
            <rect x={t.x} y={176 - t.h * 150} width="38" height={t.h * 150} fill={t.c} />
            {Array.from({ length: Math.floor(t.h * 6) }).map((_, j) => (
              <path key={j} d={`M${t.x} ${176 - (j + 1) * 22}h38`} stroke="#ffffff" strokeOpacity="0.5" />
            ))}
          </g>
        ))}
        <path d="M40 150 C 100 120, 150 120, 190 92 S 270 40, 296 30" fill="none" stroke="#b8945a" strokeWidth="2" style={{ strokeDasharray: 400, animation: "ip-dash 1.4s 300ms ease both" }} />
      </svg>
    );
  }
  return (
    <svg key={k} viewBox="0 0 320 200" className={common} aria-hidden="true">
      <circle cx="160" cy="100" r="84" fill="none" stroke="#dde6e1" />
      <circle cx="160" cy="100" r="56" fill="none" stroke="#dde6e1" />
      <circle cx="160" cy="100" r="28" fill="none" stroke="#dde6e1" />
      <path d="M160 16V184M76 100H244" stroke="#dde6e1" />
      <g style={{ transformOrigin: "160px 100px", animation: "ip-sweep 4s linear infinite" }}>
        <path d="M160 100 L160 16 A84 84 0 0 1 219 40 Z" fill="#7fd6b3" fillOpacity="0.35" />
        <path d="M160 100 L160 16" stroke="#12543f" strokeWidth="1.6" />
      </g>
      {[
        [196, 62],
        [118, 70],
        [204, 140],
        [132, 150],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={i === 0 ? "#b8945a" : "#12543f"} style={{ animation: `ip-pop 600ms ${300 + i * 200}ms both` }} />
      ))}
      <text x="246" y="186" fontSize="11" fill="#5d6e67">
        +18M
      </text>
    </svg>
  );
}

export default function MapLens({ locale }: { locale: Locale }) {
  const items = lenses[locale];
  const intro = mapIntro[locale];
  const [k, setK] = useState<LensKey>("macro");
  const cur = items.find((i) => i.key === k)!;

  return (
    <div className="grid overflow-hidden rounded-[28px] border border-line bg-paper lg:grid-cols-12">
      <div className="border-b border-line p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
        <p className="text-[20px] font-extrabold tracking-[-0.035em] text-ink">{intro.title}</p>
        <p className="mt-2.5 text-[15px] leading-[1.75] text-ink-soft">{intro.body}</p>
        <div role="tablist" aria-label={intro.title} className="mt-6 grid grid-cols-2 gap-2">
          {items.map((it) => (
            <button
              key={it.key}
              type="button"
              role="tab"
              id={`lens-tab-${it.key}`}
              aria-selected={k === it.key}
              aria-controls="lens-panel"
              onClick={() => setK(it.key)}
              className={`rounded-2xl border px-4 py-3 text-left transition-colors ${
                k === it.key ? "border-forest bg-forest text-white" : "border-line-strong text-ink hover:border-forest"
              }`}
            >
              <span className="block text-[15px] font-extrabold tracking-[-0.03em]">{it.name}</span>
              <span className={`tabular-nums mt-0.5 block text-[11.5px] ${k === it.key ? "text-mint" : "text-ink-mute"}`}>{it.short}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-[13px] font-bold text-ink-mute">{intro.usesLabel}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {intro.uses.map((u) => (
            <li key={u} className="rounded-full bg-mist px-2.5 py-1 text-[13px] font-semibold text-ink-soft">
              {u}
            </li>
          ))}
        </ul>
      </div>
      <div id="lens-panel" role="tabpanel" aria-labelledby={`lens-tab-${k}`} className="bg-mist flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
        <div className="mx-auto w-full max-w-[520px]">
          <LensFigure k={k} />
        </div>
        <div key={k} className="ip-fade-in border-t border-line-strong pt-4">
          <p className="text-[15px] font-extrabold text-forest">{cur.name}</p>
          <p className="mt-1.5 max-w-[62ch] text-[15px] leading-[1.75] text-ink-soft">{cur.desc}</p>
        </div>
      </div>
    </div>
  );
}
