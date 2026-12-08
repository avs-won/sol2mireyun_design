"use client";

import { useEffect } from "react";
import type { Locale } from "@/drafts/v6/content/businesses";
import Header from "./Header";
import Hero from "./sections/Hero";
import Businesses from "./sections/Businesses";
import KineticStatement from "./sections/KineticStatement";
import Values from "./sections/Values";
import News from "./sections/News";
import Footer from "./sections/Footer";

type Props = {
  locale: Locale;
};

/**
 * 미래연 그룹 대표 홈페이지 (v6 — Wide Architectural Corporate Gateway · 심플화 2026-12-08)
 * 5개 섹션 + 문의 흡수 푸터:
 * 1. Hero (100dvh) — 빛과 그림자 영상 · 슬로건 · 단일 CTA
 * 2. Businesses — 세 사업 Edge-to-Edge 파노라마 (3사업이 노출되는 유일한 메인 영역)
 * 3. Philosophy — 스크롤 반응형 문장 + 미션 · 비전 (페이지 유일한 웜스톤 밴드)
 * 4. Values — 공통 경쟁력 1×4 + 대외 지정 스트립
 * 5. News — 주요 소식 3행
 * Footer(#contact) — 그룹 일반 문의 + 한 줄 패밀리 사이트
 */
export default function GroupPage({ locale }: Props) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <Header locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <Businesses locale={locale} />
        <KineticStatement locale={locale} />
        <Values locale={locale} />
        <News locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
