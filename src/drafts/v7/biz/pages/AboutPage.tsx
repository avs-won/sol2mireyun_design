import { contact } from "@/content/site";
import { groupHref, type Locale } from "../i18n";
import { ceoCopy, company, credentials, groupFlow, location, mission, network } from "../content/company";
import { trust } from "../content/home";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import { addressFor } from "../components/Footer";
import { Icon, Lines, Rich, SectionHead } from "../components/ui";

const copy = {
  group: { ko: "권리에서 사회까지,\n{b}세 법인이 이어집니다{/b}", en: "From rights to society,\n{b}three entities in one line{/b}" },
  here: { ko: "지금 보고 계신 회사", en: "You are here" },
  visit: { ko: "홈페이지", en: "Visit site" },
  network: { ko: "함께 일하는\n{b}기관과 은행{/b}", en: "Institutions and banks\n{b}we work with{/b}" },
  location: { ko: "서울 강남에서\n{b}만나 뵙습니다{/b}", en: "Meet us\n{b}in Gangnam, Seoul{/b}" },
  map: { ko: "지도에서 보기", en: "Open in map" },
};

/** 법인 흐름 칸 — 오른쪽으로 갈수록 한 단씩 올라간다 */
const RISE = ["lg:mt-24", "lg:mt-12", "lg:mt-0"];

