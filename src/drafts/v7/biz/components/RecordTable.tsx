"use client";

import { useState } from "react";
import type { Locale } from "../i18n";
import { fieldName, recordUi } from "../content/records";
import type { ResultItem } from "../../ip/content/results";
import { Icon } from "./ui";

const PAGE = 10;

/** 수행실적 표 — 처음 10건을 보여 주고 '더보기'로 이어서 연다 */
export default function RecordTable({ rows, locale, caption }: { rows: ResultItem[]; locale: Locale; caption: string }) {
  const [shown, setShown] = useState(PAGE);
  const all = shown >= rows.length;
  return (
    <div data-bz-reveal>
      <table className="w-full table-fixed border-t-2 border-ink text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-sm:sr-only">
          <tr className="border-b border-line-strong bg-fog text-[15px]">
            <th scope="col" className="w-[200px] px-5 py-3.5 font-bold lg:w-[240px]">
              {recordUi.field[locale]}
            </th>
            <th scope="col" className="px-5 py-3.5 font-bold">
              {recordUi.title[locale]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, shown).map((r) => (
            <tr key={r.ko} className="border-b border-line align-top transition-colors hover:bg-fog max-sm:block max-sm:py-3.5">
              <td className="px-5 py-4 text-[15.5px] leading-[1.6] text-ink-mute max-sm:block max-sm:px-0 max-sm:py-0 max-sm:text-[14px]">{fieldName(r)[locale]}</td>
              <td className="px-5 py-4 text-[17px] font-medium leading-[1.6] tracking-[-0.02em] max-sm:block max-sm:px-0 max-sm:py-0.5 max-sm:text-[16px]">{r[locale]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > PAGE && (
        <div className="mt-7 text-center">
          <button type="button" onClick={() => setShown(all ? PAGE : shown + PAGE)} className="bz-btn bz-btn-line min-w-[190px]">
            {all ? recordUi.less[locale] : recordUi.more[locale]}
            <Icon name="down" size={18} className={`transition-transform ${all ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}
