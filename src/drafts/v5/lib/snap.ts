"use client";

import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";

const SNAP_CONFIG = {
  duration: 0.95,
  gestureGap: 180,
  keyboard: true,
} as const;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** #vision 섹션 상단 좌표 계산 */
function getVisionTop(lenis: Lenis): number | null {
  const vision = document.getElementById("vision");
  if (!vision) return null;
  return Math.round(vision.getBoundingClientRect().top + lenis.scroll);
}

/**
 * Hero(#top) ↔ 그룹 철학(#vision) 구간에만 적용되는 선택적 스크롤 스냅.
 * - Hero에서 아래로 굴리면 #vision 상단에 부드럽게 안착
 * - #vision 상단에서 위로 굴리면 Hero(#top)로 부드럽게 복귀
 * - #vision 이후 아래쪽 섹션(#affiliates ~ footer)은 자유 스크롤 유지
 * - 모바일(1024px 미만) 및 모달/드로어 내부 스크롤은 건드리지 않음
 */
export function createV5Snap() {
  let lenis: Lenis | null = null;
  let animating = false;
  let lastTime = 0;
  let lastAbs = 0;
  let safety = 0;

  const isDialogOpen = () => document.body.style.overflow === "hidden";

  const snapTo = (target: number) => {
    if (!lenis || animating) return;
    animating = true;
    const done = () => {
      animating = false;
      window.clearTimeout(safety);
    };
    safety = window.setTimeout(done, SNAP_CONFIG.duration * 1000 + 350);
    lenis.scrollTo(target, {
      duration: SNAP_CONFIG.duration,
      easing: easeInOutCubic,
      lock: true,
      force: true,
      onComplete: done,
    });
  };

  /**
   * 현재 스크롤 위치와 방향(dir: 1=아래, -1=위)이 Hero ↔ Vision 스냅 구간인지 판정.
   * 스냅 대상 좌표를 반환하거나, 자유 스크롤을 허용할 경우 null 반환.
   */
  const resolveSnapTarget = (dir: number): number | null => {
    if (!lenis) return null;
    const visionTop = getVisionTop(lenis);
    if (visionTop === null || visionTop <= 40) return null;

    const cur = lenis.scroll;
    // 아래로 스크롤: Hero 구간(0 ~ visionTop 직전)에 있을 때만 #vision으로 스냅
    if (dir > 0 && cur < visionTop - 24) {
      return visionTop;
    }
    // 위로 스크롤: #vision 상단 부근(0 초과 ~ visionTop + 36)에 있을 때만 Hero(0)로 스냅
    if (dir < 0 && cur > 16 && cur <= visionTop + 36) {
      return 0;
    }
    // 그 외(#vision 아래로 내려갈 때, 또는 하단 섹션에서 위로 올라올 때)는 자유 스크롤
    return null;
  };

  const virtualScroll = ({ deltaY, event }: VirtualScrollData) => {
    if (!lenis || event.type !== "wheel" || event.ctrlKey || lenis.isStopped || isDialogOpen()) return true;
    if (window.innerWidth < 1024) return true;
    if (event.composedPath().some((n) => n instanceof HTMLElement && n.hasAttribute("data-lenis-prevent"))) return true;

    const dir = Math.sign(deltaY);
    if (dir === 0) return true;

    // 이미 스냅 애니메이션 중이면 추가 휠 입력 흡수
    if (animating) {
      if (event.cancelable) event.preventDefault();
      return false;
    }

    const target = resolveSnapTarget(dir);
    if (target === null) {
      // 자유 스크롤 구간
      return true;
    }

    if (event.cancelable) event.preventDefault();
    const now = performance.now();
    const gap = now - lastTime;
    const abs = Math.abs(deltaY);
    lastTime = now;
    if (abs < 2) return false;

    const fresh = gap > SNAP_CONFIG.gestureGap || (abs > lastAbs * 1.5 && abs > 20);
    lastAbs = abs;
    if (fresh) snapTo(target);
    return false;
  };

  const onKey = (e: KeyboardEvent) => {
    if (!SNAP_CONFIG.keyboard || !lenis || lenis.isStopped || isDialogOpen() || e.defaultPrevented) return;
    if (window.innerWidth < 1024 || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;

    let dir = 0;
    if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) dir = 1;
    else if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) dir = -1;
    if (!dir) return;

    const target = resolveSnapTarget(dir);
    if (target === null) return;

    e.preventDefault();
    snapTo(target);
  };

  return {
    virtualScroll,
    attach(l: Lenis) {
      lenis = l;
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.clearTimeout(safety);
        lenis = null;
      };
    },
  };
}
