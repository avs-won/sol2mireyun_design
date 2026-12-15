"use client";

import { useEffect, useState } from "react";
import { contact } from "@/content/site";
import { ipHref, type Locale } from "../i18n";
import { Picto, type PictoName } from "./ui";

/**
 * 오른쪽에 떠 있는 빠른 메뉴 (데스크톱) — 사전진단 · 상담 신청 · 전화 · 맨 위로.
 * 그룹 메인의 '히어로 아래 바로가기 바' 대신 특허 사이트는 어느 페이지에서든 닿는 세로 알약으로 둔다.
 */
export default function QuickDock({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ko = locale === "ko";
  const items: Array<{ label: string; href: string; icon: PictoName }> = [
    { label: ko ? "사전진단" : "Self-check", href: ipHref(locale, "contact", "diagnosis"), icon: "search" },
    { label: ko ? "상담 신청" : "Consult", href: ipHref(locale, "contact", "form"), icon: "pen" },
  ];

  return (
    <aside
      aria-label={ko ? "빠른 메뉴" : "Quick menu"}
      className={`fixed right-3 top-1/2 z-[100] hidden -translate-y-1/2 transition-all duration-500 lg:block ${
        show ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-6 opacity-0"
      }`}
    >
      <ul className="flex flex-col items-center gap-1 rounded-full border border-line bg-paper/90 p-1 shadow-[0_18px_40px_-22px_rgba(7,28,21,0.5)] backdrop-blur-xl">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              className="group flex h-[54px] w-[54px] flex-col items-center justify-center gap-1 rounded-full text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <Picto name={it.icon} size={18} />
              <span className="text-[10px] font-bold leading-none">{it.label}</span>
            </a>
          </li>
        ))}
        {!contact.masked && (
          <li>
            <a
              href={contact.phoneHref}
              aria-label={`${ko ? "전화" : "Call"} ${contact.phone}`}
              className="flex h-[54px] w-[54px] flex-col items-center justify-center gap-1 rounded-full text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <Picto name="phone" size={18} />
              <span className="text-[10px] font-bold leading-none">{ko ? "전화" : "Call"}</span>
            </a>
          </li>
        )}
        <li>
          <a
            href="#top"
            aria-label={ko ? "맨 위로" : "Back to top"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-[14px] font-bold text-white transition-colors hover:bg-night"
          >
            ↑
          </a>
        </li>
      </ul>
    </aside>
  );
}
