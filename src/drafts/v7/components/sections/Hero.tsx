"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v7/content/businesses";
import { heroContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced, SplitText } from "@/drafts/v7/lib/motion";

type Props = {
  locale: Locale;
  onVideoReady?: () => void;
};

const HERO_VIDEO_SOURCES: Array<{ src: string; type: string }> = [
  { src: "/v5/hero-bg.webm", type: "video/webm" },
];
const HERO_POSTER = "/v5/hero-sol.jpg";

/**
 * 섹션 1 — 풀블리드 100dvh WebM 시네마틱 그룹 본사 Hero (v7)
 * - 한화(풀스크린 영상 · 철학) × 기흥(1그룹-N계열사 즉시 인지) × Richemont(하단 3단 직각 보더 퀵 바) × Novo Holdings(한 줄 법인 실체 정의)
 * - 방문 후 3초 안에 "미래연 그룹 본사"와 산하 3개 독립 법인(특허법률사무소 · 주식회사 · 사단법인)의 실체를 완벽히 인식
 * - GSAP SplitText 문자 마스크 리빌 + 듀얼 슬롯 롤링 CTA + 직각(0px) 지주사 버튼 문법
 */
export default function Hero({ locale, onVideoReady }: Props) {
  const t = heroContent[locale];
  const basePrefix = locale === "en" ? "/v7/en" : "/v7";

  const rootRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const videoRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([null, null]);
  const activeTrackRef = useRef<0 | 1>(0);
  const switchingRef = useRef(false);
  const pausedRef = useRef(false);
  const readyNotifiedRef = useRef(false);

  const [activeTrack, setActiveTrack] = useState<0 | 1>(0);
  const [videoReady, setVideoReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const markReady = useCallback(() => {
    setVideoReady(true);
    if (!readyNotifiedRef.current) {
      readyNotifiedRef.current = true;
      onVideoReady?.();
    }
  }, [onVideoReady]);

  const triggerCrossfade = useCallback(
    (fromIdx: 0 | 1) => {
      if (switchingRef.current || pausedRef.current) return;
      const nextIdx: 0 | 1 = fromIdx === 0 ? 1 : 0;
      const nextVideo = videoRefs.current[nextIdx];
      if (!nextVideo) return;

      switchingRef.current = true;
      nextVideo.currentTime = 0;

      const startNext = () => {
        activeTrackRef.current = nextIdx;
        setActiveTrack(nextIdx);
        markReady();

        window.setTimeout(() => {
          const prevVideo = videoRefs.current[fromIdx];
          if (prevVideo && activeTrackRef.current !== fromIdx) {
            prevVideo.pause();
            prevVideo.currentTime = 0;
          }
          switchingRef.current = false;
        }, 1700);
      };

      const p = nextVideo.play();
      if (p && typeof p.then === "function") {
        p.then(startNext).catch(() => {
          switchingRef.current = false;
        });
      } else {
        startNext();
      }
    },
    [markReady],
  );

  useEffect(() => {
    const v0 = videoRefs.current[0];
    const v1 = videoRefs.current[1];
    if (!v0 || !v1) return;

    if (prefersReduced()) {
      v0.pause();
      v1.pause();
      pausedRef.current = true;
      setIsPaused(true);
      markReady();
      return;
    }

    const p = v0.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }

    const makeTimeHandler = (idx: 0 | 1) => () => {
      if (activeTrackRef.current !== idx || switchingRef.current || pausedRef.current) return;
      const vid = videoRefs.current[idx];
      if (!vid || !Number.isFinite(vid.duration) || vid.duration <= 0) return;

      const fadeWindow = Math.min(1.8, Math.max(0.9, vid.duration * 0.28));
      if (vid.currentTime >= vid.duration - fadeWindow) {
        triggerCrossfade(idx);
      }
    };

    const makeEndedHandler = (idx: 0 | 1) => () => {
      if (activeTrackRef.current === idx && !pausedRef.current) {
        switchingRef.current = false;
        triggerCrossfade(idx);
      }
    };

    const onTime0 = makeTimeHandler(0);
    const onTime1 = makeTimeHandler(1);
    const onEnd0 = makeEndedHandler(0);
    const onEnd1 = makeEndedHandler(1);

    v0.addEventListener("timeupdate", onTime0);
    v1.addEventListener("timeupdate", onTime1);
    v0.addEventListener("ended", onEnd0);
    v1.addEventListener("ended", onEnd1);

    return () => {
      v0.removeEventListener("timeupdate", onTime0);
      v1.removeEventListener("timeupdate", onTime1);
      v0.removeEventListener("ended", onEnd0);
      v1.removeEventListener("ended", onEnd1);
    };
  }, [triggerCrossfade, markReady]);

  const togglePlayback = () => {
    const activeVid = videoRefs.current[activeTrackRef.current];
    const otherVid = videoRefs.current[activeTrackRef.current === 0 ? 1 : 0];
    if (!activeVid) return;

    if (pausedRef.current) {
      pausedRef.current = false;
      setIsPaused(false);
      activeVid.play().catch(() => {});
    } else {
      pausedRef.current = true;
      setIsPaused(true);
      activeVid.pause();
      otherVid?.pause();
    }
  };

  useEffect(() => {
    if (prefersReduced() || !rootRef.current) return;

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.07 },
          { scale: 1, duration: 1.5, ease: "power3.out" },
        );

        gsap.to(bgRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (headingRef.current) {
        split = new SplitText(headingRef.current, {
          type: "words,chars",
          wordsClass: "inline-block",
        });

        gsap.fromTo(
          split.chars,
          { yPercent: 115, opacity: 0, rotateZ: 1.8 },
          {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.85,
            stagger: 0.02,
            ease: "power4.out",
            delay: 0.1,
          },
        );
      }

      gsap.fromTo(
        "[data-v7-hero-fade]",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.76,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.3,
        },
      );
    }, rootRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [locale]);

  const posterSrc = asset(HERO_POSTER);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex h-[100dvh] min-h-[680px] flex-col justify-between overflow-hidden bg-obsidian text-white"
    >
      {/* 풀블리드 A/B 크로스페이드 WebM 배경 영상 */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <Image src={posterSrc} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        {[0, 1].map((idx) => (
          <video
            key={idx}
            ref={(el) => {
              videoRefs.current[idx as 0 | 1] = el;
            }}
            autoPlay={idx === 0}
            muted
            playsInline
            preload={idx === 0 ? "auto" : "none"}
            poster={posterSrc}
            onLoadedData={() => {
              if (idx === 0) markReady();
            }}
            onCanPlay={() => {
              if (idx === 0) markReady();
            }}
            onPlaying={markReady}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1600ms] ease-in-out ${
              videoReady && activeTrack === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            {HERO_VIDEO_SOURCES.map((source) => (
              <source key={source.src} src={asset(source.src)} type={source.type} />
            ))}
          </video>
        ))}

        {/* 시네마틱 가독성 스크림 (중립 차콜) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d1014]/82 via-[#0d1014]/42 to-[#0d1014]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d1014]/88 via-transparent to-[#0d1014]/42"
        />
      </div>

      {/* 상단 헤더 여백 */}
      <div className="h-[var(--header-h)] shrink-0" aria-hidden="true" />

      {/* 메인 히어로 카피 — 지주사 정체성 선언 + 시그니처 슬로건 + 0px 직각 CTA */}
      <div className="v7-container relative z-10 my-auto pt-4">
        <div className="max-w-[940px]">
          <p
            data-v7-hero-fade
            className="text-[13px] font-semibold tracking-[0.04em] text-white/75 sm:text-[14px]"
          >
            {t.identityLine}
          </p>

          <h1
            ref={headingRef}
            className={`mt-4 font-bold text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.45)] ${
              locale === "en"
                ? "text-[clamp(32px,4.3vw,66px)] leading-[1.13] tracking-[-0.034em]"
                : "v7-hero-display"
            }`}
          >
            {t.lines.map((line, i) => (
              <span key={i} className="v7-line-mask">
                {line}
              </span>
            ))}
          </h1>

          <p
            data-v7-hero-fade
            className="mt-6 max-w-[58ch] text-[clamp(15px,1.2vw,18px)] font-normal leading-[1.76] text-white/82"
          >
            {t.sub}
          </p>

          <div data-v7-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
            {/* Exor · Richemont 식 0px 직각 솔리드 CTA + AE 롤링 텍스트 */}
            <a
              href="#businesses"
              className="group inline-flex h-12 items-center gap-3 bg-white px-7 text-[14px] font-bold text-ink transition-colors hover:bg-stone-deep"
            >
              <span className="v7-roll">
                <span className="v7-roll-track">
                  <span className="v7-roll-copy">{t.cta}</span>
                  <span aria-hidden="true" className="v7-roll-clone">
                    {t.cta}
                  </span>
                </span>
              </span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={
                isPaused
                  ? locale === "ko"
                    ? "배경 영상 재생"
                    : "Play background video"
                  : locale === "ko"
                    ? "배경 영상 일시정지"
                    : "Pause background video"
              }
              className="inline-flex h-12 items-center gap-2 border border-white/30 bg-black/25 px-4 text-[12.5px] font-medium text-white/85 backdrop-blur-xs transition-colors hover:border-white hover:text-white"
            >
              {isPaused ? (
                <>
                  <svg viewBox="0 0 12 12" width="9" height="9" fill="currentColor" aria-hidden="true">
                    <path d="M2.5 1.8l7.5 4.2-7.5 4.2V1.8z" />
                  </svg>
                  <span>{locale === "ko" ? "재생" : "Play"}</span>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 12 12" width="9" height="9" fill="currentColor" aria-hidden="true">
                    <rect x="2.2" y="2" width="2.4" height="8" />
                    <rect x="7.4" y="2" width="2.4" height="8" />
                  </svg>
                  <span>{locale === "ko" ? "일시정지" : "Pause"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 하단 Richemont × 기흥식 1px 직각 3단 독립 법인 엔트리 바 — 3초 안에 3개 법인 실체와 역할 인지 */}
      <nav
        aria-label={t.entitiesHeading}
        data-v7-hero-fade
        className="relative z-10 border-t border-white/18 bg-[#0d1014]/55 pb-[74px] backdrop-blur-md sm:pb-[76px]"
      >
        <div className="v7-container grid grid-cols-3 divide-x divide-white/15">
          {businesses.map((biz) => (
            <a
              key={biz.slug}
              href={asset(`${basePrefix}/${biz.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between gap-1 px-3 py-4 first:pl-0 last:pr-0 transition-colors hover:bg-white/[0.06] sm:flex-row sm:items-center sm:px-6 sm:py-5"
            >
              {/* 상단 2px 법인 시그니처 컬러 라인 (호버 시 좌→우 확장) */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-[0.28] transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: biz.theme.bright }}
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 text-[10.5px] font-bold leading-tight sm:text-[12px]">
                  <span style={{ color: biz.theme.bright }}>{biz.roleTag[locale]}</span>
                  <span className="hidden text-white/45 md:inline">· {biz.entityType[locale]}</span>
                </div>
                <span className="mt-1 block text-[11.5px] font-bold leading-snug text-white sm:truncate sm:text-[15.5px]">
                  {biz.shortName[locale]}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="hidden shrink-0 text-[14px] font-semibold text-white/65 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white sm:inline"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}
