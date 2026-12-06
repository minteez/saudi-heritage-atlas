import { useLang } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { VERSION } from "@/components/SiteFooter";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Saudi Heritage Atlas" },
    { name: "description", content: "About the Saudi Heritage Atlas and its developer, Minteez." },
    { property: "og:title", content: "About — Saudi Heritage Atlas" },
    { property: "og:description", content: "About the atlas and its developer." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: function LocalizedPage() {
    const { t, L, lang } = useLang();
    return (
    <>
      <PageHeader eyebrow={t("about.eyebrow")} title={t("about.title")} crumbs={[{ label: t("nav.about") }]} intro={t("about.intro")} />
      <div className="mx-auto max-w-3xl space-y-12 px-5 py-14 text-lg leading-relaxed">
        <section>
          <h2 className="text-3xl">{t("about.developer")}</h2>
          <p className="mt-3"><strong>Minteez</strong> {t("about.bioRest")}</p>
          <blockquote className="mt-6 border-s-2 border-primary ps-5 font-display text-2xl italic">{t("about.quote")}</blockquote>
        </section>
        <section id="corrections"><h2 className="text-3xl">{t("about.corrections")}</h2><p className="mt-3">{t("about.correctionsBody")}</p></section>
        <section id="changelog"><h2 className="text-3xl">{t("about.changelog")}</h2><p className="mt-3">{t("about.changelogBody", { version: lang === "ar" ? VERSION.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)] ?? d) : VERSION })}</p></section>
        <section id="copyright"><h2 className="text-3xl">{t("about.copyright")}</h2><p className="mt-3">{t("about.copyrightBody")}</p></section>
      </div>
    </>
  );
  },
});
