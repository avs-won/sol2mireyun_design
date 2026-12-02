"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v6/content/businesses";
import { heroContent } from "@/drafts/v6/content/group";
import { gsap, prefersReduced } from "@/drafts/v6/lib/motion";

type Props = {
  locale: Locale;
};

/**
 * 섹션 1 — 그룹 대표 영상 & 브랜드 메시지 (100dvh 풀스크린 · 와이드 캔버스)
 * - 브라우저 세로 높이에 상단부터 하단까지 정확히 꽉 차는 100dvh 구조
 * - Pretendard 단일 서체의 굵기·크기 위계 + A/B 심리스 크로스페이드 배경 영상
 */
export default function Hero({ locale }: Props) {
  const t = heroContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";

  const rootRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([null, null]);
  const activeTrackRef = useRef<0 | 1>(0);
  const switchingRef = useRef(false);
  const pausedRef = useRef(false);

  const [activeTrack, setActiveTrack] = useState<0 | 1>(0);
  const [videoReady, setVideoReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const triggerCrossfade = useCallback((fromIdx: 0 | 1) => {
    if (switchingRef.current || pausedRef.current) return;
    const nextIdx: 0 | 1 = fromIdx === 0 ? 1 : 0;
    const nextVideo = videoRefs.current[nextIdx];
    if (!nextVideo) return;

    switchingRef.current = true;
    nextVideo.currentTime = 0;

    const startNext = () => {
      activeTrackRef.current = nextIdx;
      setActiveTrack(nextIdx);
      setVideoReady(true);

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
  }, []);

  useEffect(() => {
    const v0 = videoRefs.current[0];
    const v1 = videoRefs.current[1];
    if (!v0 || !v1) return;

    if (prefersReduced()) {
      v0.pause();
      v1.pause();
      pausedRef.current = true;
      setIsPaused(true);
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
  }, [triggerCrossfade]);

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
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-v6-hero-line]",
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.92,
          stagger: 0.11,
          ease: "power4.out",
          delay: 0.08,
        },
      );

      gsap.fromTo(
        "[data-v6-hero-fade]",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.24,
        },
      );

      if (bgRef.current && rootRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [locale]);

  const videoSrc = asset("/v5/hero-bg.mp4");
  const posterSrc = asset("/v5/hero-sol.jpg");

  return (
    <section
      ref={rootRef}
      id="top"
      data-rail-theme="dark"
      className="relative flex h-[100dvh] min-h-[680px] flex-col justify-between overflow-hidden bg-navy text-white"
    >
      {/* 풀블리드 A/B 크로스페이드 비디오 배경 + 포스터 폴백 */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0">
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
            preload={idx === 0 ? "auto" : "metadata"}
            poster={posterSrc}
            onCanPlay={() => {
              if (idx === 0) setVideoReady(true);
            }}
            onPlaying={() => setVideoReady(true)}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1600ms] ease-in-out ${
              videoReady && activeTrack === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ))}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b1220]/82 via-[#0b1220]/34 to-[#0b1220]/14"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/88 via-transparent to-[#0b1220]/36"
        />
      </div>

      {/* 상단 헤더 공간 */}
      <div className="h-[var(--header-h)] shrink-0" aria-hidden="true" />

      {/* 메인 히어로 콘텐츠: 와이드 폭에서 영상과 메시지에 온전히 집중 */}
      <div className="v6-wrap relative z-10 my-auto py-8">
        <div className="max-w-[960px]">
          <div data-v6-hero-fade className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-bronze-light" aria-hidden="true" />
            <span className="text-[12px] font-bold tracking-[0.18em] text-bronze-light">{t.eyebrow}</span>
          </div>

          <h1
            className={`mt-5 font-bold text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.4)] ${
              locale === "en"
                ? "text-[clamp(34px,4.5vw,70px)] leading-[1.12] tracking-[-0.032em]"
                : "v6-hero-display"
            }`}
          >
            {t.lines.map((line, i) => (
              <span key={i} className="v6-line-mask">
                <span data-v6-hero-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            data-v6-hero-fade
            className="mt-6 max-w-[58ch] text-[clamp(16px,1.35vw,19.5px)] font-normal leading-[1.76] text-white/84"
          >
            {t.sub}
          </p>

          <div data-v6-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#businesses"
              className="inline-flex h-12 items-center gap-3 bg-white px-7 text-[14.5px] font-bold text-navy transition-colors hover:bg-bronze-light"
            >
              <span>{t.ctaPrimary}</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#philosophy"
              className="inline-flex h-12 items-center gap-2 border border-white/40 bg-black/20 px-7 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-navy"
            >
              <span>{t.ctaSecondary}</span>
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
              className="inline-flex size-12 items-center justify-center border border-white/30 bg-black/25 text-white/85 backdrop-blur-xs transition-colors hover:border-white hover:text-white"
            >
              {isPaused ? (
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                  <path d="M4.2 2.8l9 5.2-9 5.2V2.8z" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                  <rect x="3.5" y="3" width="3" height="10" />
                  <rect x="9.5" y="3" width="3" height="10" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 최하단: 3사업 수평 인덱스 바 (단일 Pretendard, 하단 시안 스위처와 충분한 간격 확보) */}
      <div className="relative z-10 border-t border-white/16 bg-[#0b1220]/58 backdrop-blur-xs">
        <div className="v6-wrap flex items-center justify-between gap-6 pb-16 pt-4 sm:pb-16">
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-8">
            {businesses.map((biz) => (
              <a
                key={biz.slug}
                href={asset(`${basePrefix}/${biz.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 border-t border-white/28 pt-3 text-left transition-colors hover:border-bronze-light"
              >
                <div className="min-w-0">
                  <span className="block text-[12px] font-medium tabular-nums text-white/60">
                    {biz.stepNo} · {biz.pillarLabel[locale]}
                  </span>
                  <span className="mt-1 block truncate text-[15px] font-bold tracking-[-0.02em] text-white/95 group-hover:text-white">
                    {biz.shortName[locale]}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="text-[14px] font-medium text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-bronze-light"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>

          <a
            href="#businesses"
            className="hidden shrink-0 items-center gap-2.5 pl-6 text-[11.5px] font-bold tracking-[0.18em] text-white/70 hover:text-white xl:inline-flex"
          >
            <span>{t.scrollLabel}</span>
            <span className="relative block h-5 w-px overflow-hidden bg-white/30">
              <span className="v6-scroll-beam absolute inset-x-0 top-0 h-1/2 bg-bronze-light" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
