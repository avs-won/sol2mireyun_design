"use client";

import { useEffect, useState, type FormEvent } from "react";
import { asset, IS_DRAFT } from "@/lib/env";
import type { Locale } from "../i18n";
import { formCopy } from "../content/home";
import { DIAG_EVENT, DIAG_STORAGE_KEY } from "./Diagnosis";
import { Arrow } from "./ui";

/**
 * 특허 상담 신청 폼 — `/api/contact`(Resend) 계약: { name, email, phone, message, topics, company(허니팟) }
 * 시안 배포(IS_DRAFT)에서는 보내지 않고 안내만 한다(AGENTS.md 검수 배포 규칙).
 */
export default function ContactForm({ locale }: { locale: Locale }) {
  const t = formCopy[locale];
  const [topics, setTopics] = useState<string[]>([]);
  const [diag, setDiag] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  // 다른 페이지에서 진단하고 왔거나, 같은 페이지에서 방금 끝낸 경우 모두 결과를 붙인다
  useEffect(() => {
    const read = () => {
      try {
        const v = sessionStorage.getItem(DIAG_STORAGE_KEY);
        if (v) setDiag(v);
      } catch {
        /* 무시 */
      }
    };
    read();
    window.addEventListener(DIAG_EVENT, read);
    return () => window.removeEventListener(DIAG_EVENT, read);
  }, []);

  const toggle = (v: string) => setTopics((ts) => (ts.includes(v) ? ts.filter((x) => x !== v) : [...ts, v]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (IS_DRAFT) {
      setStatus("done");
      setFeedback(t.draftDone);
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
          message: diag ? `${message}\n\n[${locale === "ko" ? "특허 사전진단" : "Patentability check"}]\n${diag}` : message,
          topics: [locale === "ko" ? "특허법률사무소" : "Patent & Law", ...topics],
          company: fd.get("company"),
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setFeedback(t.done);
      form.reset();
      setTopics([]);
      try {
        sessionStorage.removeItem(DIAG_STORAGE_KEY);
      } catch {
        /* 무시 */
      }
      setDiag(null);
    } catch {
      setStatus("error");
      setFeedback(t.error);
    }
  }

  const input =
    "mt-2 w-full border-0 border-b border-line-strong bg-transparent px-0 py-2.5 text-[16px] text-ink placeholder:text-ink-mute/70 transition-colors focus:border-forest focus:outline-none focus:ring-0";
  const label = "block text-[13px] font-bold text-ink-soft";

  return (
    <form onSubmit={onSubmit} className="rounded-[24px] border border-line bg-paper p-6 sm:p-9" noValidate={false}>
      <fieldset>
        <legend className={label}>{t.topicsLabel}</legend>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {t.topics.map((tp) => (
            <button
              key={tp}
              type="button"
              aria-pressed={topics.includes(tp)}
              onClick={() => toggle(tp)}
              className="ip-chip rounded-full border border-line-strong px-3.5 py-2 text-[13.5px] font-bold text-ink-soft transition-colors hover:border-forest hover:text-forest"
            >
              {tp}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className={label}>
            {t.name} <span className="text-forest">*</span>
          </span>
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block">
          <span className={label}>{t.org}</span>
          <input name="org" autoComplete="organization" className={input} />
        </label>
        <label className="block">
          <span className={label}>
            {t.email} <span className="text-forest">*</span>
          </span>
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="block">
          <span className={label}>{t.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" className={input} />
        </label>
      </div>
      <label className="mt-7 block">
        <span className={label}>
          {t.message} <span className="text-forest">*</span>
        </span>
        <textarea name="message" required rows={5} placeholder={t.messagePh} className={`${input} resize-y`} />
      </label>
      {/* 봇 방지용 숨은 칸 */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {diag && (
        <div className="mt-6 rounded-xl border-l-2 border-forest bg-mist px-4 py-3">
          <p className="text-[13px] font-bold text-forest">✓ {t.diagAttached}</p>
          <pre className="mt-1.5 whitespace-pre-wrap font-sans text-[12.5px] leading-[1.65] text-ink-soft">{diag}</pre>
        </div>
      )}

      <p className="mt-6 text-[12.5px] leading-[1.6] text-ink-mute">{t.privacy}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button type="submit" disabled={status === "sending"} className="ip-btn ip-btn-forest disabled:opacity-60">
          {status === "sending" ? t.sending : t.submit} <Arrow />
        </button>
        {feedback && (
          <p role="status" className={`text-[14px] font-semibold ${status === "error" ? "text-[#b3261e]" : "text-forest"}`}>
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
