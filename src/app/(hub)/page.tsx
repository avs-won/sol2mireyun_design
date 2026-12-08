import Image from "next/image";
import { asset } from "@/lib/env";
import { drafts, type DraftId } from "@/lib/drafts";
import { site } from "@/content/site";

/** 시안별 미니 미리보기 — 실제 화면 캡처 대신 각 시안의 색 · 형태 문법을 축약해 그린다 */
function Thumb({ id }: { id: DraftId }) {
  if (id === "v7")
    return (
      <div className="relative grid h-full grid-cols-12 overflow-hidden bg-[#ffffff]">
        {/* 좌측: 100dvh 풀블리드 WebM Hero + Richemont식 3단 직각 법인 엔트리 */}
        <div className="relative col-span-6 overflow-hidden bg-[#101419]">
          <Image src={asset("/v5/hero-sol.jpg")} alt="" fill sizes="(max-width: 1024px) 60vw, 32vw" className="object-cover object-center opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1014]/88 via-[#0d1014]/28 to-[#0d1014]/40" />
          <div className="absolute inset-x-4 bottom-9 space-y-1.5">
            <div className="h-2.5 w-28 bg-[#ffffff]" />
            <div className="h-2.5 w-24 bg-[#ffffff]/80" />
          </div>
          <div className="absolute inset-x-0 bottom-0 grid h-6 grid-cols-3 divide-x divide-white/15 border-t border-white/20 bg-[#0d1014]/65">
            <span className="border-t-2 border-[#56c29b]" />
            <span className="border-t-2 border-[#6eb2e6]" />
            <span className="border-t-2 border-[#e58ca4]" />
          </div>
        </div>
        {/* 우측: 순백 1px 직각 3단 독립 법인 아키텍처 컬럼 */}
        <div className="col-span-6 grid grid-cols-3 divide-x divide-[#e2e1dd] bg-[#ffffff] p-3">
          <div className="flex flex-col px-1.5">
            <div className="mb-1.5 h-1.5 w-4/5 bg-[#12543f]" />
            <div className="relative h-20 bg-[#101419]">
              <Image src={asset("/v7/biz-ip.jpg")} alt="" fill sizes="12vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#12543f]" />
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full bg-[#111315]" />
              <div className="h-1 w-3/4 bg-[#646972]/50" />
            </div>
          </div>
          <div className="flex flex-col px-1.5">
            <div className="mb-1.5 h-1.5 w-4/5 bg-[#0d4a7a]" />
            <div className="relative h-20 bg-[#101419]">
              <Image src={asset("/v7/biz-biz.jpg")} alt="" fill sizes="12vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0d4a7a]" />
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full bg-[#111315]" />
              <div className="h-1 w-3/4 bg-[#646972]/50" />
            </div>
          </div>
          <div className="flex flex-col px-1.5">
            <div className="mb-1.5 h-1.5 w-4/5 bg-[#862642]" />
            <div className="relative h-20 bg-[#101419]">
              <Image src={asset("/v7/biz-dream.jpg")} alt="" fill sizes="12vw" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#862642]" />
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full bg-[#111315]" />
              <div className="h-1 w-3/4 bg-[#646972]/50" />
            </div>
          </div>
        </div>
      </div>
    );
  if (id === "v6")
    return (
      <div className="relative grid h-full grid-cols-12 overflow-hidden bg-[#080a10]">
        {/* 좌측: 시네마틱 다크 Hero & 3사업 쇼케이스 */}
        <div className="relative col-span-7 overflow-hidden">
          <Image src={asset("/v5/hero-sol.jpg")} alt="" fill sizes="(max-width: 1024px) 60vw, 35vw" className="object-cover object-center opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080a10]/85 via-[#080a10]/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
            <div className="h-1.5 w-10 rounded-full bg-[#c9a66b]" />
            <div className="h-3 w-28 rounded-sm bg-[#f5f4f0]" />
            <div className="h-3 w-24 rounded-sm bg-[#e6cca0]" />
            <div className="flex gap-1.5 pt-2">
              <span className="h-1.5 w-8 rounded-full bg-[#278a65]" />
              <span className="h-1.5 w-5 rounded-full bg-[#3278cf]" />
              <span className="h-1.5 w-5 rounded-full bg-[#c74f78]" />
            </div>
          </div>
        </div>
        {/* 우측: 웜 아이보리 라이트 에디토리얼 섹션 */}
        <div className="col-span-5 flex flex-col justify-between bg-[#f6f4ef] p-4 text-[#12151c]">
          <div className="space-y-1.5">
            <div className="h-1.5 w-8 rounded-full bg-[#8b6a32]" />
            <div className="h-2.5 w-full rounded-sm bg-[#12151c]" />
            <div className="h-2.5 w-3/4 rounded-sm bg-[#8b6a32]" />
          </div>
          <div className="space-y-2 border-t border-black/10 pt-3">
            <div className="h-1.5 w-full rounded-sm bg-black/20" />
            <div className="h-1.5 w-4/5 rounded-sm bg-black/15" />
            <div className="h-1.5 w-2/3 rounded-sm bg-black/15" />
          </div>
        </div>
      </div>
    );
  if (id === "v5")
    return (
      <div className="relative h-full overflow-hidden bg-[#07090f]">
        <Image src={asset("/v5/hero-sol.jpg")} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-center opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090f]/90 via-[#07090f]/45 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="h-3 w-28 rounded-sm bg-[#f4f5f7]" />
            <div className="h-3 w-24 rounded-sm bg-[#edd6a7]" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-6 w-2 rounded-full bg-[#2a8b66]" />
            <span className="h-6 w-2 rounded-full bg-[#3b82d6]" />
            <span className="h-6 w-2 rounded-full bg-[#c9527a]" />
          </div>
        </div>
      </div>
    );
  if (id === "v4")
    return (
      <div className="relative h-full overflow-hidden bg-[#070b14]">
        <div className="absolute right-[-10%] top-[-20%] size-[80%] rounded-full bg-[radial-gradient(circle,rgb(212_175_106/0.35),transparent_60%)]" />
        <svg viewBox="0 0 200 120" className="absolute right-4 top-1/2 h-[78%] -translate-y-1/2" aria-hidden="true">
          {Array.from({ length: 110 }, (_, i) => {
            const a = (i / 110) * Math.PI * 2;
            const r = i % 3 === 0 ? 34 : 44;
            return <rect key={i} x={140 + Math.cos(a) * r} y={58 + Math.sin(a) * r * 0.95} width="1.6" height="1.6" fill={i % 4 ? "#d4af6a" : "#ece5d6"} />;
          })}
          <path d="M126 60l10 10 18-20" stroke="#d4af6a" strokeWidth="2.2" fill="none" />
        </svg>
        <div className="absolute left-5 top-1/2 -translate-y-1/2 space-y-1.5">
          <div className="h-1 w-10 bg-[#d4af6a]" />
          <div className="h-3 w-28 rounded-sm bg-[#d4af6a]/90" />
          <div className="h-3 w-24 rounded-sm bg-[#ece5d6]/85" />
          <div className="h-3 w-20 rounded-sm bg-[#ece5d6]/40" />
          <div className="mt-3 h-4 w-16 rounded-full bg-[#d4af6a]" />
        </div>
      </div>
    );
  if (id === "v3")
    return (
      <div className="relative h-full bg-[#f8fafc] p-5">
        <div className="h-px w-full bg-[#cbd5e1]" />
        <div className="mt-4 grid grid-cols-12 gap-2">
          <div className="col-span-7 space-y-1.5">
            <div className="h-3.5 w-full rounded-sm bg-[#0f172a]" />
            <div className="h-3.5 w-4/5 rounded-sm bg-[#0f172a]" />
            <div className="mt-3 h-1.5 w-full bg-[#94a3b8]" />
            <div className="h-1.5 w-2/3 bg-[#94a3b8]" />
            <div className="mt-3 h-4 w-14 bg-[#b45309]" />
          </div>
          <div className="col-span-5 border-l border-[#cbd5e1] pl-2">
            {[0, 1, 2].map((k) => (
              <div key={k} className="mb-2 border-b border-[#cbd5e1] pb-2">
                <div className="h-3 w-8 rounded-sm bg-[#1e3a8a]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  return (
    <div className="relative h-full overflow-hidden bg-[#0c1322]">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(#f3efe7_1px,transparent_1px),linear-gradient(90deg,#f3efe7_1px,transparent_1px)] [background-size:16px_16px]" />
      <svg viewBox="0 0 200 120" className="absolute inset-0 size-full" aria-hidden="true">
        {[0, 1, 2, 3].map((k) => (
          <path key={k} d={`M140 ${30 + k * 16} l34 -14 l-34 -14 l-34 14 z`} transform={`translate(0 ${k * 6})`} fill="#16213a" stroke={k === 1 ? "#c6ac8b" : "#f3efe7"} strokeWidth="0.8" />
        ))}
        <path d="M60 40 L100 40" stroke="#c6ac8b" strokeWidth="0.8" />
        <text x="20" y="44" fill="#c6ac8b" fontSize="7" fontFamily="monospace">FIG. 1</text>
        <rect x="20" y="60" width="70" height="6" fill="#f3efe7" />
        <rect x="20" y="70" width="52" height="6" fill="#f3efe7" opacity="0.6" />
      </svg>
    </div>
  );
}

export default function HubPage() {
  return (
    <main className="relative min-h-[100svh] overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-30%] size-[90vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(214_178_110/0.12),transparent_60%)]" />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-24 pt-14 sm:px-10 lg:pt-20">
        <header className="rise flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image src={asset("/brand/logo.png")} alt="Sol2 미래연" width={109} height={54} priority className="h-9 w-auto brightness-0 invert" />
            <span className="border-l border-white/15 pl-4 text-[13px] leading-tight text-mute">
              국제특허법률사무소 미래연
              <span className="block font-mono text-[11px] tracking-[0.14em]">WEBSITE RENEWAL</span>
            </span>
          </div>
          <a href={site.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[14px] text-ivory/80 transition-colors hover:border-gold hover:text-gold">
            현재 운영 중인 사이트 <span aria-hidden="true">↗</span>
          </a>
        </header>

        <section className="mt-16 lg:mt-24" aria-labelledby="hub-title">
          <p className="rise font-mono text-[12px] tracking-[0.2em] text-gold" style={{ animationDelay: "80ms" }}>
            DESIGN PROPOSALS · {drafts.length}
          </p>
          <h1 id="hub-title" className="rise mt-5 text-[clamp(36px,6vw,84px)] font-extrabold leading-[1.08] tracking-[-0.045em]" style={{ animationDelay: "140ms" }}>
            홈페이지 리뉴얼 <span className="font-serif font-normal italic text-gold">시안</span>을
            <br />
            골라 보세요.
          </h1>
          <p className="rise mt-6 max-w-[38em] text-[17px] text-mute" style={{ animationDelay: "220ms" }}>
            심플하게 정제한 최신 그룹 게이트웨이(v7)부터 기존 시안(v6·v5·v4·v3·v2)까지 한곳에서 비교할 수 있습니다. 각 화면 아래 버튼으로 언제든 다른 시안으로 바로 이동할 수 있습니다.
          </p>
        </section>

        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {drafts.map((d, i) => (
            <li key={d.id} className={`rise ${i === 0 ? "lg:col-span-2" : ""}`} style={{ animationDelay: `${300 + i * 90}ms` }}>
              <a
                href={asset(`/${d.id}`)}
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition-[border-color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-gold/60 ${
                  i === 0 ? "lg:grid lg:grid-cols-[1.25fr_1fr]" : ""
                }`}
              >
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/9] lg:aspect-auto lg:min-h-[340px]" : "aspect-[16/9]"}`}>
                  <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
                    <Thumb id={d.id} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[13px] text-gold">{d.id.toUpperCase()}</span>
                    {d.isNew && <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-ink">NEW · 추천</span>}
                    <span className="ml-auto text-[12px] text-mute">움직임 {d.motion}</span>
                  </div>
                  <h2 className="mt-5 text-[clamp(26px,2.6vw,38px)] font-extrabold tracking-[-0.04em]">
                    {d.name} <span className="font-serif text-[0.8em] font-normal italic text-mute">— {d.concept}</span>
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-mute">{d.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="특징">
                    {d.keywords.map((k) => (
                      <li key={k} className="rounded-full border border-white/12 px-3 py-1 text-[13px] text-ivory/75">
                        {k}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-semibold text-ivory transition-colors group-hover:text-gold">
                    {d.id} 시안 열기
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-16 text-[13px] text-mute">검토용 페이지입니다. 정식 오픈 때는 선택된 시안 하나만 사이트 주소(/)에 연결됩니다.</p>
      </div>
    </main>
  );
}
