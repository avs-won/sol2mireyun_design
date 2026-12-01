"use client";

import { useEffect } from "react";
import type { Locale } from "@/drafts/v5/content/affiliates";
import Header from "./Header";
import FloatingNav from "./FloatingNav";
import Hero from "./sections/Hero";
import Vision from "./sections/Vision";
import Affiliates from "./sections/Affiliates";
import OneStop from "./sections/OneStop";
import Stories from "./sections/Stories";
import Insights from "./sections/Insights";
import Leadership from "./sections/Leadership";
import Connect from "./sections/Connect";
import Footer from "./sections/Footer";

type Props = {
  locale: Locale;
};

export default function GroupPage({ locale }: Props) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <Header locale={locale} />
      <FloatingNav locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <Affiliates locale={locale} />
        <Vision locale={locale} />
        <OneStop locale={locale} />
        <Stories locale={locale} />
        <Insights locale={locale} />
        <Leadership locale={locale} />
        <Connect locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
