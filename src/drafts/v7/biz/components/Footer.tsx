import { IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import { bizHref, groupHref, ui, type Locale } from "../i18n";
import { company, location, nav, notices } from "../content/company";
import SolMark, { MARK_TWO } from "./SolMark";
import { Icon } from "./ui";
import { INSTAGRAM_URL } from "@/drafts/v7/content/channels";

export function addressFor(locale: Locale): string {
  if (locale === "ko") return contact.address;
  return contact.masked ? "Gangnam-gu, Seoul, Korea" : location.addressEn;
}

export default function Footer({ locale }: { locale: Locale }) {
  const family = [
    { label: ui.group[locale], href: groupHref(locale) },
    { label: locale === "ko" ? "국제특허법률사무소 미래연" : "Mireyun Patent & Law", href: groupHref(locale, "ip") },
    { label: locale === "ko" ? "(사)꿈을 키우는 세상" : "Growing Dreams Association", href: groupHref(locale, "dream") },
  ];

  return (
    <footer className={`relative overflow-hidden bg-night text-white ${IS_DRAFT ? "pb-28" : "pb-10"}`}>
      {/* 로고의 '2' 획을 크게 눕혀 둔 바탕 */}
      <svg aria-hidden="true" viewBox="400 150 200 106" className="pointer-events-none absolute -bottom-[6%] right-[-4%] w-[min(980px,86vw)] text-night-soft">
        <path d={MARK_TWO} fill="currentColor" />
      </svg>

      <div className="bz-container relative pt-16 sm:pt-20">
        <div className="grid gap-x-10 gap-y-12 xl:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          <div>
            <a href={bizHref(locale, "home")} aria-label={company.name[locale]} className="inline-flex items-center gap-3">
              <SolMark height={38} inverted />
              <span className="text-[20px] font-bold tracking-[-0.04em]">{locale === "ko" ? "㈜솔투미래연" : "SOL2 MIREYUN"}</span>
            </a>
            <address className="mt-7 space-y-1.5 text-[15px] not-italic leading-[1.7] text-white/75">
              <p>{addressFor(locale)}</p>
              <p className="tabular-nums">
                {location.phone[locale]} {contact.masked ? contact.phone : <a href={contact.phoneHref} className="hover:text-white">{contact.phone}</a>}
                <span className="ml-4">
                  {location.fax[locale]} {contact.fax}
                </span>
              </p>
              <p>
                {location.email[locale]} {contact.masked ? contact.email : <a href={contact.emailHref} className="hover:text-white">{contact.email}</a>}
              </p>
            </address>
          </div>

          <nav aria-label={ui.sitemap[locale]}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 xl:grid-cols-6">
              {nav.map((item) => (
                <li key={item.page}>
                  <a href={bizHref(locale, item.page)} className="text-[16px] font-bold hover:text-teal">
                    {item.label[locale]}
                  </a>
                  <ul className="mt-3 space-y-0.5">
                    {item.sub.map((s) => (
                      <li key={s.hash}>
                        <a href={bizHref(locale, item.page, s.hash)} className="block py-1 text-[14px] leading-[1.5] text-white/68 hover:text-white">
                          {s.label[locale]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="mt-14 flex flex-wrap gap-x-9 gap-y-1 border-t border-white/16 pt-6" aria-label={ui.family[locale]}>
          {family.map((f) => (
            <li key={f.href}>
              <a href={f.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 py-2 text-[15px] font-bold hover:text-teal">
                {f.label}
                <Icon name="out" size={16} className="bz-arrow" />
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-6 max-w-[78ch] space-y-1 text-[13px] leading-[1.7] text-white/62">
          {notices[locale].slice(0, 2).map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[13px] text-white/62">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {company.name[locale]}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-1">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 py-2 text-[14px] font-bold text-white/85 hover:text-teal">
              Instagram
              <Icon name="out" size={15} className="bz-arrow" />
            </a>
            <a href="#top" className="py-2 text-[14px] font-bold text-white/85 hover:text-white">
              {ui.top[locale]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
