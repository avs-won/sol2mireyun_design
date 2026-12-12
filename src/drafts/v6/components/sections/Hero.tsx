"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v6/content/businesses";
import { heroContent } from "@/drafts/v6/content/group";
import { gsap, prefersReduced } from "@/drafts/v6/lib/motion";

type Props = {
  locale: Locale;
};

/**
 * 섹션 1 — 그룹 대표 영상 & 브랜드 메시지 (100dvh 풀스크린 · 와이드 캔버스)
 * - 빛과 그림자 배경 영상 + 슬로건 + 단일 CTA만 남긴 심플 구성
 * - 3사업 인덱스 바·SCROLL 표시는 Businesses 섹션과 중복되어 제거 (2026-12-08)
 */
export default function Hero({ locale }: Props) {
  const t = heroContent[locale];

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

    // 하이드레이션 전에 canplay/playing 이벤트가 이미 지나갔을 수 있으므로
    // play() 성공 시점에 한 번 더 표시 상태를 맞춘다.
    const p = v0.play();
    if (p && typeof p.then === "function") {
      p.then(() => setVideoReady(true)).catch(() => {});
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

  const videoSrc = asset("/v5/hero-bg.webm");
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
            <source src={videoSrc} type="video/webm" />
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

      {/* 메인 히어로 콘텐츠: 슬로건 · 한 줄 소개 · 단일 CTA */}
      <div className="v6-wrap relative z-10 my-auto pb-24 pt-8">
        <div className="max-w-[960px]">
          <h1
            className={`font-bold text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.4)] ${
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
            className="mt-7 max-w-[52ch] text-[clamp(16px,1.35vw,19.5px)] font-normal leading-[1.76] text-white/84"
          >
            {t.sub}
          </p>

          <div data-v6-hero-fade className="mt-10">
            <a
              href="#businesses"
              className="inline-flex h-12 items-center gap-3 bg-white px-7 text-[14.5px] font-bold text-navy transition-colors hover:bg-bronze-light"
            >
              <span>{t.cta}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* 배경 영상 재생/일시정지 (접근성 컨트롤 · 우측 하단 미니멀 배치) */}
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
        className="absolute bottom-24 right-[var(--gutter)] z-10 inline-flex size-10 items-center justify-center border border-white/30 bg-black/25 text-white/80 backdrop-blur-xs transition-colors hover:border-white hover:text-white"
      >
        {isPaused ? (
          <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" aria-hidden="true">
            <path d="M4.2 2.8l9 5.2-9 5.2V2.8z" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" aria-hidden="true">
            <rect x="3.5" y="3" width="3" height="10" />
            <rect x="9.5" y="3" width="3" height="10" />
          </svg>
        )}
      </button>
    </section>
  );
}
