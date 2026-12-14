import { IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import { dreamHref, groupHref, ui, type Locale } from "../i18n";
import { dreamContact, locationCopy, nav, org } from "../content/org";
import { Arrow, SproutMark } from "./ui";

export function addressFor(locale: Locale): string {
  if (locale === "ko") return contact.address;
  return contact.masked ? "Gangnam-gu, Seoul, Korea" : locationCopy.addressEn;
}

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const mainNavGroups = nav[locale].filter((item) => item.sub && item.sub.length > 0);
  const family = [
    {
      label: locale === "ko" ? "미래연 그룹" : "SOL2 MIREYUN Group",
      href: groupHref(locale),
    },
    {
      label: locale === "ko" ? "국제특허법률사무소 미래연" : "Mireyun Patent & Law",
      href: groupHref(locale, "ip"),
    },
    {
      label: locale === "ko" ? "㈜솔투미래연" : "SOL2 MIREYUN Co., Ltd.",
      href: groupHref(locale, "biz"),
    },
  ];

  return (
    <footer className={`bg-stage text-white ${IS_DRAFT ? "pb-28" : "pb-12"}`}>
      <div className="dr-container pt-16 sm:pt-20">
        {/* 상단 미션 스트립 */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-[12.5px] font-medium tracking-[0.04em] text-rose">{org.brandSub}</p>
            <p className="dr-serif mt-2.5 text-[clamp(24px,3vw,36px)] font-medium leading-[1.35] tracking-[-0.025em] text-white">
              {org.tagline[locale]}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={dreamHref(locale, "home", "join")} className="dr-btn dr-btn-paper">
              {locale === "ko" ? "후원 · 참여 안내" : "Support & join"} <Arrow />
            </a>
            <a href={dreamHref(locale, "news", "transparency")} className="dr-btn dr-btn-on-dark">
              {locale === "ko" ? "기부금 투명 공개" : "Annual reports"}
            </a>
          </div>
        </div>

        {/* 본문 3단 그리드 */}
        <div className="grid gap-12 py-12 lg:grid-cols-12">
          {/* 법인 정보 및 꿈키세 고유 연락처 */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <SproutMark size={24} onDark />
              <p className="text-[16.5px] font-bold tracking-[-0.025em]">{org.name[locale]}</p>
            </div>
            <dl className="mt-5 space-y-1.5 text-[13.5px] leading-[1.7] text-white/65">
              <div>
                <dt className="sr-only">{locationCopy.labels.address[locale]}</dt>
                <dd>{addressFor(locale)}</dd>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <div className="flex gap-1.5">
                  <dt className="text-white/45">{locationCopy.labels.phone[locale]}</dt>
                  <dd>
                    {dreamContact.masked ? (
                      dreamContact.phone
                    ) : (
                      <a href={dreamContact.phoneHref} className="hover:text-white">
                        {dreamContact.phone}
                      </a>
                    )}
                  </dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-white/45">{locationCopy.labels.fax[locale]}</dt>
                  <dd>{dreamContact.fax}</dd>
                </div>
              </div>
              <div className="flex gap-1.5">
                <dt className="text-white/45">{locationCopy.labels.email[locale]}</dt>
                <dd>
                  {dreamContact.masked ? (
                    dreamContact.email
                  ) : (
                    <a href={dreamContact.emailHref} className="hover:text-white">
                      {dreamContact.email}
                    </a>
                  )}
                </dd>
              </div>
              <div className="pt-1 text-white/50">
                <dt className="sr-only">{locale === "ko" ? "법인 정보" : "Registration"}</dt>
                <dd>
                  {org.representative[locale]} · {org.registration[locale]}
                </dd>
              </div>
            </dl>
          </div>

          {/* 3열 균형 사이트맵 (빈 칼럼 없음) */}
          <nav aria-label={locale === "ko" ? "사이트맵" : "Sitemap"} className="lg:col-span-5">
            <ul className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {mainNavGroups.map((item) => (
                <li key={item.label}>
                  <a
                    href={dreamHref(locale, item.page, item.hash)}
                    className="text-[14px] font-semibold text-white hover:text-rose"
                  >
                    {item.label}
                  </a>
                  {item.sub && (
                    <ul className="mt-3 space-y-2">
                      {item.sub.map((s) => (
                        <li key={s.hash}>
                          <a
                            href={dreamHref(locale, item.page, s.hash)}
                            className="text-[13.5px] text-white/58 transition-colors hover:text-white"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* 미래연 그룹 패밀리 사이트 */}
          <div className="lg:col-span-3">
            <p className="text-[12.5px] font-semibold tracking-[0.02em] text-rose">{t.familySites}</p>
            <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {family.map((f) => (
                <li key={f.href}>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-3 text-[13.5px] font-medium text-white/80 transition-colors hover:text-white"
                  >
                    <span>{f.label}</span>
                    <span className="text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose">
                      <Arrow dir="up-right" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 저작권 하단 바 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12.5px] text-white/45">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {org.name[locale]}.{" "}
            {locale === "ko" ? "미래연 그룹 공익법인" : "A public-interest member of SOL2 MIREYUN Group"}
          </p>
          <a href="#top" className="dr-text-link text-[13px] text-white/65 hover:text-white">
            {t.backToTop} <Arrow dir="up-right" />
          </a>
        </div>
      </div>
    </footer>
  );
}
