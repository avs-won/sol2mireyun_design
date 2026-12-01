"use client";

import { useState, type FormEvent } from "react";
import { asset, IS_DRAFT } from "@/lib/env";
import { contact } from "@/content/site";
import type { Locale } from "@/drafts/v5/content/affiliates";
import { connectContent, socialChannels, type SocialChannel } from "@/drafts/v5/content/group";

type Props = {
  locale: Locale;
};

function ChannelIcon({ id }: { id: SocialChannel["id"] }) {
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "kakao") {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d="M12 4C6.9 4 2.8 7.2 2.8 11.2c0 2.5 1.6 4.7 4.1 6l-.9 3.4c-.1.3.3.6.6.4l3.9-2.6c.5.1 1 .1 1.5.1 5.1 0 9.2-3.2 9.2-7.3S17.1 4 12 4z" />
      </svg>
    );
  }
  if (id === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M20 11.5A8.5 8.5 0 0 1 7.6 19L4 20l1-3.5A8.5 8.5 0 1 1 20 11.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20 11c0-4.1-3.6-7.5-8-7.5S4 6.9 4 11c0 3.7 2.9 6.8 6.8 7.4.3.1.6.2.7.5l.2 1.6c0 .3.3.5.6.3 2.8-1.6 7.7-4.6 7.7-9.8z" />
      <path d="M8.5 11.2h7M8.5 9.2h4.5" strokeLinecap="round" />
    </svg>
  );
}

/** 다크 톤 공식 채널(Instagram · 카카오톡 · WhatsApp · LINE) + 온라인 상담 폼 */
export default function Connect({ locale }: Props) {
  const t = connectContent[locale];
  const [entity, setEntity] = useState(t.entities[0].value);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (IS_DRAFT) {
      setStatus("done");
      setFeedback(t.draftSuccess);
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch(asset("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: company ? `${name} (${company})` : name,
          contact: replyTo,
          topic: entity,
          message,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setFeedback(t.sentSuccess);
      setName("");
      setCompany("");
      setReplyTo("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(t.sentError);
    }
  }

  return (
    <section id="connect" className="relative border-t border-line bg-bg py-24 sm:py-32">
      <div className="v5-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="v5-kicker">{t.kicker}</p>
            <h2 className="v5-section-title mt-3 whitespace-pre-line text-fg">{t.title}</h2>
          </div>
          <p className="text-[16px] leading-[1.78] text-fg-mute lg:col-span-5">{t.lead}</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* 좌측: 공식 소셜·메신저 채널 + 대표 연락처 */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <h3 className="text-[17px] font-bold text-fg">{t.channelsTitle}</h3>
              <div className="mt-5 divide-y divide-line border-y border-line">
                {socialChannels.map((ch) => {
                  const row = (
                    <div className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className="flex size-10 shrink-0 items-center justify-center rounded-xl text-white"
                          style={{ backgroundColor: ch.accent }}
                        >
                          <ChannelIcon id={ch.id} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[15.5px] font-semibold text-fg">{ch.name}</p>
                          <p className="truncate text-[13px] text-fg-mute">{ch.subtitle[locale]}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[12.5px] font-medium text-accent-soft">
                        {ch.href ? "↗" : ch.status[locale]}
                      </span>
                    </div>
                  );

                  return ch.href ? (
                    <a key={ch.id} href={ch.href} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-85">
                      {row}
                    </a>
                  ) : (
                    <div key={ch.id}>{row}</div>
                  );
                })}
              </div>
            </div>

            <dl className="space-y-3 rounded-2xl border border-line bg-surface p-6 text-[14.5px]">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <dt className="text-fg-mute">{t.phoneLabel}</dt>
                <dd className="font-semibold text-fg">
                  {contact.masked ? contact.phone : <a href={contact.phoneHref}>{locale === "en" ? "+82 2 558 9027" : contact.phone}</a>}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <dt className="text-fg-mute">{t.emailLabel}</dt>
                <dd className="font-semibold text-fg">
                  {contact.masked ? contact.email : <a href={contact.emailHref}>{contact.email}</a>}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-fg-mute">{t.addressLabel}</dt>
                <dd className="text-right text-fg-soft">{locale === "en" && !contact.masked ? "3F, Hallim Building, 956-6 Daechi-dong, Gangnam-gu, Seoul, South Korea" : contact.address}</dd>
              </div>
            </dl>
          </div>

          {/* 우측: 온라인 상담 폼 */}
          <div className="rounded-3xl border border-line bg-surface p-7 sm:p-10 lg:col-span-7">
            <h3 className="text-[22px] font-bold tracking-[-0.025em] text-fg">{t.formTitle}</h3>
            {IS_DRAFT && <p className="mt-2.5 text-[13.5px] text-accent-soft">{t.draftNotice}</p>}

            <form onSubmit={onSubmit} className="mt-7 space-y-5">
              <div>
                <label htmlFor="v5-entity" className="block text-[13.5px] font-semibold text-fg-soft">
                  {t.entityLabel}
                </label>
                <select
                  id="v5-entity"
                  value={entity}
                  onChange={(e) => setEntity(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-line-strong bg-bg px-4 py-3.5 text-[15px] text-fg focus:border-accent focus:outline-none"
                >
                  {t.entities.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-[#0d111a] text-fg">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="v5-name" className="block text-[13.5px] font-semibold text-fg-soft">
                    {t.nameLabel} *
                  </label>
                  <input
                    id="v5-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="mt-2 w-full rounded-xl border border-line-strong bg-bg px-4 py-3.5 text-[15px] text-fg placeholder:text-fg-mute/60 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="v5-company" className="block text-[13.5px] font-semibold text-fg-soft">
                    {t.companyLabel}
                  </label>
                  <input
                    id="v5-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.companyPlaceholder}
                    className="mt-2 w-full rounded-xl border border-line-strong bg-bg px-4 py-3.5 text-[15px] text-fg placeholder:text-fg-mute/60 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="v5-contact" className="block text-[13.5px] font-semibold text-fg-soft">
                  {t.contactLabel} *
                </label>
                <input
                  id="v5-contact"
                  type="text"
                  required
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                  placeholder={t.contactPlaceholder}
                  className="mt-2 w-full rounded-xl border border-line-strong bg-bg px-4 py-3.5 text-[15px] text-fg placeholder:text-fg-mute/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="v5-message" className="block text-[13.5px] font-semibold text-fg-soft">
                  {t.messageLabel} *
                </label>
                <textarea
                  id="v5-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="mt-2 w-full rounded-xl border border-line-strong bg-bg px-4 py-3.5 text-[15px] text-fg placeholder:text-fg-mute/60 focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-fg px-8 text-[15px] font-bold text-bg transition-colors hover:bg-accent disabled:opacity-60"
              >
                {status === "sending" ? t.sendingLabel : t.submitLabel}
                <span aria-hidden="true">→</span>
              </button>

              {feedback && (
                <p
                  role="status"
                  className={`rounded-xl px-4 py-3 text-[14px] font-medium ${
                    status === "error"
                      ? "bg-red-950/70 text-red-200"
                      : "bg-emerald-950/70 text-emerald-200"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
