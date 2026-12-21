import { contact } from "@/content/site";
import { groupHref, type Locale } from "../i18n";
import { affiliates, ceoCopy, credentials, greeting, location, network, overview } from "../content/company";
import { trust } from "../content/home";
import BizShell from "../components/BizShell";
import PageHero from "../components/PageHero";
import { ServiceHead } from "../components/ServiceBlock";
import { addressFor } from "../components/Footer";
import { Icon, Lines } from "../components/ui";

const copy = {
  group: { ko: "관계사", en: "Affiliates" },
  visit: { ko: "홈페이지", en: "Visit site" },
  location: { ko: "오시는 길", en: "Location" },
  map: { ko: "지도에서 보기", en: "Open in map" },
};

const TONE = ["#2349a0", "#157cab", "#12aebf"];

export default function AboutPage({ locale }: { locale: Locale }) {
  const rows: Array<[string, string]> = [...overview.rows.map((r): [string, string] => [r.k[locale], r.v[locale]]), [location.address[locale], addressFor(locale)]];

  return (
    <BizShell locale={locale} page="about">
      <PageHero locale={locale} page="about" />

      <section id="greeting" className="bz-container py-16 sm:py-24 lg:py-28">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="text-[16px] font-bold text-teal-deep">{greeting.title[locale]}</p>
            <h2 className="mt-3 text-[clamp(25px,2.6vw,38px)] font-bold leading-[1.45] tracking-[-0.045em]">
              <Lines text={greeting.headline[locale]} />
            </h2>
          </div>
          <div data-bz-reveal className="max-w-[44em]">
            <div className="space-y-5 text-[17.5px] leading-[1.9] text-ink-soft">
              {greeting.body[locale].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-9 text-[16.5px] text-ink-soft">
              {greeting.sign[locale]} <b className="ml-2 text-[22px] font-bold tracking-[-0.02em] text-ink">{ceoCopy.name[locale]}</b>
            </p>
          </div>
        </div>

        <h3 className="mt-20 text-[21px] font-bold tracking-[-0.035em] sm:mt-24">{greeting.career[locale]}</h3>
        <ol data-bz-reveal className="mt-5 grid gap-x-8 gap-y-9 md:grid-cols-3">
          {ceoCopy.path.map((p, i) => (
            <li key={p.period.ko} className="border-t-[4px] pt-5" style={{ borderColor: TONE[i] }}>
              <p className="text-[17px] tabular-nums text-ink-mute">{p.period[locale]}</p>
              <p className="mt-1.5 text-[19px] font-bold leading-[1.5] tracking-[-0.035em]">{p.title[locale]}</p>
              <p className="mt-1 text-[16px] leading-[1.7] text-ink-soft">{p.note[locale]}</p>
            </li>
          ))}
        </ol>
        <dl data-bz-reveal className="mt-12 grid gap-x-8 gap-y-3 border-t border-line-strong pt-6 text-[16px] leading-[1.75] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <dt className="font-bold">{ceoCopy.advisoryLabel[locale]}</dt>
          <dd>
            <ul className="grid gap-x-8 gap-y-1.5 text-ink-soft sm:grid-cols-2">
              {ceoCopy.advisory[locale].map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </dd>
        </dl>
      </section>

      <section id="overview" className="bg-fog py-16 sm:py-24">
        <div className="bz-container grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <ServiceHead title={overview.title[locale]} />
          <div>
            <dl data-bz-reveal className="border-t-2 border-ink text-[17px] leading-[1.7]">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-x-6 gap-y-0.5 border-b border-line-strong/70 py-4 sm:grid-cols-[120px_1fr]">
                  <dt className="font-bold">{k}</dt>
                  <dd className="text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
            <dl data-bz-reveal className="mt-10 grid gap-2 sm:grid-cols-2">
              {overview.mission.map((m, i) => (
                <div key={m.head.ko} className={`rounded-md p-7 ${i === 0 ? "bg-ink text-white" : "bg-paper"}`}>
                  <dt className={`text-[15.5px] font-bold ${i === 0 ? "text-teal" : "text-teal-deep"}`}>{m.head[locale]}</dt>
                  <dd className="mt-2 text-[19px] font-bold leading-[1.6] tracking-[-0.03em]">{m.body[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="group" className="bz-container py-16 sm:py-24 lg:py-28">
        <ServiceHead title={copy.group[locale]} className="pb-9" />
        <ul data-bz-reveal className="grid gap-2 lg:grid-cols-3">
          {affiliates.map((g) => {
            const here = g.id === "biz";
            const body = (
              <>
                <p className={`text-[15.5px] font-bold ${here ? "text-teal" : "text-teal-deep"}`}>{g.field[locale]}</p>
                <p className="mt-2 text-[23px] font-bold leading-[1.4] tracking-[-0.04em]">{g.name[locale]}</p>
                <p className={`mt-3 text-[16.5px] leading-[1.75] ${here ? "text-white/80" : "text-ink-soft"}`}>{g.body[locale]}</p>
                {!here && (
                  <p className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15.5px] font-bold">
                    {copy.visit[locale]}
                    <Icon name="out" size={16} className="bz-arrow" />
                  </p>
                )}
              </>
            );
            return (
              <li key={g.id}>
                {here ? (
                  <div className="flex h-full min-h-[250px] flex-col rounded-md bg-ink p-7 text-white sm:p-9">{body}</div>
                ) : (
                  <a
                    href={groupHref(locale, g.id as "ip" | "dream")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full min-h-[250px] flex-col rounded-md bg-fog p-7 transition-colors hover:bg-sky sm:p-9"
                  >
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section id="partners" className="bg-ink py-16 text-white sm:py-24">
        <div className="bz-container">
          <ServiceHead title={trust.title[locale].replace(/\{\/?b\}/g, "")} className="pb-9" />
          <h3 className="text-[17px] font-bold text-teal">{trust.credentials[locale]}</h3>
          <ul data-bz-reveal className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c) => (
              <li key={c.text.ko} className="border-t-[3px] border-teal pt-4">
                <p className="text-[15px] text-white/72">{c.kind[locale]}</p>
                <p className="mt-1 text-[18px] font-bold leading-[1.55] tracking-[-0.03em] lg:whitespace-pre-line">{c.text[locale]}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-16 text-[17px] font-bold text-teal">{trust.network[locale]}</h3>
          <ul data-bz-reveal className="mt-4 border-t border-white/30">
            {network.map((n) => (
              <li key={n.name.ko} className="grid gap-x-12 gap-y-3 border-b border-white/20 py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div>
                  <h4 className="bz-h3">{n.name[locale]}</h4>
                  <p className="mt-1 text-[16px] leading-[1.7] text-white/72">{n.role[locale]}</p>
                </div>
                <ul className="flex flex-wrap content-center gap-x-7 gap-y-1.5 text-[clamp(17px,1.5vw,21px)] leading-[1.6] tracking-[-0.03em]">
                  {n.items[locale].map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="location" className="bz-container py-16 sm:py-24 lg:py-28">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <ServiceHead title={copy.location[locale]} />
          <div data-bz-reveal>
            <dl className="border-t-2 border-ink text-[17px]">
              {[
                [location.address[locale], addressFor(locale)],
                [location.phone[locale], contact.masked ? contact.phone : <a key="p" href={contact.phoneHref} className="hover:text-teal-deep">{contact.phone}</a>],
                [location.fax[locale], contact.fax],
                [location.email[locale], contact.masked ? contact.email : <a key="e" href={contact.emailHref} className="hover:text-teal-deep">{contact.email}</a>],
              ].map(([k, v]) => (
                <div key={String(k)} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-4 sm:grid-cols-[120px_1fr]">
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
          </div>
        </div>
      </section>
    </BizShell>
  );
}
