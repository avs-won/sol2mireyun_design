import { contact } from "@/content/site";
import { groupHref, ui, type Locale } from "../i18n";
import { attorney, credentials, firm, location, nav, team, type TeamIcon } from "../content/firm";
import { pageHeads } from "../content/home";
import IpShell from "../components/IpShell";
import PageHero from "../components/PageHero";
import { addressFor } from "../components/Footer";
import { Emph, Lines, Picto, PhotoSlot, SectionHead, type PictoName } from "../components/ui";

const teamIcon: Record<TeamIcon, PictoName> = { badge: "badge", clock: "clock", atom: "atom", network: "network" };

const philosophy: Record<Locale, { quote: string; body: string[]; values: Array<{ k: string; v: string }> }> = {
  ko: {
    quote: "태양처럼 빛나도록,\n{em}그림자처럼{/em} 늘 곁에서.",
    body: [
      "미래연 그룹의 이 약속은 특허 사무소의 일하는 방식이기도 합니다. 고객의 기술이 시장에서 빛나도록 권리를 세우고, 그 권리가 쓰이는 동안 곁에서 관리합니다.",
      "그래서 출원 건수보다 권리의 쓰임을 먼저 봅니다. 기술이 권리가 되고, 권리가 자금과 사업이 되는 데까지가 저희의 일입니다.",
    ],
    values: [
      { k: "정확하게", v: "데이터와 심사 기준으로 판단합니다." },
      { k: "끝까지", v: "등록 이후의 관리와 쓰임까지 함께합니다." },
      { k: "함께", v: "그룹과 전문가 네트워크로 이어 갑니다." },
    ],
  },
  en: {
    quote: "To let you shine like the sun,\nand stay by your side {em}like a shadow{/em}.",
    body: [
      "This promise of SOL2 MIREYUN Group is also how our firm works: we build rights so your technology can shine in the market, and we stay alongside you while those rights are used.",
      "So we look at how a right will be used before counting filings. Our work runs from technology to rights, and from rights to capital and business.",
    ],
    values: [
      { k: "Precise", v: "We decide with data and examination standards." },
      { k: "Through to the end", v: "We stay on after grant, through management and use." },
      { k: "Together", v: "We connect you to our group and specialist network." },
    ],
  },
};

