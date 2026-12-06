import { useLang } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Timeline } from "@/components/Timeline";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [
    { title: "History Timeline — Saudi Heritage Atlas" },
    { name: "description", content: "A sourced timeline of Arabian and Saudi history from prehistory to the modern Kingdom." },
    { property: "og:title", content: "History Timeline — Saudi Heritage Atlas" },
    { property: "og:description", content: "A sourced timeline of Arabian and Saudi history." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: function LocalizedPage() {
    const { t, L, lang } = useLang();
    return (
    <>
      <PageHeader eyebrow={t("history.eyebrow")} title={t("history.title")} crumbs={[{ label: t("nav.history") }]} intro={t("history.intro")} />
      <div className="mx-auto max-w-5xl px-5 py-16"><Timeline /></div>
    </>
  );
  },
});
