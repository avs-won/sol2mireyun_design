"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReduced } from "@/drafts/v7/lib/motion";

/**
 * 성장의 획 — 로고의 청록색 '2'를 붓결로 풀어 그린 캔버스.
 * 가운데 선(정규화 좌표)을 따라 가는 선 수십 가닥이 비틀리며 흐르고, 처음 한 번 왼쪽에서 오른쪽 위로 써진다.
 * 마우스를 가까이 대면 결이 벌어지고, 화면 밖에서는 멈추며, 동작 줄이기 환경에서는 완성된 한 장면만 그린다.
 */
type Preset = "hero" | "page";
type Pt = [number, number];

const SHAPES: Record<Preset, { wide: Pt[]; narrow: Pt[]; strands: number; body: number }> = {
  hero: {
    wide: [
      [0.474, 0.665],
      [0.503, 0.56],
      [0.55, 0.525],
      [0.594, 0.615],
      [0.63, 0.75],
      [0.69, 0.835],
      [0.77, 0.76],
      [0.85, 0.6],
      [0.92, 0.41],
      [1.0, 0.21],
      [1.1, -0.02],
    ],
    narrow: [
      [0.03, 0.56],
      [0.11, 0.36],
      [0.2, 0.4],
      [0.25, 0.62],
      [0.31, 0.84],
      [0.41, 0.86],
      [0.53, 0.68],
      [0.69, 0.48],
      [0.86, 0.28],
      [1.1, 0.02],
    ],
    strands: 84,
    body: 0.056,
  },
  page: {
    wide: [
      [0.5, 1.12],
      [0.585, 0.93],
      [0.68, 0.86],
      [0.78, 0.7],
      [0.88, 0.42],
      [0.98, 0.2],
      [1.1, 0],
    ],
    narrow: [
      [-0.05, 0.86],
      [0.18, 0.72],
      [0.4, 0.76],
      [0.62, 0.62],
      [0.84, 0.34],
      [1.1, 0.02],
    ],
    strands: 72,
    body: 0.056,
  },
};

const SAMPLES = 132;

/** 이웃 값과 여러 번 평균해 꺾임을 없앤다 — 굽은 안쪽에서 결이 접혀 엉키지 않게 한다 */
function soften(v: Float32Array, passes: number) {
  for (let n = 0; n < passes; n++) {
    let prev = v[0];
    for (let i = 1; i < v.length - 1; i++) {
      const cur = v[i];
      v[i] = prev * 0.25 + cur * 0.5 + v[i + 1] * 0.25;
      prev = cur;
    }
  }
}

/** 캣멀롬 곡선을 고르게 잘라 좌표와 법선을 만든다 */
function centerline(pts: Pt[], w: number, h: number) {
  const x = new Float32Array(SAMPLES);
  const y = new Float32Array(SAMPLES);
  const nx = new Float32Array(SAMPLES);
  const ny = new Float32Array(SAMPLES);
  const seg = pts.length - 1;
  const at = (i: number) => pts[Math.max(0, Math.min(seg, i))];
  for (let i = 0; i < SAMPLES; i++) {
    const g = (i / (SAMPLES - 1)) * seg;
    const k = Math.min(seg - 1, Math.floor(g));
    const t = g - k;
    const [p0, p1, p2, p3] = [at(k - 1), at(k), at(k + 1), at(k + 2)];
    const f = (a: number, b: number, c: number, d: number) =>
      0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    x[i] = f(p0[0], p1[0], p2[0], p3[0]) * w;
    y[i] = f(p0[1], p1[1], p2[1], p3[1]) * h;
  }
  soften(x, 28);
  soften(y, 28);
  for (let i = 0; i < SAMPLES; i++) {
    const a = Math.max(0, i - 1);
    const b = Math.min(SAMPLES - 1, i + 1);
    const dx = x[b] - x[a];
    const dy = y[b] - y[a];
    const len = Math.hypot(dx, dy) || 1;
    nx[i] = -dy / len;
    ny[i] = dx / len;
  }
  soften(nx, 60);
  soften(ny, 60);
  return { x, y, nx, ny };
}

