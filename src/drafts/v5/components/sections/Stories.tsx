import type { Locale } from "@/drafts/v5/content/affiliates";
import { resultGroups } from "@/content/results";

type Props = { locale: Locale };

const examples = [
  { category: ["기술설계 · 사업화", "Technology & Commercialization"], title: ["스마트 의류 및 섬유 소재", "Smart clothing and textile materials"] },
  { category: ["IP 컨설팅", "IP Consulting"], title: ["홍수위험 평가 및 완화 기술 개발", "Flood risk assessment and mitigation technology"] },
  { category: ["특허맵 · 기술조사", "Patent Maps & Research"], title: ["소규모 특허맵 (섬유의 경화현상 개선기술)", "Patent map: improving fabric hardening"] },
];

export default function Stories({ locale }: Props) {
  const en = locale === "en";
  return (
    <section id="stories" className="relative border-t border-line bg-bg py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{en ? "Selected Work" : "수행 이력"}</p>
            <h2 className="v5-section-title mt-3 text-fg">{en ? "Experience across diverse technologies." : "다양한 기술의 가능성과 함께해 왔습니다."}</h2>
          </div>
          <p className="max-w-[48ch] text-[16px] leading-[1.8] text-fg-soft lg:col-span-5">
            {en ? "A selection from our existing track record. Project titles are translated for this overview." : "기존 수행실적에서 소개하는 과제입니다. 상세 사례와 새로운 소식은 확인 후 더해가겠습니다."}
          </p>
        </div>
        <div className="mt-12 grid border-t border-line md:grid-cols-3">
          {examples.map((item, index) => (
            <article key={item.title[0]} className="border-b border-line py-8 md:pr-8 md:not-first:border-l md:not-first:pl-8">
              <p className="text-[13px] font-semibold text-accent-soft">{item.category[en ? 1 : 0]}</p>
              <h3 className="mt-4 text-[20px] font-bold leading-[1.5] tracking-[-0.02em] text-fg">{item.title[en ? 1 : 0]}</h3>
              <span className="mt-8 block text-[13px] text-fg-mute">0{index + 1} / 03</span>
            </article>
          ))}
        </div>
        <details className="group mt-10 border-b border-line pb-5">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[15px] font-semibold text-fg-soft hover:text-fg">
            {en ? "View the full track record (Korean)" : "전체 수행실적 보기"}
            <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-[14px] leading-[1.7] text-fg-mute">{en ? "The original project titles are provided in Korean." : "기존에 공개된 수행실적 목록입니다."}</p>
          <div className="grid gap-8 py-8 md:grid-cols-3" lang="ko">
            {resultGroups.map((group) => (
              <div key={group.key}>
                <h3 className="font-semibold text-accent-soft">{group.short}</h3>
                <ul className="mt-4 divide-y divide-line border-t border-line text-[14px] leading-[1.65] text-fg-soft">
                  {group.items.map((item, index) => <li key={`${group.key}-${index}`} className="py-3">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
