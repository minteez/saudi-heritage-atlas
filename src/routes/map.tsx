import { useLang } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SaudiMap } from "@/components/SaudiMap";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [
    { title: "Interactive Map — Saudi Heritage Atlas" },
    { name: "description", content: "Explore Saudi cities, archaeological sites, heritage sites and historic routes on a layered map." },
    { property: "og:title", content: "Interactive Map — Saudi Heritage Atlas" },
    { property: "og:description", content: "Layered map of Saudi cities, archaeology and heritage." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: function LocalizedPage() {
    const { t, L, lang } = useLang();
    return (
    <>
      <PageHeader eyebrow={t("map.eyebrow")} title={t("map.title")} crumbs={[{ label: t("nav.map") }]} intro={t("map.intro")} />
      <div className="mx-auto max-w-7xl px-5 py-12"><SaudiMap /></div>
    </>
  );
  },
});
