"use client";

import { useEffect } from "react";
import type { Locale } from "@/drafts/v6/content/businesses";
import Header from "./Header";
import SectionRail from "./SectionRail";
import Hero from "./sections/Hero";
import Businesses from "./sections/Businesses";
import KineticStatement from "./sections/KineticStatement";
import Values from "./sections/Values";
import News from "./sections/News";
import Channels from "./sections/Channels";
import Footer from "./sections/Footer";

type Props = {
  locale: Locale;
};

/**
 * 미래연 그룹 대표 홈페이지 (v6 — Wide Architectural Corporate Gateway)
 * 초린·아벵 피드백 반영 6대 순수 그룹 섹션 순서:
 * 1. Hero (100dvh) — 그룹 대표 영상 & 브랜드 메시지
 * 2. Businesses — 세 사업 소개(이름·짧은 설명·키워드) 및 독립 홈페이지 연결 (메인 콘텐츠)
 * 3. Philosophy — 스크롤 반응형 매니페스토 & 그룹 철학·미션·비전
 * 4. Values — 와이드 1×4 공통 가치·경쟁력 + 1줄 공신력 스트립
 * 5. News — 초간결 4행 주요 소식 리스트
 * 6. Channels & Inset Footer — 사업별 홈페이지·SNS 연결 + 간략 일반 문의
 */
export default function GroupPage({ locale }: Props) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <Header locale={locale} />
      <SectionRail locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <Businesses locale={locale} />
        <KineticStatement locale={locale} />
        <Values locale={locale} />
        <News locale={locale} />
        <Channels locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
