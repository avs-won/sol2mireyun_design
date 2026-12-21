"use client";

import { useEffect, useState, type FormEvent } from "react";
import { asset, IS_DRAFT } from "@/lib/env";
import type { Locale } from "../i18n";
import { formCopy } from "../content/diagnosis";
import { DIAG_EVENT, DIAG_KEY } from "./Diagnosis";
import { Icon } from "./ui";

/**
 * 상담 신청 폼 — `/api/contact`(Resend) 계약: { name, email, phone, message, topics, company(허니팟) }
 * 시안 배포(IS_DRAFT)에서는 보내지 않고 안내만 한다(AGENTS.md 검수 배포 규칙).
 */
export default function ContactForm({ locale }: { locale: Locale }) {
  const [topics, setTopics] = useState<string[]>([]);
  const [diag, setDiag] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  // 다른 페이지에서 진단하고 왔거나, 같은 페이지에서 방금 끝낸 경우 모두 결과를 붙인다
  useEffect(() => {
    const read = () => {
      try {
        const raw = sessionStorage.getItem(DIAG_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw) as { summary: string; topic?: number };
        setDiag(saved.summary);
        // 진단에서 나온 분야를 상담 분야로 미리 골라 둔다
        const picked = saved.topic === undefined ? undefined : formCopy.topicList[locale][saved.topic];
        if (picked) setTopics((ts) => (ts.includes(picked) ? ts : [...ts, picked]));
      } catch {
        /* 저장소를 쓸 수 없거나 형식이 다르면 붙이지 않는다 */
      }
    };
    read();
    window.addEventListener(DIAG_EVENT, read);
    return () => window.removeEventListener(DIAG_EVENT, read);
  }, [locale]);

  const clearDiag = () => {
    setDiag(null);
    try {
      sessionStorage.removeItem(DIAG_KEY);
    } catch {
      /* 무시 */
    }
  };
  const toggle = (v: string) => setTopics((ts) => (ts.includes(v) ? ts.filter((x) => x !== v) : [...ts, v]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (IS_DRAFT) {
      setStatus("done");
      setFeedback(formCopy.draftDone[locale]);
      return;
    }
    setStatus("sending");
    setFeedback("");
    const org = String(fd.get("org") || "").trim();
    const name = String(fd.get("name") || "").trim();
    const message = String(fd.get("message") || "");
    try {
      const res = await fetch(asset("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: org ? `${name} (${org})` : name,
          email: fd.get("email"),
          phone: fd.get("phone"),
          message: diag ? `${message}\n\n[${locale === "ko" ? "기업 사전진단" : "Company check"}]\n${diag}` : message,
          topics: [locale === "ko" ? "솔투미래연" : "SOL2 MIREYUN", ...topics],
          company: fd.get("company"),
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setFeedback(formCopy.done[locale]);
      form.reset();
      setTopics([]);
      clearDiag();
    } catch {
      setStatus("error");
      setFeedback(formCopy.error[locale]);
    }
  }

  const label = "block text-[15px] font-bold";
  const star = (
    <span aria-hidden="true" className="text-teal-deep">
      {" "}
      *
    </span>
  );

  return (
    <form onSubmit={onSubmit}>
      {diag && (
        <div className="mb-8 rounded-md bg-sky p-5">
          <div className="flex items-start justify-between gap-4">
            <p className="flex items-center gap-2 text-[15.5px] font-bold">
              <Icon name="doc" size={20} className="text-teal-deep" /> {formCopy.attached[locale]}
            </p>
            <button type="button" onClick={clearDiag} className="-my-2 px-2 py-2 text-[14.5px] font-bold text-ink-soft hover:text-ink">
              {formCopy.detach[locale]}
            </button>
          </div>
          <p className="mt-2 whitespace-pre-line text-[14.5px] leading-[1.75] text-ink-soft">{diag}</p>
        </div>
      )}

      <fieldset>
        <legend className={label}>{formCopy.topics[locale]}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {formCopy.topicList[locale].map((tp) => {
            const on = topics.includes(tp);
            return (
              <button
                key={tp}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(tp)}
                className={`min-h-[46px] rounded-md border px-4 py-2 text-[15.5px] font-medium transition-colors ${
                  on ? "border-ink bg-ink text-white" : "border-line-strong hover:border-ink"
                }`}
              >
                {tp}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <label className={label}>
          {formCopy.name[locale]}
          {star}
          <input name="name" required autoComplete="name" className="bz-input font-normal" />
        </label>
        <label className={label}>
          {formCopy.org[locale]}
          <input name="org" autoComplete="organization" className="bz-input font-normal" />
        </label>
        <label className={label}>
          {formCopy.email[locale]}
          {star}
          <input name="email" type="email" required autoComplete="email" className="bz-input font-normal" />
        </label>
        <label className={label}>
          {formCopy.phone[locale]}
          <input name="phone" type="tel" autoComplete="tel" className="bz-input font-normal" />
        </label>
      </div>
      <label className={`${label} mt-6`}>
        {formCopy.message[locale]}
        {star}
        <textarea name="message" required rows={6} placeholder={formCopy.messagePh[locale]} className="bz-input resize-y font-normal" />
      </label>
      {/* 봇 방지용 숨은 칸 */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button type="submit" disabled={status === "sending"} className="bz-btn bz-btn-ink min-w-[180px] disabled:opacity-60">
          {status === "sending" ? formCopy.sending[locale] : formCopy.submit[locale]}
        </button>
        <p className="text-[14.5px] text-ink-mute">{formCopy.privacy[locale]}</p>
      </div>
      <p role="status" className={`mt-4 text-[16px] font-bold leading-[1.65] empty:hidden ${status === "error" ? "text-[#b3261e]" : "text-teal-deep"}`}>
        {feedback}
      </p>
    </form>
  );
}