export default function StrokeField({ preset = "hero", className = "" }: { preset?: Preset; className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    const reduced = prefersReduced();
    const shape = SHAPES[preset];
    let W = 0;
    let H = 0;
    let line = centerline(shape.wide, 1, 1);
    let grad: CanvasGradient | string = "#1e2a5e";
    let strands = shape.strands;
    let body = 0;
    const pointer = { x: -9999, y: -9999, k: 0 };
    let visible = true;
    let time = 0;
    let progress = reduced ? 1 : 0;
    let frame = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const narrow = W < 760;
      line = centerline(narrow ? shape.narrow : shape.wide, W, H);
      strands = narrow ? Math.round(shape.strands * 0.62) : shape.strands;
      body = narrow ? Math.min(W, 620) * shape.body * 1.35 : Math.min(W, 1720) * shape.body;
      const g = c.createLinearGradient(line.x[0], 0, W, 0);
      g.addColorStop(0, "#1e2a5e");
      g.addColorStop(0.34, "#2349a0");
      g.addColorStop(0.62, "#157cab");
      g.addColorStop(1, "#12aebf");
      grad = g;
      draw();
    };

    /** 가닥 u(-1…1)가 위치 i에서 가운데 선으로부터 떨어진 거리 */
    const offset = (i: number, u: number) => {
      const t = i / (SAMPLES - 1);
      const swell = 0.3 + 0.55 * t + 0.35 * t * t;
      const twist = 0.35 + t * 4.1 + Math.sin(time * 0.22) * 0.5;
      return body * swell * (u * Math.cos(twist) + 0.42 * Math.sin(u * 2.1 + twist * 1.15) + 0.05 * Math.sin(t * 13 + u * 4 + time * 0.7));
    };

    function draw() {
      if (!c || !W) return;
      c.clearRect(0, 0, W, H);
      c.strokeStyle = grad;
      c.lineCap = "round";
      c.lineJoin = "round";
      // 마우스 둘레의 결을 부드럽게 벌린다 — 가운데와 가장자리에서 0이 되는 곡선이라 선이 꺾이지 않는다
      const reach = body * 3.4;
      const push = body * 1.15 * pointer.k;
      for (let j = 0; j < strands; j++) {
        const u = (j / (strands - 1)) * 2 - 1;
        // 가닥마다 조금씩 늦게 도착해 붓끝처럼 갈라진다
        const lag = 0.12 * Math.abs(Math.sin(j * 12.9898));
        const end = Math.min(1, Math.max(0, progress * (1 + 0.12) - lag));
        const last = Math.floor(end * (SAMPLES - 1));
        if (last < 2) continue;
        const grain = 0.5 + 0.5 * Math.sin(j * 7.13);
        c.globalAlpha = 0.16 + 0.5 * grain;
        c.lineWidth = 0.7 + 1.15 * grain;
        c.beginPath();
        for (let i = 0; i <= last; i++) {
          const o = offset(i, u);
          let px = line.x[i] + line.nx[i] * o;
          let py = line.y[i] + line.ny[i] * o;
          if (push > 0.5) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < reach * reach) {
              const f = ((1 - d2 / (reach * reach)) ** 2 * push) / reach;
              px += dx * f;
              py += dy * f;
            }
          }
          if (i === 0) c.moveTo(px, py);
          else c.lineTo(px, py);
        }
        c.stroke();
      }

      // 결을 따라 오르는 빛 — 기술이 성장 쪽으로 흐른다
      if (!reduced && progress > 0.98) {
        c.globalAlpha = 1;
        for (let k = 0; k < 7; k++) {
          const t = (time * (0.05 + (k % 3) * 0.012) + k * 0.143) % 1;
          const f = t * (SAMPLES - 1);
          const i = Math.floor(f);
          if (i >= SAMPLES - 1) continue;
          const u = Math.sin(k * 5.7) * 0.8;
          const a = f - i;
          const o0 = offset(i, u);
          const o1 = offset(i + 1, u);
          const px = (line.x[i] + line.nx[i] * o0) * (1 - a) + (line.x[i + 1] + line.nx[i + 1] * o1) * a;
          const py = (line.y[i] + line.ny[i] * o0) * (1 - a) + (line.y[i + 1] + line.ny[i + 1] * o1) * a;
          c.fillStyle = "#ffffff";
          c.beginPath();
          c.arc(px, py, 4.2, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = "#12aebf";
          c.beginPath();
          c.arc(px, py, 2.6, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.globalAlpha = 1;
    }

    const tick = (_t: number, delta: number) => {
      if (!visible) return;
      time += Math.min(delta, 60) / 1000;
      frame++;
      // 다 그려진 뒤 손대지 않을 때는 절반만 그려 부담을 줄인다
      if (progress >= 1 && pointer.k < 0.02 && frame % 2) return;
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    if (reduced) return () => ro.disconnect();

    const state = { p: 0 };
    const intro = gsap.to(state, { p: 1, duration: 2.3, ease: "power2.inOut", delay: 0.25, onUpdate: () => void (progress = state.p) });
    gsap.ticker.add(tick);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const kTo = gsap.quickTo(pointer, "k", { duration: 0.7, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      kTo(pointer.y > -40 && pointer.y < r.height + 40 ? 1 : 0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      ro.disconnect();
      io.disconnect();
      intro.kill();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
    };
  }, [preset]);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
