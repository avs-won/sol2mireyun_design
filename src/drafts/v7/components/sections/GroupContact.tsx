"use client";

import { useState, type FormEvent } from "react";
import { asset, IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import type { Locale } from "@/drafts/v7/content/businesses";
import { contactContent } from "@/drafts/v7/content/group";

type Props = {
  locale: Locale;
};

/**
 * 스톤(#E6E3DC) 푸터 상단 그룹 일반 문의 (v7 — Vantoora·AMD Group 아키텍처럴 3px 마감)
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
    "mt-1.5 w-full border border-line-strong bg-paper px-4 py-2.5 text-[14.5px] text-ink placeholder:text-ink-mute/70 transition-colors focus:border-ink focus:outline-none";

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(22px,2.1vw,30px)] font-bold tracking-[-0.032em] text-ink">{t.generalTitle}</h2>
          <p className="mt-2.5 max-w-[44ch] text-[15px] leading-[1.7] text-ink-soft">{t.generalDesc}</p>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7 lg:flex-row lg:items-end lg:justify-end">
          <dl className="grid gap-x-7 gap-y-2 text-[14px] sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_auto]">
            <dt className="text-[12.5px] font-semibold text-ink-mute">{t.phoneLabel}</dt>
            <dd className="font-semibold tabular-nums text-ink">
              {contact.masked ? contact.phone : <a href={contact.phoneHref}>{contact.phone}</a>}
            </dd>
            <dt className="text-[12.5px] font-semibold text-ink-mute">{t.emailLabel}</dt>
            <dd className="font-semibold text-ink">
              {contact.masked ? contact.email : <a href={contact.emailHref}>{contact.email}</a>}
            </dd>
            <dt className="text-[12.5px] font-semibold text-ink-mute">{t.addressLabel}</dt>
            <dd className="text-ink-soft">{displayAddress}</dd>
          </dl>

          <button
            type="button"
            onClick={() => setFormOpen((v) => !v)}
            aria-expanded={formOpen}
            aria-controls="v7-contact-form"
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2.5 bg-obsidian px-6 text-[14px] font-semibold text-paper transition-colors hover:bg-[#232931]"
          >
            <span className="v7-roll">
              <span className="v7-roll-track">
                <span className="v7-roll-copy">{formOpen ? t.closeFormBtn : t.openFormBtn}</span>
                <span aria-hidden="true" className="v7-roll-clone">
                  {formOpen ? t.closeFormBtn : t.openFormBtn}
                </span>
              </span>
            </span>
            <span aria-hidden="true">{formOpen ? "−" : "+"}</span>
          </button>
        </div>
      </div>

      <div id="v7-contact-form" data-open={formOpen} className="v7-accordion" aria-hidden={!formOpen}>
        <div>
          <form onSubmit={onSubmit} className="mt-8 border border-line bg-paper p-6 sm:p-8">
            {IS_DRAFT && <p className="mb-5 text-[13px] font-medium text-ink-mute">{t.form.draftNotice}</p>}

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="v7-name" className="block text-[12.5px] font-semibold text-ink">
                  {t.form.nameLabel} *
                </label>
                <input
                  id="v7-name"
                  type="text"
                  required
                  tabIndex={formOpen ? 0 : -1}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.form.namePlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="v7-org" className="block text-[12.5px] font-semibold text-ink">
                  {t.form.orgLabel}
                </label>
                <input
                  id="v7-org"
                  type="text"
                  tabIndex={formOpen ? 0 : -1}
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={t.form.orgPlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="v7-contact" className="block text-[12.5px] font-semibold text-ink">
                  {t.form.contactLabel} *
                </label>
                <input
                  id="v7-contact"
                  type="text"
                  required
                  tabIndex={formOpen ? 0 : -1}
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                  placeholder={t.form.contactPlaceholder}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="v7-message" className="block text-[12.5px] font-semibold text-ink">
                {t.form.messageLabel} *
              </label>
              <textarea
                id="v7-message"
                rows={3}
                required
                tabIndex={formOpen ? 0 : -1}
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
                tabIndex={formOpen ? 0 : -1}
                className="inline-flex h-11 items-center gap-2 bg-obsidian px-7 text-[14px] font-semibold text-paper transition-colors hover:bg-[#232931] disabled:opacity-60"
              >
                {status === "sending" ? t.form.sendingLabel : t.form.submitLabel}
                <span aria-hidden="true">→</span>
              </button>
              {feedback && (
                <p
                  role="status"
                  className={`px-4 py-2 text-[13.5px] font-semibold ${
                    status === "error" ? "bg-red-50 text-red-700" : "bg-stone text-ink"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
