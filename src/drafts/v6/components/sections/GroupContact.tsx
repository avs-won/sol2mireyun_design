"use client";

import { useState, type FormEvent } from "react";
import { asset, IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import type { Locale } from "@/drafts/v6/content/businesses";
import { contactContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

/**
 * 푸터 상단에 흡수된 그룹 일반 문의 (미드나잇 네이비 인셋 위)
 * - 기존 Channels 섹션의 사업별 카드 3개는 Businesses 파노라마와 중복되어 제거하고,
 *   대표 연락처 + 접이식 문의 양식만 남겼습니다. (2026-12-08 심플화)
 * - 시안 배포(IS_DRAFT)에서는 연락처 마스킹 · 메일 발송 비활성화 유지
 */
export default function GroupContact({ locale }: Props) {
  const t = contactContent[locale];
  const displayAddress = locale === "en" ? (contact.masked ? "Gangnam-gu, Seoul, Korea" : t.addressEn) : contact.address;

  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (IS_DRAFT) {
      setStatus("done");
      setFeedback(t.form.draftSuccess);
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch(asset("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: org ? `${name} (${org})` : name,
          contact: replyTo,
          topic: locale === "ko" ? "미래연 그룹 일반 문의" : "Mireyun Group General Inquiry",
          message,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setFeedback(t.form.sentSuccess);
      setName("");
      setOrg("");
      setReplyTo("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(t.form.sentError);
    }
  }

  const inputClass =
    "mt-1.5 w-full border border-white/20 bg-white/5 px-4 py-2.5 text-[14.5px] text-white placeholder:text-white/35 focus:border-bronze-light focus:outline-none";

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(22px,2vw,30px)] font-bold tracking-[-0.03em] text-white">{t.generalTitle}</h2>
          <p className="mt-2.5 max-w-[44ch] text-[15px] leading-[1.7] text-white/65">{t.generalDesc}</p>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7 lg:flex-row lg:items-end lg:justify-end">
          <dl className="grid gap-x-8 gap-y-2 text-[14px] sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_auto]">
            <dt className="text-[12.5px] font-bold text-white/45">{t.phoneLabel}</dt>
            <dd className="font-semibold tabular-nums text-white">
              {contact.masked ? contact.phone : <a href={contact.phoneHref}>{contact.phone}</a>}
            </dd>
            <dt className="text-[12.5px] font-bold text-white/45">{t.emailLabel}</dt>
            <dd className="font-semibold text-white">
              {contact.masked ? contact.email : <a href={contact.emailHref}>{contact.email}</a>}
            </dd>
            <dt className="text-[12.5px] font-bold text-white/45">{t.addressLabel}</dt>
            <dd className="text-white/75">{displayAddress}</dd>
          </dl>

          <button
            type="button"
            onClick={() => setFormOpen((v) => !v)}
            aria-expanded={formOpen}
            aria-controls="v6-contact-form"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-white px-6 text-[14px] font-bold text-navy transition-colors hover:bg-bronze-light"
          >
            <span>{formOpen ? t.closeFormBtn : t.openFormBtn}</span>
            <span aria-hidden="true">{formOpen ? "−" : "+"}</span>
          </button>
        </div>
      </div>

      {formOpen && (
        <form id="v6-contact-form" onSubmit={onSubmit} className="mt-9 border-t border-white/15 pt-8">
          {IS_DRAFT && <p className="mb-4 text-[13px] font-medium text-bronze-light">{t.form.draftNotice}</p>}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="v6-name" className="block text-[12.5px] font-bold text-white/80">
                {t.form.nameLabel} *
              </label>
              <input
                id="v6-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.form.namePlaceholder}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="v6-org" className="block text-[12.5px] font-bold text-white/80">
                {t.form.orgLabel}
              </label>
              <input
                id="v6-org"
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder={t.form.orgPlaceholder}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="v6-contact" className="block text-[12.5px] font-bold text-white/80">
                {t.form.contactLabel} *
              </label>
              <input
                id="v6-contact"
                type="text"
                required
                value={replyTo}
                onChange={(e) => setReplyTo(e.target.value)}
                placeholder={t.form.contactPlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="v6-message" className="block text-[12.5px] font-bold text-white/80">
              {t.form.messageLabel} *
            </label>
            <textarea
              id="v6-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.form.messagePlaceholder}
              className={inputClass}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex h-11 items-center gap-2 bg-white px-7 text-[14px] font-bold text-navy transition-colors hover:bg-bronze-light disabled:opacity-60"
            >
              {status === "sending" ? t.form.sendingLabel : t.form.submitLabel}
              <span aria-hidden="true">→</span>
            </button>
            {feedback && (
              <p
                role="status"
                className={`px-4 py-2 text-[13.5px] font-semibold ${
                  status === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"
                }`}
              >
                {feedback}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
