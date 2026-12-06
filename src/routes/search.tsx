import { useLang } from "@/lib/i18n";
import { searchAtlas, type SearchEntry } from "@/lib/search";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageHeader } from "@/components/PageHeader";
import { getCollectionPage } from "@/data/collection-pages";

export const Route = createFileRoute("/search")({
  validateSearch: (s) => z.object({ q: z.string().optional().default("") }).parse(s),
  head: () => ({ meta: [
    { title: "Search — Saudi Heritage Atlas" },
    { name: "description", content: "Search places, people, events and collections in the Saudi Heritage Atlas." },
    { property: "og:title", content: "Search — Saudi Heritage Atlas" },
    { property: "og:description", content: "Search the Saudi Heritage Atlas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const nav = Route.useNavigate();
  const { t, L } = useLang();
  const res = searchAtlas(q);
  const resultLink = (r: SearchEntry) => {
    const title = L(r.title);
    switch (r.kind) {
      case "article": return <Link to="/articles/$slug" params={{ slug: r.id }}>{title}</Link>;
      case "province": return <Link to="/provinces/$slug" params={{ slug: r.id }}>{title}</Link>;
      case "event": return <Link to="/history" hash={r.id}>{title}</Link>;
      case "collection": return getCollectionPage(r.id) ? <Link to="/collections/$slug" params={{ slug: r.id }}>{title}</Link> : <Link to="/collections" hash={r.id}>{title}</Link>;
    }
  };
  return (
    <>
      <PageHeader eyebrow={t("search.eyebrow")} title={t("search.title")} crumbs={[{ label: t("search.label") }]} />
      <div className="mx-auto max-w-4xl px-5 py-10">
        <input autoFocus value={q} onChange={(e) => nav({ search: { q: e.target.value }, replace: true })} placeholder={t("search.example")} aria-label={t("search.label")} className="w-full border-b-2 border-foreground bg-transparent py-3 font-display text-3xl outline-none" />
        <ul className="mt-8">
          {res.map((r) => (<li key={`${r.kind}-${r.id}`} className="border-b border-border py-4"><p className="eyebrow">{t(`search.kind.${r.kind}`)}{r.date && ` · ${L(r.date)}`}</p><p className="mt-1 text-xl hover:text-primary">{resultLink(r)}</p></li>))}
        </ul>
        {q.length > 1 && !res.length && <p className="mt-8 text-muted-foreground">{t("search.none")}</p>}
      </div>
    </>
  );
}