export default function AboutPage({ locale }: { locale: Locale }) {
  return (
    <BizShell locale={locale} page="about">
      <PageHero locale={locale} page="about" />

      <section id="mission" className="bz-container py-20 sm:py-28 lg:py-32">
        <p data-bz-words className="max-w-[24em] text-[clamp(23px,2.9vw,42px)] font-light leading-[1.6] tracking-[-0.04em]">
          {mission.statement[locale].split(" ").map((w, i) => (
            <span key={i} data-bz-word>
              {w}{" "}
            </span>
          ))}
        </p>
        <dl data-bz-reveal className="mt-16 grid gap-x-10 gap-y-8 sm:mt-24 lg:grid-cols-3">
          {mission.items.map((m) => (
            <div key={m.head.ko} className="border-t-[3px] border-ink pt-5">
              <dt className="bz-h3">{m.head[locale]}</dt>
              <dd className="mt-2 max-w-[32em] text-[17px] leading-[1.75] text-ink-soft">{m.body[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="group" className="overflow-hidden bg-fog py-20 sm:py-28">
        <div className="bz-container">
          <SectionHead title={copy.group[locale]} className="pb-10 lg:pb-4" />
          <ol data-bz-reveal className="grid gap-2 lg:grid-cols-3">
            {groupFlow.map((g, i) => {
              const here = g.id === "biz";
              const body = (
                <>
                  <p className={`text-[clamp(25px,2.3vw,33px)] font-bold leading-[1.35] tracking-[-0.045em]`}>{g.verb[locale]}</p>
                  <p className={`mt-3 text-[16.5px] leading-[1.75] ${here ? "text-white/80" : "text-ink-soft"}`}>{g.body[locale]}</p>
                  <p className="mt-auto pt-10 text-[17px] font-bold">{g.name[locale]}</p>
                  <p className={`mt-1 inline-flex items-center gap-1.5 text-[15px] ${here ? "text-teal" : "text-teal-deep"}`}>
                    {here ? copy.here[locale] : copy.visit[locale]}
                    {!here && <Icon name="out" size={16} className="bz-arrow" />}
                  </p>
                </>
              );
              return (
                <li key={g.id} className={RISE[i]}>
                  {here ? (
                    <div className="flex h-full min-h-[320px] flex-col rounded-md bg-ink p-7 text-white sm:p-9">{body}</div>
                  ) : (
                    <a
                      href={groupHref(locale, g.id as "ip" | "dream")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full min-h-[320px] flex-col rounded-md bg-paper p-7 transition-colors hover:bg-sky sm:p-9"
                    >
                      {body}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="ceo" className="bz-container py-20 sm:py-28 lg:py-32">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="text-[clamp(26px,3.2vw,46px)] font-light leading-[1.42] tracking-[-0.045em]">
              <Lines text={ceoCopy.statement[locale]} />
            </h2>
            <p className="mt-10 text-[24px] font-bold tracking-[-0.04em]">{ceoCopy.name[locale]}</p>
            <p className="mt-0.5 text-[16px] text-ink-soft">{ceoCopy.role[locale]}</p>
            <div data-bz-reveal className="mt-12 rounded-md bg-fog p-6 sm:p-8">
              <h3 className="text-[16px] font-bold">{ceoCopy.advisoryLabel[locale]}</h3>
              <ul className="mt-3 grid gap-x-8 gap-y-2 text-[16px] leading-[1.65] text-ink-soft sm:grid-cols-2">
                {ceoCopy.advisory[locale].map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
          <ol data-bz-reveal className="self-end">
            {ceoCopy.path.map((p, i) => (
              <li key={p.period.ko} className="relative border-l-[3px] pb-12 pl-7 last:pb-0" style={{ borderColor: ["#2349a0", "#157cab", "#12aebf"][i] }}>
                <p className="text-[clamp(26px,2.4vw,34px)] font-light leading-none tracking-[-0.04em] tabular-nums">{p.period[locale]}</p>
                <p className="mt-4 text-[19px] font-bold leading-[1.5] tracking-[-0.035em]">{p.title[locale]}</p>
                <p className="mt-1 text-[16px] leading-[1.7] text-ink-soft">{p.note[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="network" className="bg-ink py-20 text-white sm:py-28">
        <div className="bz-container">
          <SectionHead title={copy.network[locale]} dark />
          <ul data-bz-reveal className="border-t border-white/30">
            {network.map((n) => (
              <li key={n.name.ko} className="grid gap-x-12 gap-y-4 border-b border-white/20 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-10">
                <div>
                  <h3 className="bz-h3">{n.name[locale]}</h3>
                  <p className="mt-1.5 text-[16px] leading-[1.7] text-white/72">{n.role[locale]}</p>
                </div>
                <ul className="flex flex-wrap content-center gap-x-7 gap-y-1.5 text-[clamp(18px,1.7vw,24px)] font-light leading-[1.6] tracking-[-0.03em]">
                  {n.items[locale].map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <h3 className="mt-20 text-[clamp(22px,2.2vw,30px)] font-light leading-[1.45] tracking-[-0.04em]">
            <Rich text={trust.title[locale].replace("\n", " ")} />
          </h3>
          <ul data-bz-reveal className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c) => (
              <li key={c.text.ko} className="border-t-[3px] border-teal pt-4">
                <p className="text-[15px] font-bold text-teal">{c.kind[locale]}</p>
                <p className="mt-1 text-[17.5px] font-bold leading-[1.55] tracking-[-0.03em] lg:whitespace-pre-line">{c.text[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="location" className="bz-container py-20 sm:py-28 lg:py-32">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <h2 className="bz-h2">
            <Lines text={copy.location[locale]} />
          </h2>
          <div data-bz-reveal>
            <dl className="border-t border-ink text-[17px]">
              {[
                [location.address[locale], addressFor(locale)],
                [location.phone[locale], contact.masked ? contact.phone : <a key="p" href={contact.phoneHref} className="hover:text-teal-deep">{contact.phone}</a>],
                [location.fax[locale], contact.fax],
                [location.email[locale], contact.masked ? contact.email : <a key="e" href={contact.emailHref} className="hover:text-teal-deep">{contact.email}</a>],
              ].map(([k, v]) => (
                <div key={String(k)} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-4">
                  <dt className="font-bold">{k}</dt>
                  <dd className="tabular-nums text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
            {contact.mapHref && (
              <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="bz-btn bz-btn-line mt-7">
                <Icon name="pin" /> {copy.map[locale]}
              </a>
            )}
            <p className="sr-only">{company.name[locale]}</p>
          </div>
        </div>
      </section>
    </BizShell>
  );
}