export default function AboutPage({ locale }: { locale: Locale }) {
  const head = pageHeads.about[locale];
  const a = attorney[locale];
  const tm = team[locale];
  const ph = philosophy[locale];
  const tabs = nav[locale].find((n) => n.page === "about")!.sub!;
  const L = location.labels;
  const trackColor = { engineering: "bg-mint", examiner: "bg-forest", attorney: "bg-brass" } as const;

  return (
    <IpShell locale={locale} page="about">
      <PageHero
        kicker={head.kicker}
        title={head.title}
        lead={head.lead}
        tabs={tabs}
        navLabel={ui[locale].onThisPage}
      />

      {/* 철학 */}
      <section id="philosophy" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-32">
        <div className="ip-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-ip-reveal className="ip-kicker">
              {locale === "ko" ? "철학" : "Philosophy"}
            </p>
            <p className="mt-6 text-[clamp(30px,3.8vw,56px)] font-extrabold leading-[1.22] tracking-[-0.05em] text-ink">
              <Lines text={ph.quote} />
            </p>
          </div>
          <div className="space-y-5 lg:col-span-5 lg:pt-14">
            {ph.body.map((p) => (
              <p key={p} data-ip-reveal className="text-[16.5px] leading-[1.9] text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="ip-container mt-16">
          <ul className="grid gap-3 sm:grid-cols-3">
            {ph.values.map((v) => (
              <li key={v.k} data-ip-reveal className="rounded-[22px] border border-line bg-paper p-7">
                <p className="text-[22px] font-extrabold tracking-[-0.045em] text-forest">{v.k}</p>
                <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft">{v.v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 대표 변리사 */}
      <section id="attorney" className="scroll-mt-[calc(var(--header-h)+64px)] bg-mist py-24 sm:py-28 sm:mx-4 sm:rounded-[40px]">
        <div className="ip-container grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+90px)]">
              <PhotoSlot
                locale={locale}
                ratio="4:5"
                label={locale === "ko" ? "대표 변리사 프로필 사진" : "Managing attorney portrait"}
                desc={locale === "ko" ? "홈과 같은 사진 사용 가능 · 세로 1600px 이상" : "Same as home is fine · 1600px+ tall"}
                className="aspect-[4/5] w-full"
              />
              <p className="mt-6 text-[30px] font-extrabold tracking-[-0.05em] text-ink">{a.name}</p>
              <p className="text-[15px] font-bold text-forest">{a.role}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {a.licenses.map((l) => (
                  <li key={l} className="rounded-full border border-forest/30 bg-paper px-3 py-1.5 text-[13px] font-bold text-forest">
                    {l}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-1 text-[13.5px] leading-[1.6] text-ink-mute">
                {a.companies.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p data-ip-reveal className="ip-kicker">
              {locale === "ko" ? "대표 변리사" : "Managing attorney"}
            </p>
            <p data-ip-reveal className="mt-5 max-w-[34ch] text-[clamp(22px,2.2vw,30px)] font-extrabold leading-[1.45] tracking-[-0.04em] text-ink">
              <Emph text={a.statement} />
            </p>

            {/* 경력 축: 연구 → 심사 → 변리 */}
            <ol className="relative mt-12 space-y-0 border-l border-line-strong pl-8">
              {a.timeline.map((s) => (
                <li key={s.period} data-ip-reveal className="relative pb-9 last:pb-0">
                  <span className={`absolute -left-[37px] top-1.5 h-[9px] w-[9px] ${trackColor[s.track]}`} />
                  <p className="tabular-nums text-[12.5px] font-medium text-forest">{s.period}</p>
                  <p className="mt-1.5 text-[19px] font-extrabold tracking-[-0.035em] text-ink">{s.title}</p>
                  <p className="mt-1 text-[14.5px] text-ink-mute">{s.detail}</p>
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              {a.education.map((e) => (
                <div key={e.label} data-ip-reveal>
                  <p className="text-[13px] font-bold text-ink">{locale === "ko" ? `학력 · ${e.label}` : `Education · ${e.label}`}</p>
                  <ul className="mt-3 space-y-2 border-t border-line pt-3">
                    {e.items.map((it) => (
                      <li key={it} className="text-[14.5px] leading-[1.6] text-ink-soft">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <details data-ip-reveal className="group mt-12 border-y border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[16px] font-extrabold text-ink">
                {locale === "ko" ? `주요 경력 · 자문 (${a.career.length})` : `Career & advisory roles (${a.career.length})`}
                <span className="text-forest transition-transform group-open:rotate-45">＋</span>
              </summary>
              <ul className="grid gap-x-8 gap-y-2.5 pb-7 md:grid-cols-2">
                {a.career.map((c) => (
                  <li key={c} className="flex gap-2.5 text-[14px] leading-[1.65] text-ink-soft">
                    <span className="mt-[9px] h-1 w-1 shrink-0 bg-forest" />
                    {c}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>

      {/* 전문 인력 */}
      <section id="team" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-28">
        <div className="ip-container">
          <SectionHead kicker={locale === "ko" ? "전문 인력" : "Our team"} title={tm.title} lead={tm.body} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {tm.parts.map((p) => (
              <li key={p.head} data-ip-reveal className="rounded-[22px] border border-line bg-paper p-7">
                <span className="text-forest">
                  <Picto name={teamIcon[p.icon]} size={34} draw />
                </span>
                <p className="mt-7 text-[18px] font-extrabold tracking-[-0.035em] text-ink">{p.head}</p>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>

          {/* 구성원 자리 — 클라이언트에게 소속 변리사 · 직원 구성을 받으면 채움 */}
          <p data-ip-reveal className="mt-16 text-[14px] font-bold text-ink">
            {locale === "ko" ? "구성원 소개" : "Our people"}
            <span className="ml-2 text-[13px] font-medium text-ink-mute">
              {locale === "ko" ? "— 소속 변리사 · 직원 정보를 받는 대로 채워집니다" : "— to be filled once member details are confirmed"}
            </span>
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} data-ip-reveal>
                <PhotoSlot
                  locale={locale}
                  ratio="3:4"
                  label={locale === "ko" ? `구성원 ${n} 프로필` : `Member ${n} portrait`}
                  desc={locale === "ko" ? "이름 · 직책 · 전문 분야와 함께" : "With name, title and field"}
                  className="aspect-[3/4] w-full"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 지정 · 인증 */}
      <section id="credentials" className="scroll-mt-[calc(var(--header-h)+64px)] bg-night py-24 text-white sm:mx-4 sm:rounded-[36px] sm:py-28">
        <div className="ip-container">
          <SectionHead
            kicker={locale === "ko" ? "지정 · 인증" : "Designations"}
            title={locale === "ko" ? "공공기관이 지정한\n기술거래 · 컨설팅 기관" : "Designated by public bodies\nfor transactions and consulting"}
            tone="dark"
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {credentials[locale].map((c) => (
              <li key={c.text} data-ip-reveal className="flex flex-col justify-between gap-10 rounded-[22px] bg-white/[0.05] p-7">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-mint/50 text-mint">
                  <Picto name="badge" size={26} draw />
                </span>
                <span>
                  <span className="tabular-nums block text-[11.5px] text-mint">{c.kind}</span>
                  <span className="mt-2 block text-[17px] font-extrabold leading-snug tracking-[-0.03em]">{c.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <p data-ip-reveal className="mt-10 max-w-[70ch] text-[14px] leading-[1.75] text-white/55">
            {locale === "ko"
              ? `${firm.name.ko}는 미래연 그룹의 지식재산 권리화를 맡고, ㈜솔투미래연(사업화 · IP 금융), (사)꿈을 키우는 세상(사회공헌)과 함께 움직입니다.`
              : `${firm.name.en} leads IP protection within SOL2 MIREYUN Group, working with SOL2 MIREYUN Co., Ltd. (commercialization & IP finance) and Growing Dreams Association (social impact).`}{" "}
            <a href={groupHref(locale)} target="_blank" rel="noopener noreferrer" className="ip-link text-mint">
              {ui[locale].groupLink} ↗
            </a>
          </p>
        </div>
      </section>

      {/* 오시는 길 */}
      <section id="location" className="scroll-mt-[calc(var(--header-h)+64px)] py-24 sm:py-28">
        <div className="ip-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p data-ip-reveal className="ip-kicker">
              {locale === "ko" ? "오시는 길" : "Location"}
            </p>
            <h2 className="ip-h2 mt-4 text-ink">
              <Lines text={location.title[locale]} />
            </h2>
            <dl data-ip-reveal className="mt-9 divide-y divide-line border-y border-line">
              {[
                { k: L.address[locale], v: addressFor(locale), icon: "pin" as const },
                { k: L.phone[locale], v: contact.phone, href: contact.masked ? undefined : contact.phoneHref, icon: "phone" as const },
                { k: L.fax[locale], v: contact.fax, icon: "doc" as const },
                { k: L.email[locale], v: contact.email, href: contact.masked ? undefined : contact.emailHref, icon: "mail" as const },
              ].map((row) => (
                <div key={row.k} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 text-forest">
                    <Picto name={row.icon} size={20} />
                  </span>
                  <dt className="w-16 shrink-0 text-[13.5px] font-bold text-ink-mute">{row.k}</dt>
                  <dd className="text-[15px] font-semibold text-ink">
                    {row.href ? (
                      <a href={row.href} className="hover:text-forest">
                        {row.v}
                      </a>
                    ) : (
                      row.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {contact.mapHref && (
              <a data-ip-reveal href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="ip-btn ip-btn-ghost mt-8">
                {locale === "ko" ? "네이버 지도에서 보기" : "Open in Naver Map"} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <div data-ip-reveal className="lg:col-span-7">
            <PhotoSlot
              locale={locale}
              ratio="16:10"
              label={locale === "ko" ? "사무소 외관 · 상담실 사진" : "Office exterior / meeting room"}
              desc={
                locale === "ko"
                  ? "건물 입구나 상담실 내부. 지도 임베드(네이버 지도)로 바꿔도 됨"
                  : "Building entrance or meeting room — or replace with an embedded map"
              }
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>
    </IpShell>
  );
}
