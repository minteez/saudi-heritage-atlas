import { useLang } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { collections } from "@/data/collections";
import { getArticle } from "@/data/articles";
import { getCollectionPage } from "@/data/collection-pages";
import { collectionImages } from "@/data/collection-images";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/collections/")({
  head: () => ({ meta: [
    { title: "Collections — Saudi Heritage Atlas" },
    { name: "description", content: "Archaeology, architecture, food, music, crafts, clothing and more — the growing collections of the atlas." },
    { property: "og:title", content: "Collections — Saudi Heritage Atlas" },
    { property: "og:description", content: "The growing collections of the Saudi Heritage Atlas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: function LocalizedPage() {
    const { t, L, lang } = useLang();
    return (
    <>
      <PageHeader eyebrow={t("collections.eyebrow")} title={t("collections.title")} crumbs={[{ label: t("nav.collections") }]} intro={t("collections.intro")} />
      <div className="mx-auto max-w-7xl space-y-px px-5 py-12">
        {collections.map((c) => {
          const page = getCollectionPage(c.slug);
          const cover = collectionImages[c.slug];
          return (
          <section key={c.slug} id={c.slug} className="grid gap-4 border-b border-border py-8 md:grid-cols-[280px_1fr]">
            <div>
              <h2 className="text-3xl">{L(c.name)}</h2>
              {lang === "en" && <p className="font-arabic text-muted-foreground" lang="ar" dir="rtl">{c.nameAr}</p>}
              {c.status === "expanding" && <p className="mt-2 text-xs uppercase tracking-wider text-primary">{t("collections.beingExpanded")}</p>}
            </div>
            <div>
              {page && <Link to="/collections/$slug" params={{ slug: c.slug }}><img src={page.image} alt={L(page.imageAlt)} width={1536} height={1024} loading="lazy" className="mb-5 aspect-[21/9] w-full object-cover" /></Link>}
              {!page && cover && (
                <figure className="mb-5">
                  <img src={cover.src} alt={L(cover.alt)} width={1536} height={768} loading="lazy" className="aspect-[21/9] w-full object-cover" />
                  <figcaption className="mt-2 text-xs text-muted-foreground">{t("common.aiImageNote")}</figcaption>
                </figure>
              )}
              <p>{L(c.intro)}</p>
              {page ? <Button asChild variant="link" className="mt-3 px-0"><Link to="/collections/$slug" params={{ slug: c.slug }}>{t("common.explore")} {String(L(c.name))}<ArrowRight /></Link></Button> : <p className="mt-3 text-sm text-muted-foreground">{t("collections.planned")} {c.planned.map((topic) => L(topic)).join(" · ")}</p>}
              <div className="mt-3 flex flex-wrap gap-4 text-sm">
                {c.articles?.map((s) => <Link key={s} to="/articles/$slug" params={{ slug: s }} className="text-primary underline">{L(getArticle(s)?.title ?? "")}</Link>)}
              </div>
            </div>
          </section>
        ); })}
      </div>
    </>
  );
  },
});
