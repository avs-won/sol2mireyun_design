"use client";

import { useEffect, useRef, useState } from "react";
import { bizHref, groupHref, locales, ui, type BizPage, type Locale } from "../i18n";
import { company, nav } from "../content/company";
import SolMark from "./SolMark";
import { Icon } from "./ui";

type Props = { locale: Locale; page: BizPage };

/** 언어 전환 — KR/EN 운영, 중국어 · 일본어는 확장 자리만 보여 준다 */
function LangSwitch({ locale, page, dark }: Props & { dark: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const current = locales.find((l) => l.code === locale)!;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${ui.language[locale]}: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-11 items-center gap-1 px-2 text-[15px] font-bold ${dark ? "text-white" : "text-ink"}`}
      >
        {current.short}
        <Icon name="down" size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        className={`absolute right-0 top-full z-50 w-[176px] rounded-md border border-line bg-paper py-2 text-ink shadow-[0_18px_40px_-22px_rgba(21,30,72,0.5)] transition-[opacity,visibility] duration-200 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {locales.map((l) =>
          l.status === "live" ? (
            <li key={l.code}>
              <a
                href={bizHref(l.code, page)}
                lang={l.htmlLang}
                aria-current={l.code === locale ? "true" : undefined}
                className={`flex items-center justify-between px-4 py-2.5 text-[15px] hover:bg-fog ${l.code === locale ? "font-bold" : ""}`}
              >
                {l.label}
                {l.code === locale && <Icon name="check" size={16} className="text-teal-deep" />}
              </a>
            </li>
          ) : (
            <li key={l.code} className="flex items-center justify-between px-4 py-2.5 text-[15px] text-ink-mute">
              <span lang={l.htmlLang}>{l.label}</span>
              <span className="text-[12.5px]">{ui.planned[locale]}</span>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

/** 메뉴 칸 폭 — 여섯 메뉴가 1280px에서도 한 줄에 들어가는 폭 */
const COL: Record<Locale, string> = { ko: "w-[130px] min-[1360px]:w-[140px] 2xl:w-[162px]", en: "w-[126px] min-[1400px]:w-[144px]" };

/**
 * 헤더 — 화면 폭 전체를 쓰는 흰 바. 메뉴에 올리면 여섯 메뉴의 하위 항목이 한 판에 모두 펼쳐지고,
 * 오른쪽 끝은 바 높이를 꽉 채운 '상담 신청' 칸이다.
 */
export default function Header({ locale, page }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        if (y > last) setMega(false);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.bzHeader = hidden && !menuOpen ? "hidden" : "shown";
  }, [hidden, menuOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setMega(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        data-hidden={hidden && !menuOpen ? "true" : "false"}
        className={`bz-header fixed inset-x-0 top-0 z-[120] border-b ${
          menuOpen ? "border-white/15 bg-night" : scrolled || mega ? "border-line bg-paper" : "border-transparent bg-paper/0"
        }`}
      >
        <div className="flex h-[var(--header-h)] items-stretch justify-between pl-[var(--gutter)]">
          <a href={bizHref(locale, "home")} aria-label={company.name[locale]} className="flex shrink-0 items-center gap-3">
            <SolMark height={28} inverted={menuOpen} />
            <span className={`text-[17px] font-bold tracking-[-0.04em] ${menuOpen ? "text-white" : "text-ink"}`}>
              {locale === "ko" ? "㈜솔투미래연" : "SOL2 MIREYUN"}
            </span>
          </a>

          <nav
            aria-label={ui.mainMenu[locale]}
            className="hidden xl:block"
            onMouseEnter={() => setMega(true)}
            onMouseLeave={() => setMega(false)}
            onFocus={() => setMega(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMega(false)}
          >
            <ul className="flex h-full">
              {nav.map((item) => {
                const active = item.page === page;
                return (
                  <li key={item.page} className={`group/nav relative ${COL[locale]}`}>
                    <a
                      href={bizHref(locale, item.page)}
                      aria-current={active ? "page" : undefined}
                      className={`flex h-full items-center whitespace-nowrap font-bold transition-colors ${locale === "ko" ? "text-[16.5px]" : "text-[15px]"} ${
                        active ? "text-teal-deep" : "text-ink hover:text-teal-deep"
                      }`}
                    >
                      {item.label[locale]}
                    </a>
                    <ul
                      className={`absolute left-0 top-full z-10 w-full space-y-0.5 pb-8 pt-6 transition-[opacity,visibility] duration-200 ${
                        mega ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      {item.sub.map((s) => (
                        <li key={s.hash}>
                          <a href={bizHref(locale, item.page, s.hash)} className={`block whitespace-nowrap py-1.5 leading-[1.45] text-ink-soft hover:text-teal-deep ${locale === "ko" ? "text-[14.5px]" : "text-[13.5px]"}`}>
                            {s.label[locale]}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-full h-[268px] border-b border-line bg-paper transition-[opacity,visibility] duration-200 ${
                mega ? "visible opacity-100" : "invisible opacity-0"
              }`}
            />
          </nav>

          <div className="flex items-center">
            <LangSwitch locale={locale} page={page} dark={menuOpen} />
            <a
              href={bizHref(locale, "contact", "form")}
              className="ml-4 hidden h-full items-center gap-2 bg-ink px-7 text-[16px] font-bold text-white transition-colors hover:bg-step-4 xl:inline-flex"
            >
              {ui.consult[locale]}
            </a>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="bz-mobile-menu"
              aria-label={menuOpen ? ui.close[locale] : ui.menu[locale]}
              onClick={() => setMenuOpen((v) => !v)}
              className={`ml-2 grid h-full w-[72px] place-items-center xl:hidden ${menuOpen ? "text-white" : "text-ink"}`}
            >
              <span aria-hidden="true" className="relative block h-[14px] w-6">
                <span className={`absolute left-0 h-[2px] w-6 bg-current transition-all duration-300 ${menuOpen ? "top-[6px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[6px] h-[2px] bg-current transition-all duration-300 ${menuOpen ? "w-0" : "w-4"}`} />
                <span className={`absolute left-0 h-[2px] w-6 bg-current transition-all duration-300 ${menuOpen ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 좁은 화면 메뉴 — 오른쪽에서 펼쳐진다 */}
      <div
        id="bz-mobile-menu"
        inert={!menuOpen}
        className="fixed inset-0 z-[110] overflow-y-auto bg-night text-white transition-[clip-path] duration-500 ease-stroke xl:hidden"
        style={{ clipPath: menuOpen ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
      >
        <div className="flex min-h-full flex-col px-[var(--gutter)] pb-28 pt-[calc(var(--header-h)+20px)]">
          <ul className="flex-1">
            {nav.map((item) => (
              <li key={item.page} className="border-b border-white/14 py-5 sm:flex sm:items-baseline sm:gap-10">
                <a href={bizHref(locale, item.page)} onClick={closeMenu} className="block shrink-0 text-[25px] font-bold tracking-[-0.04em] sm:w-[260px]">
                  {item.label[locale]}
                </a>
                <ul className="mt-2 flex flex-wrap gap-x-5 sm:mt-0">
                  {item.sub.map((s) => (
                    <li key={s.hash}>
                      <a href={bizHref(locale, item.page, s.hash)} onClick={closeMenu} className="block py-1.5 text-[15px] text-white/72">
                        {s.label[locale]}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={bizHref(locale, "contact", "form")} onClick={closeMenu} className="bz-btn bz-btn-teal">
              {ui.consult[locale]}
            </a>
            <a href={groupHref(locale)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-3 text-[15px] font-bold text-white/80">
              {ui.group[locale]} <Icon name="out" size={16} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
