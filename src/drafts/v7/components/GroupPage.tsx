"use client";

import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/drafts/v7/content/businesses";
import IntroPreloader from "./IntroPreloader";
import Header from "./Header";
import Hero from "./sections/Hero";
import Businesses from "./sections/Businesses";
import KineticStatement from "./sections/KineticStatement";
import Process from "./sections/Process";
import Values from "./sections/Values";
import Footer from "./sections/Footer";

type Props = {
  locale: Locale;
};

/**
 * 미래연 그룹 대표 홈페이지 (v7 — Flagship Corporate Group Gateway)
 * 5대 그룹사(기흥·한화·두산·LG·코오롱) 벤치마킹 + AE급 키네틱 타이포그래피:
 * - IntroPreloader: 최초 진입 1회 WebM 첫 프레임 연동 AE 시네마 커튼 프리로더
 * 1. Hero (100dvh 풀블리드 WebM) — SplitText 리빌 · 계열사 입구 3개
 * 2. Businesses — 한화식 3열 스태거드 포토 컬럼 + 고유 컬러(딥그린·딥블루·버건디) & 라인 아이콘
 * 3. Philosophy — 한화식 매트 블랙 캔버스 + AE 블러 라이트 스윕 매니페스토 + 밑줄형 3축 순환 탭
 * 3-1. Process — 연결된 원 6개로 단계별 담당 법인·업무 페이지를 잇는 도식 · 전문가/협력 네트워크
 * 4. Values — LG식 마침표 헤딩 + AE 1px 라인 드로잉 2×2 + 대외 지정 공신력 스트립
 * Footer(#contact) — 라이트 스톤 일반 문의 · 패밀리 사이트 · 공식 채널 통합
 */
export default function GroupPage({ locale }: Props) {
  const [videoReady, setVideoReady] = useState(false);

  const handleVideoReady = useCallback(() => {
    setVideoReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <IntroPreloader locale={locale} videoReady={videoReady} />
      <Header locale={locale} />
      <main id="main">
        <Hero locale={locale} onVideoReady={handleVideoReady} />
        <Businesses locale={locale} />
        <KineticStatement locale={locale} />
        <Process locale={locale} />
        <Values locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
