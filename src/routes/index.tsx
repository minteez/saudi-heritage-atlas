import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import diriyah from "@/assets/hero-diriyah.jpg";
import hegra from "@/assets/hero-hegra.jpg";
import jeddah from "@/assets/hero-jeddah.jpg";
import asir from "@/assets/hero-asir.jpg";
import { useLang } from "@/lib/i18n";
import { SaudiMap } from "@/components/SaudiMap";
import { Timeline } from "@/components/Timeline";
import { provinces } from "@/data/provinces";
import { articles } from "@/data/articles";
import { collectionPages } from "@/data/collection-pages";
import { getCollection } from "@/data/collections";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saudi Heritage Atlas — History, Places & Culture of Saudi Arabia" },
      { name: "description", content: "An interactive atlas, timeline and museum of Saudi Arabia's history, regions, architecture and heritage." },
      { property: "og:title", content: "Saudi Heritage Atlas" },
      { property: "og:description", content: "An interactive atlas, timeline and museum of Saudi Arabia's history and heritage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const slides = [
  { src: diriyah, key: "home.slide.diriyah" },
  { src: hegra, key: "home.slide.hegra" },
  { src: jeddah, key: "home.slide.jeddah" },
  { src: asir, key: "home.slide.asir" },
] as const;

function Home() {
  const { t, L, lang } = useLang();
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden bg-ink text-ink-foreground">
        {slides.map((s, k) => (
          <img key={s.key} src={s.src} alt={t(s.key)} width={1920} height={1088}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${k === i ? "opacity-60 ken-burns" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16">
          <p className="eyebrow fade-up">{slides[i] ? t(slides[i].key) : ""}</p>
          <h1 className="mt-4 max-w-5xl text-6xl leading-[0.95] md:text-8xl fade-up">{t("brand.title")}</h1>
          <p className="mt-6 max-w-2xl text-lg opacity-80 fade-up">{t("home.subtitle")}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link to="/history" className="bg-primary px-5 py-3 text-primary-foreground">{t("home.exploreHistory")}</Link>
            <Link to="/map" className="border border-ink-foreground/40 px-5 py-3">{t("home.exploreMap")}</Link>
            <Link to="/provinces" className="border border-ink-foreground/40 px-5 py-3">{t("home.exploreProvinces")}</Link>
            <Link to="/collections" className="border border-ink-foreground/40 px-5 py-3">{t("home.exploreHeritage")}</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="eyebrow">{t("home.atlasEyebrow")}</p>
        <h2 className="mt-3 mb-8 text-4xl md:text-5xl">{t("home.atlasTitle")}</h2>
        <SaudiMap />
      </section>

      <section className="border-y border-border bg-card pattern-bg">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <p className="eyebrow">{t("home.timeEyebrow")}</p>
          <h2 className="mt-3 mb-8 text-4xl md:text-5xl">{t("home.timeTitle")}</h2>
          <Timeline limit={6} />
          <Link to="/history" className="text-primary underline underline-offset-4">{t("home.fullTimeline")} <span className="dir-arrow inline-block">→</span></Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="eyebrow">{t("home.featuredEyebrow")}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {articles.map((a) => (
            <Link key={a.slug} to="/articles/$slug" params={{ slug: a.slug }} className="group">
              <div className="overflow-hidden"><img src={a.image} alt={L(a.title)} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <p className="eyebrow mt-4">{L(a.kicker)}</p>
              <h3 className="mt-2 text-3xl">{L(a.title)}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">{t("home.livingEyebrow")}</p><h2 className="mt-3 text-4xl md:text-5xl">{t("home.livingTitle")}</h2></div><Button asChild variant="link" className="px-0"><Link to="/collections">{t("home.allCollections")}<ArrowRight className="dir-arrow" /></Link></Button></div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {collectionPages.filter((page) => ["food", "arts-crafts", "music-dance", "clothing"].includes(page.slug)).map((page) => <Link key={page.slug} to="/collections/$slug" params={{ slug: page.slug }} className="group"><img src={page.image} alt={L(page.imageAlt)} width={1536} height={1024} loading="lazy" className="aspect-[4/3] w-full object-cover" /><h3 className="mt-4 text-2xl group-hover:text-primary">{L(getCollection(page.slug)?.name ?? "")}</h3><p className="mt-2 text-sm text-muted-foreground">{L(page.subtitle)}</p></Link>)}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">{t("common.aiImagesNote")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16">
        <p className="eyebrow">{t("home.provincesEyebrow")}</p>
        <div className="mt-6 grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4">
          {provinces.map((p) => (
            <Link key={p.slug} to="/provinces/$slug" params={{ slug: p.slug }} className="bg-background p-5 hover:bg-card">
              <p className="font-display text-xl">{L(p.name)}</p>
              {lang === "en" && <p className="font-arabic text-muted-foreground" lang="ar" dir="rtl">{p.nameAr}</p>}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
