import { useLang } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { provinces } from "@/data/provinces";

export const Route = createFileRoute("/provinces/")({
  head: () => ({ meta: [
    { title: "The 13 Provinces — Saudi Heritage Atlas" },
    { name: "description", content: "Explore the thirteen administrative regions of Saudi Arabia and their landscapes and heritage." },
    { property: "og:title", content: "The 13 Provinces — Saudi Heritage Atlas" },
    { property: "og:description", content: "The thirteen regions of Saudi Arabia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: function LocalizedPage() {
    const { t, L, lang } = useLang();
    return (
    <>
      <PageHeader eyebrow={t("provinces.eyebrow")} title={t("provinces.title")} crumbs={[{ label: t("nav.provinces") }]} />
      <div className="mx-auto grid max-w-7xl gap-px bg-border px-0 md:grid-cols-3">
        {provinces.map((p) => (
          <Link key={p.slug} to="/provinces/$slug" params={{ slug: p.slug }} className="bg-background p-8 hover:bg-card">
            <p className="eyebrow">{t("provinces.capital")} · {L(p.capital)}</p>
            <h2 className="mt-2 text-3xl">{L(p.name)}</h2>
            {lang === "en" && <p className="font-arabic text-lg text-muted-foreground" lang="ar" dir="rtl">{p.nameAr}</p>}
            <p className="mt-3 text-sm text-muted-foreground">{L(p.landscape)}</p>
          </Link>
        ))}
      </div>
    </>
  );
  },
});
