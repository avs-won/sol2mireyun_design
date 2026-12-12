"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { heroContent } from "@/drafts/v5/content/group";
import { gsap, prefersReduced } from "@/drafts/v5/lib/motion";
import HeroLightBeams from "@/drafts/v5/components/ui/HeroLightBeams";

type Props = {
  locale: Locale;
};

/**
 * 풀스크린 시네마틱 히어로:
 * - A/B 듀얼 비디오 교차 디졸브(Crossfade Loop): 짧은 영상도 끝과 시작이 뚝 끊기지 않고 무한 자연 재생
 * - 재생/일시정지 컨트롤 + 저모션(prefers-reduced-motion) 포스터 폴백
 * - 우측 요소 제거 → 배경 영상과 핵심 메시지에 온전히 몰입하는 구도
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

      // 크로스페이드(1.6s) 완료 후 이전 트랙 정지 및 초기화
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

    const startInitial = () => {
      // 하이드레이션 전에 canplay/playing 이벤트가 이미 지나갔을 수 있으므로
      // play() 성공 시점에 한 번 더 표시 상태를 맞춘다.
      const p = v0.play();
      if (p && typeof p.then === "function") {
        p.then(() => setVideoReady(true)).catch(() => {
          // 자동재생 제한 시 포스터 이미지 유지
        });
      }
    };

    startInitial();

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
        "[data-hero-line]",
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.13,
          ease: "power4.out",
          delay: 0.12,
        },
      );

      gsap.fromTo(
        "[data-hero-fade]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.42,
        },
      );

      if (bgRef.current && rootRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          scale: 1.07,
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
    <section ref={rootRef} id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-bg">
      {/* 풀블리드 A/B 크로스페이드 비디오 배경 + 포스터 폴백 */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0">
        <Image
          src={posterSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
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

        {/* 시네마틱 가독성 비네팅: 영상을 과하게 덮지 않고 빛과 움직임을 살림 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07090f]/78 via-[#07090f]/32 to-[#07090f]/12"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07090f]/92 via-[#07090f]/18 to-[#07090f]/38"
        />
      </div>

      {/* 은은한 커서 광휘 및 빛줄기 레이어 */}
      <HeroLightBeams />

      {/* 메인 히어로 콘텐츠: 배경 영상과 메시지에 온전히 집중 */}
      <div className="v5-wrap relative z-10 flex flex-1 flex-col justify-end pb-20 pt-32 sm:pb-24">
        <div className="max-w-[820px]">
          <div data-hero-fade className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 backdrop-blur-md">
            <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_#d4b475]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold tracking-[0.02em] text-accent-soft">
              {locale === "ko" ? "SOL2 MIREYUN GROUP · 미래연 그룹" : "SOL2 MIREYUN GROUP"}
            </span>
          </div>

          <h1
            className={`font-bold tracking-[-0.038em] text-fg drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] ${
              locale === "en"
                ? "text-[clamp(34px,4.5vw,66px)] leading-[1.12]"
                : "v5-hero-title"
            }`}
          >
            {t.lines.map((line, i) => (
              <span key={i} className="v5-line-mask">
                <span
                  data-hero-line
                  className={`block ${i === t.lines.length - 1 ? "text-accent-soft" : "text-fg"}`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-6 max-w-[52ch] text-[clamp(15.5px,1.45vw,19px)] leading-[1.72] text-white/85 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {t.sub}
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#affiliates"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-fg px-7 text-[15px] font-bold text-bg shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              {t.ctaPrimary}
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#connect"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-black/30 px-7 text-[15px] font-semibold text-fg backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-black/45 hover:text-accent-soft"
            >
              {t.ctaSecondary}
            </a>

            {/* 배경 영상 재생/일시정지 컨트롤 */}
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
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 backdrop-blur-md transition-colors hover:border-white/50 hover:text-white"
            >
              {isPaused ? (
                <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                  <path d="M4.2 2.8l9 5.2-9 5.2V2.8z" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                  <rect x="3.5" y="3" width="3" height="10" rx="0.8" />
                  <rect x="9.5" y="3" width="3" height="10" rx="0.8" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* 하단 스크롤 인디케이터 */}
        <div className="mt-10 hidden items-center justify-between border-t border-white/10 pt-5 text-[12px] text-white/55 sm:flex">
          <span>
            {locale === "ko"
              ? "태양처럼 빛나도록, 그림자처럼 늘 곁에서"
              : "So you shine like the Sun, always beside you like a Shadow"}
          </span>
          <a
            href="#affiliates"
            aria-label={t.scrollLabel}
            className="group inline-flex items-center gap-3 text-white/70 transition-colors hover:text-white"
          >
            <span>{t.scrollLabel}</span>
            <span className="relative block h-5 w-[1.5px] overflow-hidden bg-white/25">
              <span className="v5-scroll-beam absolute inset-x-0 top-0 h-1/2 bg-accent-soft" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
