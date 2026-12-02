"use client";

import { useState, type FormEvent } from "react";
import { asset, IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import { businesses, type Locale } from "@/drafts/v6/content/businesses";
import { channelsContent } from "@/drafts/v6/content/group";

type Props = {
  locale: Locale;
};

/**
 * 섹션 6 — 사업별 단일 공식 홈페이지 연결 + 간결한 그룹 일반 문의 (Pure White #FFFFFF)
 * - 중복 SNS 배지를 제거하고, 각 사업 카드당 단일 '홈페이지 바로가기 ↗' 링크로 정갈하게 구성
 */
export default function Channels({ locale }: Props) {
  const t = channelsContent[locale];
  const basePrefix = locale === "en" ? "/v6/en" : "/v6";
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

  return (
    <section id="channels" data-rail-theme="light" className="relative bg-paper py-24 text-ink sm:py-28">
      <div className="v6-wrap">
        <div className="flex flex-col justify-between gap-5 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="v6-eyebrow">{t.eyebrow}</p>
            <h2 className="v6-section-heading mt-3.5 text-ink">{t.title}</h2>
          </div>
          <p className="max-w-[50ch] text-[15.5px] leading-[1.78] text-ink-soft">{t.lead}</p>
        </div>

        {/* 1) 사업별 단일 공식 홈페이지 연결 3열 */}
        <div className="grid gap-6 lg:grid-cols-3">
          {businesses.map((biz) => (
            <a
              key={biz.slug}
              href={asset(`${basePrefix}/${biz.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between border border-hairline bg-paper p-8 transition-all duration-300 hover:border-ink hover:bg-stone/40 sm:p-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: biz.theme.accent }}
              />

              <div>
                <div className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="font-bold tabular-nums" style={{ color: biz.theme.deep }}>
                    {biz.stepNo} · {biz.pillarLabel[locale]}
                  </span>
                  <span className="font-medium text-ink-mute">{biz.subdomain}</span>
                </div>

                <h3 className="mt-4 text-[22px] font-bold tracking-[-0.028em] text-ink">{biz.name[locale]}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.72] text-ink-soft">{biz.shortDesc[locale]}</p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5 text-[14px] font-bold text-ink group-hover:text-bronze">
                <span>{biz.ctaLabel[locale]}</span>
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center bg-navy text-white transition-colors group-hover:bg-bronze"
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* 2) 슬림한 그룹 대표 연락처 + 접이식 일반 문의 */}
        <div className="mt-8 border border-hairline bg-stone p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-[20px] font-bold tracking-[-0.025em] text-ink">{t.generalTitle}</h3>
              <p className="mt-1.5 text-[14.5px] text-ink-soft">{t.generalDesc}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px]">
              <div>
                <span className="mr-2 text-[12px] font-bold text-ink-mute">{t.phoneLabel}</span>
                <span className="font-bold tabular-nums text-ink">
                  {contact.masked ? contact.phone : <a href={contact.phoneHref}>{contact.phone}</a>}
                </span>
              </div>
              <div>
                <span className="mr-2 text-[12px] font-bold text-ink-mute">{t.emailLabel}</span>
                <span className="font-bold text-ink">
                  {contact.masked ? contact.email : <a href={contact.emailHref}>{contact.email}</a>}
                </span>
              </div>
              <div>
                <span className="mr-2 text-[12px] font-bold text-ink-mute">{t.addressLabel}</span>
                <span className="font-medium text-ink-soft">{displayAddress}</span>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen((v) => !v)}
                aria-expanded={formOpen}
                className="inline-flex h-10 items-center gap-2 border border-navy bg-navy px-5 text-[13px] font-bold text-white transition-colors hover:border-bronze hover:bg-bronze"
              >
                <span>{formOpen ? t.closeFormBtn : t.openFormBtn}</span>
                <span aria-hidden="true">{formOpen ? "−" : "+"}</span>
              </button>
            </div>
          </div>

          {formOpen && (
            <form onSubmit={onSubmit} className="mt-7 border-t border-hairline pt-7">
              {IS_DRAFT && <p className="mb-4 text-[13px] font-medium text-bronze">{t.form.draftNotice}</p>}

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="v6-name" className="block text-[12.5px] font-bold text-ink">
                    {t.form.nameLabel} *
                  </label>
                  <input
                    id="v6-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.form.namePlaceholder}
                    className="mt-1.5 w-full border border-hairline-strong bg-paper px-4 py-2.5 text-[14.5px] text-ink placeholder:text-ink-mute/60 focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="v6-org" className="block text-[12.5px] font-bold text-ink">
                    {t.form.orgLabel}
                  </label>
                  <input
                    id="v6-org"
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={t.form.orgPlaceholder}
                    className="mt-1.5 w-full border border-hairline-strong bg-paper px-4 py-2.5 text-[14.5px] text-ink placeholder:text-ink-mute/60 focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="v6-contact" className="block text-[12.5px] font-bold text-ink">
                    {t.form.contactLabel} *
                  </label>
                  <input
                    id="v6-contact"
                    type="text"
                    required
                    value={replyTo}
                    onChange={(e) => setReplyTo(e.target.value)}
                    placeholder={t.form.contactPlaceholder}
                    className="mt-1.5 w-full border border-hairline-strong bg-paper px-4 py-2.5 text-[14.5px] text-ink placeholder:text-ink-mute/60 focus:border-navy focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="v6-message" className="block text-[12.5px] font-bold text-ink">
                  {t.form.messageLabel} *
                </label>
                <textarea
                  id="v6-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.form.messagePlaceholder}
                  className="mt-1.5 w-full border border-hairline-strong bg-paper px-4 py-2.5 text-[14.5px] text-ink placeholder:text-ink-mute/60 focus:border-navy focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-11 items-center gap-2 bg-navy px-7 text-[14px] font-bold text-white transition-colors hover:bg-bronze disabled:opacity-60"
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
      </div>
    </section>
  );
}
