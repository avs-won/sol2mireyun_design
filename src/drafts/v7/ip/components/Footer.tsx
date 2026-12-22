import { IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import { groupHref, ipHref, ui, type Locale } from "../i18n";
import { firm, location, nav, notices } from "../content/firm";
import { Arrow, Emph, IpMark } from "./ui";
import { INSTAGRAM_URL } from "@/drafts/v7/content/channels";

export function addressFor(locale: Locale): string {
  if (locale === "ko") return contact.address;
  return contact.masked ? "Gangnam-gu, Seoul, Korea" : location.addressEn;
}

const ORDER = ["about", "results", "practice", "contact"];

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const family = [
    { label: locale === "ko" ? "미래연 그룹" : "SOL2 MIREYUN Group", href: groupHref(locale) },
    { label: locale === "ko" ? "㈜솔투미래연" : "SOL2 MIREYUN Co., Ltd.", href: groupHref(locale, "biz") },
    { label: locale === "ko" ? "(사)꿈을 키우는 세상" : "Growing Dreams Association", href: groupHref(locale, "dream") },
  ];
  const L = location.labels;

  return (
    <footer className={`ip-stage relative mx-3 mb-3 mt-3 overflow-hidden rounded-[28px] text-white sm:mx-4 sm:mb-4 sm:mt-4 sm:rounded-[40px] ${IS_DRAFT ? "pb-24" : "pb-8"}`}>
      <div className="ip-container relative pt-20 sm:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[18ch] text-[clamp(30px,4.2vw,60px)] font-extrabold leading-[1.14] tracking-[-0.05em]">
            <Emph text={firm.slogan[locale]} dark />
          </p>
          <a href={ipHref(locale, "contact", "form")} className="ip-btn ip-btn-light">
            {t.consult} <Arrow />
          </a>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/14 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <IpMark inverted size={38} />
              <p className="text-[18px] font-extrabold tracking-[-0.04em]">{firm.name[locale]}</p>
            </div>
            <dl className="mt-6 space-y-1.5 text-[14px] leading-[1.7] text-white/68">
              <div>
                <dt className="sr-only">{L.address[locale]}</dt>
                <dd>{addressFor(locale)}</dd>
              </div>
              <div className="flex flex-wrap gap-x-5">
                <div className="flex gap-2">
                  <dt>{L.phone[locale]}</dt>
                  <dd className="tabular-nums">
                    {contact.masked ? contact.phone : <a href={contact.phoneHref} className="hover:text-white">{contact.phone}</a>}
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt>{L.fax[locale]}</dt>
                  <dd className="tabular-nums">{contact.fax}</dd>
                </div>
              </div>
              <div className="flex gap-2">
                <dt>{L.email[locale]}</dt>
                <dd>
                  {contact.masked ? contact.email : <a href={contact.emailHref} className="hover:text-white">{contact.email}</a>}
                </dd>
              </div>
            </dl>
            <ul className="mt-6 space-y-1 text-[12.5px] leading-[1.6] text-white/45">
              {notices[locale].slice(0, 2).map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>

          <nav aria-label={locale === "ko" ? "사이트맵" : "Sitemap"} className="lg:col-span-5">
            {/* 하위 메뉴가 없는 항목(수행 실적)은 첫 칸 아래에 붙여 빈 칸이 생기지 않게 한다 */}
            <ul className="gap-x-6 max-sm:columns-2 sm:columns-3">
              {[...nav[locale]].sort((x, y) => ORDER.indexOf(x.page) - ORDER.indexOf(y.page)).map((item) => (
                <li key={item.label} className={`mb-7 break-inside-avoid ${item.page === "practice" || item.page === "contact" ? "sm:break-before-column" : ""}`}>
                  <a href={ipHref(locale, item.page)} className="text-[15px] font-bold hover:text-mint">
                    {item.label}
                  </a>
                  {item.sub && (
                    <ul className="mt-2.5 space-y-1.5">
                      {item.sub.map((s) => (
                        <li key={s.hash}>
                          <a href={ipHref(locale, item.page, s.hash)} className="text-[13.5px] text-white/58 hover:text-white">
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

          <div className="lg:col-span-3">
            <p className="text-[13px] font-bold text-mint">{t.familySites}</p>
            <ul className="mt-4 space-y-1">
              {family.map((f) => (
                <li key={f.href}>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-white/12 py-3 text-[14.5px] font-semibold"
                  >
                    {f.label}
                    <span className="text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p aria-hidden="true" className="ip-wordmark mt-16 select-none bg-gradient-to-b from-mint/45 to-mint/0 bg-clip-text text-transparent">
          MIREYUN&nbsp;IP
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/45">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {firm.name[locale]}. {locale === "ko" ? "미래연 그룹" : "A member of SOL2 MIREYUN Group"}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ip-link text-white/70 hover:text-mint">
              Instagram <span aria-hidden="true">↗</span>
            </a>
            <a href="#top" className="ip-link text-white/70">
              {t.backToTop} <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
