import { IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import { dreamHref, groupHref, ui, type Locale } from "../i18n";
import { dreamContact, locationCopy, nav, org } from "../content/org";
import { Arrow, DreamMark, Emph } from "./ui";
import { INSTAGRAM_URL } from "@/drafts/v7/content/channels";

export function addressFor(locale: Locale): string {
  if (locale === "ko") return contact.address;
  return contact.masked ? "Gangnam-gu, Seoul, Korea" : locationCopy.addressEn;
}

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const family = [
    { label: locale === "ko" ? "미래연 그룹" : "SOL2 MIREYUN Group", href: groupHref(locale) },
    { label: locale === "ko" ? "국제특허법률사무소 미래연" : "Mireyun IP & Law", href: groupHref(locale, "ip") },
    { label: locale === "ko" ? "㈜솔투미래연" : "SOL2 MIREYUN Co., Ltd.", href: groupHref(locale, "biz") },
  ];

  return (
    <footer className={`relative overflow-hidden bg-plum text-white ${IS_DRAFT ? "pb-28" : "pb-10"}`}>
      {/* 배경의 큰 아치 실루엣 */}
      <div
        aria-hidden="true"
        className="dr-arch pointer-events-none absolute -right-[12vw] top-16 h-[120%] w-[48vw] min-w-[360px] bg-gradient-to-b from-wine/50 to-transparent"
      />
      <div className="dr-container relative pt-20 sm:pt-24">
        <p className="max-w-[16ch] text-[clamp(32px,4.4vw,64px)] font-extrabold leading-[1.12] tracking-[-0.05em] [&_.text-wine]:text-rose">
          <Emph
            text={
              locale === "ko"
                ? "꿈을 현실로 만드는\n{em}작은 실천{/em}."
                : "Small acts that\nturn dreams into\n{em}reality{/em}."
            }
          />
        </p>

        <div className="mt-16 grid gap-12 border-t border-white/14 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <DreamMark inverted size={38} />
              <p className="text-[18px] font-extrabold tracking-[-0.04em]">{org.name[locale]}</p>
            </div>
            <dl className="mt-6 space-y-1.5 text-[14px] leading-[1.7] text-white/68">
              <div className="flex gap-3">
                <dt className="sr-only">{locationCopy.labels.address[locale]}</dt>
                <dd>{addressFor(locale)}</dd>
              </div>
              <div className="flex flex-wrap gap-x-5">
                <div className="flex gap-2">
                  <dt>{locationCopy.labels.phone[locale]}</dt>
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
                <div className="flex gap-2">
                  <dt>{locationCopy.labels.fax[locale]}</dt>
                  <dd>{dreamContact.fax}</dd>
                </div>
              </div>
              <div className="flex gap-2">
                <dt>{locale === "ko" ? "이메일" : "Email"}</dt>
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
              <div>
                <dt className="sr-only">{locale === "ko" ? "법인 정보" : "Registration"}</dt>
                <dd>
                  <span className="mr-5">{org.representative[locale]}</span>
                  <span>{org.registration[locale]}</span>
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label={locale === "ko" ? "사이트맵" : "Sitemap"} className="lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-7">
              {nav[locale].map((item) => (
                <li key={item.label}>
                  <a href={dreamHref(locale, item.page, item.hash)} className="text-[15px] font-bold hover:text-rose">
                    {item.label}
                  </a>
                  {item.sub && (
                    <ul className="mt-2.5 space-y-1.5">
                      {item.sub.map((s) => (
                        <li key={s.hash}>
                          <a
                            href={dreamHref(locale, item.page, s.hash)}
                            className="text-[13.5px] text-white/58 hover:text-white"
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

          <div className="lg:col-span-3">
            <p className="text-[13px] font-bold text-rose">{t.familySites}</p>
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
                    <span className="text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose">
                      <Arrow dir="up-right" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/45">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {org.name[locale]}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="dr-link text-white/70 hover:text-rose">
              Instagram <Arrow dir="up-right" />
            </a>
            <a href="#top" className="dr-link text-white/70">
              {t.backToTop} <Arrow dir="up-right" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
