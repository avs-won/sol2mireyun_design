import type { Locale } from "@/drafts/v5/content/affiliates";
import { leadershipContent } from "@/drafts/v5/content/group";

type Props = {
  locale: Locale;
};

/**
 * Awwwards 로펌·홀딩스 임원 메시지 스타일 리더십 섹션:
 * - 은은한 샴페인 골드 광원 + 대형 에디토리얼 선언문
 * - 우측 2×2 건축적 크리덴셜 매트릭스 + 다학제 협업 팀 카드
 */
export default function Leadership({ locale }: Props) {
  const t = leadershipContent[locale];

  return (
    <section id="leadership" className="relative overflow-hidden border-t border-line bg-surface py-24 sm:py-32">
      {/* 은은한 골드 앰비언트 광원 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[520px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #d4b475 0%, transparent 70%)" }}
      />

      <div className="v5-wrap relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* 좌측: 초대형 인용 선언문 */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="v5-kicker">{t.kicker}</p>
              <span
                aria-hidden="true"
                className="mt-5 block text-[64px] font-bold leading-none text-accent/35"
              >
                “
              </span>
              <blockquote className="-mt-4 text-[clamp(24px,2.9vw,40px)] font-bold leading-[1.36] tracking-[-0.032em] text-fg">
                {t.quote}
              </blockquote>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-7">
              <div className="flex size-12 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-[16px] font-bold text-accent-soft">
                {locale === "ko" ? "조" : "KH"}
              </div>
              <div>
                <p className="text-[19px] font-bold text-fg">{t.name}</p>
                <p className="text-[14px] font-medium text-accent-soft">{t.role}</p>
              </div>
            </div>
          </div>

          {/* 우측: 2×2 크리덴셜 아키텍처 그리드 + 팀 시너지 블록 */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {t.highlights.map((h, idx) => (
                <div
                  key={h}
                  className="rounded-2xl border border-line bg-bg/75 p-5 transition-colors duration-300 hover:border-accent/40"
                >
                  <span className="text-[11.5px] font-bold tracking-[0.12em] text-accent-soft/80">
                    0{idx + 1}
                  </span>
                  <p className="mt-2.5 text-[14.5px] font-medium leading-[1.6] text-fg-soft">{h}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.05] to-transparent p-7">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-accent-soft">
                {locale === "ko" ? "ONE TEAM NETWORK" : "ONE TEAM NETWORK"}
              </p>
              <h3 className="mt-2.5 text-[20px] font-bold tracking-[-0.02em] text-fg">{t.teamTitle}</h3>
              <p className="mt-3 text-[14.5px] leading-[1.78] text-fg-soft">{t.teamDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
