"use client";

import { useState } from "react";
import type { DetailBlock } from "@/drafts/v7/content/details";

type GradesBlock = Extract<DetailBlock, { type: "grades" }>;

/** 등급별 투자 강도(막대 높이) — 원본 자료의 S→C 관리 강도를 시각화한 상대값 */
const intensity: Record<string, number> = { S: 1, A: 0.74, B: 0.46, C: 0.22 };

/**
 * S · A · B · C 등급 보드 — 데스크톱: 가로로 놓인 네 패널 중 고른 패널이 넓어지며 내용이 펼쳐짐(아코디언)
 * 모바일: 세로 아코디언. 키보드 탭 이동 · aria-expanded 지원.
 */
export default function GradeBoard({ block }: { block: GradesBlock }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-2 lg:h-[460px] lg:flex-row">
      {block.items.map((g, i) => {
        const open = active === i;
        const id = `grade-${g.grade}`;
        return (
          <div
            key={g.grade}
            className={`relative overflow-hidden rounded-[24px] border transition-[flex-grow,background-color,border-color] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] lg:min-w-0 ${
              open ? "border-forest bg-forest text-white lg:grow-[3.2]" : "border-line bg-paper text-ink hover:bg-mist lg:grow"
            } lg:basis-0`}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setActive(i)}
              onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
              className={`flex w-full items-center gap-5 p-6 text-left lg:h-full lg:flex-col lg:items-start ${open ? "lg:justify-start" : "lg:justify-between"}`}
            >
              <span className="flex w-full items-start justify-between gap-4">
                <span className={`text-[64px] font-black leading-[0.9] tracking-[-0.06em] lg:text-[88px] ${open ? "text-mint" : "text-forest"}`}>
                  {g.grade}
                </span>
                {/* 관리 강도 막대 */}
                <span aria-hidden="true" className="hidden h-[88px] w-2 items-end bg-current/10 lg:flex">
                  <span
                    className={`block w-full transition-[height] duration-700 ${open ? "bg-mint" : "bg-forest/50"}`}
                    style={{ height: `${intensity[g.grade] * 100}%` }}
                  />
                </span>
              </span>
              <span className="min-w-0">
                <span className="block text-[18px] font-extrabold leading-snug tracking-[-0.035em]">{g.name}</span>
              </span>
            </button>
            <div
              id={id}
              role="region"
              aria-label={`${g.grade} — ${g.name}`}
              hidden={!open}
              className="ip-fade-in px-6 pb-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[210px] lg:overflow-y-auto"
            >
              <dl className="space-y-4 lg:max-w-[60ch] lg:border-l lg:border-white/20 lg:pl-6">
                {g.points.map((p) => (
                  <div key={p.label}>
                    <dt className="text-[13px] font-bold text-mint">{p.label}</dt>
                    <dd className="mt-1 text-[15px] leading-[1.7] text-white/85">{p.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        );
      })}
    </div>
  );
}
