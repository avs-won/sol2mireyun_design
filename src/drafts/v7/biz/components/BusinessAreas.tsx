import { bizHref, type Locale } from "../i18n";
import { nav } from "../content/company";
import { areaCopy } from "../content/home";
import { Icon, SectionHead } from "./ui";

const BAR = ["bg-step-1", "bg-step-3", "bg-step-5"];

/** 홈 '사업 분야' — 세 사업과 하위 서비스 링크. 줄에 올리면 청록 획이 왼쪽에서 그어진다 */
export default function BusinessAreas({ locale }: { locale: Locale }) {
  return (
    <section id="business" className="bz-container scroll-mt-10 py-20 sm:py-28 lg:py-32">
      <SectionHead title={areaCopy.title[locale]} />
      <ul className="border-t-2 border-ink">
        {areaCopy.items.map((a, i) => {
          const menu = nav.find((n) => n.page === a.page)!;
          return (
            <li key={a.page} data-bz-reveal className="group/area relative border-b border-line-strong">
              <span aria-hidden="true" className={`absolute -top-[2px] left-0 h-[4px] w-0 transition-[width] duration-700 ease-stroke group-hover/area:w-full ${BAR[i]}`} />
              <div className="grid gap-x-12 gap-y-6 py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-14">
                <div>
                  <h3 className="text-[clamp(28px,3vw,44px)] font-bold leading-[1.25] tracking-[-0.05em]">
                    <a href={bizHref(locale, a.page)} className="hover:text-teal-deep">
                      {menu.label[locale]}
                    </a>
                  </h3>
                  <a href={bizHref(locale, a.page)} className="bz-link mt-5 text-[16px] max-lg:hidden">
                    {areaCopy.more[locale]}
                    <Icon name="arrow" size={18} className="bz-arrow-x" />
                  </a>
                </div>
                <div>
                  <p className="max-w-[44em] text-[17.5px] leading-[1.8] text-ink-soft">{a.body[locale]}</p>
                  <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    {menu.sub.map((s) => (
                      <li key={s.hash} className="border-t border-line">
                        <a
                          href={bizHref(locale, a.page, s.hash)}
                          className="flex items-center justify-between gap-3 py-3.5 text-[17px] font-bold tracking-[-0.03em] transition-[color,padding] duration-300 hover:pl-2 hover:text-teal-deep"
                        >
                          {s.label[locale]}
                          <Icon name="arrow" size={18} className="text-line-strong" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
