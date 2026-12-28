"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import { businesses, type Locale } from "@/drafts/v7/content/businesses";
import { heroContent, navContent } from "@/drafts/v7/content/group";
import { gsap, prefersReduced, SplitText } from "@/drafts/v7/lib/motion";
import EnterArrow from "../EnterArrow";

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
 * - 배경 영상 위에 슬로건과 소개, 아래에 계열사로 들어가는 큰 입구 3개(법인 색 판 + 흰색 버튼, 새 탭)
 * - 첫 화면에서 누를 곳은 이 입구 3개뿐이다. 스크롤만 시키는 버튼은 두지 않는다(2026-12 회의 의견).
 */
export default function Hero({ locale, onVideoReady }: Props) {
  const t = heroContent[locale];
  const nav = navContent[locale];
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
      className="relative flex min-h-[max(100dvh,600px)] flex-col lg:min-h-[max(100dvh,680px)] justify-between overflow-hidden bg-obsidian text-white"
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
      <div className="v7-container relative z-10 my-auto pt-7">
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
            className={`mt-6 max-w-[58ch] text-[clamp(15px,1.2vw,18px)] font-normal leading-[1.76] text-white/82 ${
              // 낮은 휴대폰 화면에서는 계열사 입구 3개가 첫 화면에 다 보이는 것을 먼저 챙긴다
              locale === "en" ? "max-md:[@media(max-height:760px)]:hidden" : "max-md:[@media(max-height:630px)]:hidden"
            }`}
          >
            {t.sub}
          </p>

        </div>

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
              className="absolute right-[var(--gutter)] top-[18px] inline-flex size-10 items-center justify-center rounded-full border border-white/35 bg-black/25 text-white/85 backdrop-blur-xs transition-colors hover:border-white hover:text-white lg:bottom-0 lg:top-auto"
            >
              <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true">
                {isPaused ? (
                  <path d="M2.5 1.8l7.5 4.2-7.5 4.2V1.8z" />
                ) : (
                  <path d="M2.2 2h2.4v8H2.2zM7.4 2h2.4v8H7.4z" />
                )}
              </svg>
            </button>
      </div>

      {/* 계열사 입구 — 넓은 화면은 가로 3칸, 휴대폰은 세로 3줄 */}
      <nav aria-label={t.entitiesHeading} data-v7-hero-fade className="relative z-10 pb-[76px] pt-6 sm:pb-[88px]">
        <ul className="v7-container grid gap-1.5 md:grid-cols-3 md:gap-2">
          {businesses.map((biz) => (
            <li key={biz.slug}>
              <a
                href={asset(`${basePrefix}/${biz.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ "--accent-color": biz.theme.accent } as CSSProperties}
                className="v7-door flex h-full items-center justify-between gap-4 py-2.5 pl-5 pr-2.5 md:flex-col md:items-stretch md:gap-5 md:p-5 lg:p-6"
              >
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-semibold leading-[1.4] text-white/85 md:text-[15px] lg:text-[16px]">
                    {biz.roleTag[locale]}
                  </span>
                  <span className="mt-0.5 block text-[18.5px] font-bold leading-[1.25] tracking-[-0.035em] md:mt-1 md:text-[clamp(18px,1.9vw,28px)]">
                    {biz.shortName[locale]}
                  </span>
                </span>
                <span className="v7-enter size-12 shrink-0 justify-center md:h-14 md:w-auto md:justify-between md:gap-2 md:px-4 md:text-[16px] md:whitespace-nowrap lg:px-5 lg:text-[18px]">
                  <span className="sr-only md:not-sr-only">{nav.openSite}</span>
                  <EnterArrow />
                </span>
                <span className="sr-only">({nav.newTabHint})</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
