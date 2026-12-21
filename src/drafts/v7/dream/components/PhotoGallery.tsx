"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/env";
import type { Locale } from "../i18n";
import { galleryHeads, type GalleryItem } from "../content/gallery";
import { formatNewsDate } from "../content/news";

/**
 * 현장 사진 자료 — 그리드 + 크게 보기(<dialog>)
 *  - variant "home": 첫 장을 크게 둔 6칸 모자이크
 *  - variant "full": 소식 페이지의 전체 그리드
 * 원본이 가로 820px 이하라 한 장을 화면 가득 늘리지 않고, 크게 보기도 최대 820px로 둔다.
 */
export default function PhotoGallery({
  locale,
  items,
  variant = "full",
  dark = false,
}: {
  locale: Locale;
  items: GalleryItem[];
  variant?: "home" | "full";
  dark?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = useCallback((i: number) => {
    setOpen(i);
    const d = dialogRef.current;
    if (d && !d.open) {
      d.showModal();
      (window as unknown as { __v7lenis?: { stop: () => void } }).__v7lenis?.stop();
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => {
      setOpen(null);
      (window as unknown as { __v7lenis?: { start: () => void } }).__v7lenis?.start();
    };
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  }, [step]);

  const cur = open === null ? null : items[open];
  const meta = (it: GalleryItem) => (it.date ? formatNewsDate(it.date, locale) : "");

  return (
    <>
      <ul
        className={
          variant === "home"
            ? "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(0,220px))]"
            : "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
        }
      >
        {items.map((it, i) => (
          <li
            key={it.id}
            data-dr-reveal
            className={variant === "home" && i === 0 ? "col-span-2 lg:row-span-2" : undefined}
          >
            <button
              type="button"
              onClick={() => show(i)}
              className={`group relative block w-full overflow-hidden rounded-[20px] text-left ${
                variant === "home" ? "aspect-square lg:aspect-auto lg:h-full" : "aspect-square"
              } ${dark ? "bg-white/8" : "bg-blush"}`}
              aria-label={`${it.title[locale]}${meta(it) ? ` · ${meta(it)}` : ""}`}
            >
              <Image
                src={asset(it.image)}
                alt=""
                fill
                sizes={
                  variant === "home" && i === 0 ? "(max-width: 1024px) 92vw, 46vw" : "(max-width: 768px) 46vw, 23vw"
                }
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                {meta(it) && (
                  <span className="block text-[11.5px] font-bold tracking-[0.04em] text-rose">{meta(it)}</span>
                )}
                <span
                  className={`mt-1 block font-bold leading-[1.35] tracking-[-0.03em] ${
                    variant === "home" && i === 0 ? "text-[18px] sm:text-[22px]" : "text-[14px] sm:text-[15.5px]"
                  }`}
                >
                  {it.title[locale]}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={cur ? cur.title[locale] : galleryHeads.title[locale]}
        className="dr-lightbox m-auto border-0 outline-none w-[min(92vw,900px)] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-plum/85 backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        {cur && (
          <figure className="relative">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[820px] overflow-hidden rounded-[20px] bg-plum">
              <Image
                key={cur.id}
                src={asset(cur.image)}
                alt={cur.title[locale]}
                fill
                sizes="(max-width: 900px) 92vw, 820px"
                className="object-contain"
              />
            </div>
            <figcaption className="mx-auto mt-5 flex max-w-[820px] flex-wrap items-start justify-between gap-4">
              <div className="max-w-[56ch]">
                <p className="text-[12.5px] font-bold tracking-[0.04em] text-rose">
                  {meta(cur) || galleryHeads.title[locale]}
                  <span className="ml-3 text-white/60">
                    {(open ?? 0) + 1} / {items.length}
                  </span>
                </p>
                <p className="mt-1.5 text-[19px] font-bold tracking-[-0.03em]">{cur.title[locale]}</p>
                <p className="mt-1.5 text-[14.5px] leading-[1.7] text-white/75">{cur.caption[locale]}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={galleryHeads.prev[locale]}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-wine"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={galleryHeads.next[locale]}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-wine"
                >
                  →
                </button>
              </div>
            </figcaption>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={galleryHeads.close[locale]}
              className="absolute -top-14 right-0 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[20px] text-wine sm:-right-2"
            >
              ×
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
