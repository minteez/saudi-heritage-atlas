import { useLang } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";

export const VERSION = "1.0.0";

export function SiteFooter() {
  const { t, lang } = useLang();
  return (
    <footer className="mt-24 bg-ink text-ink-foreground pattern-bg">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <h3 className="font-display text-2xl">{t("brand.title")}</h3>
          <p className="mt-3 text-sm opacity-70">
            {t("footer.tagline")}
          </p>
          <p className="mt-6 text-xs opacity-50">{t("footer.version")} <bdi>{lang === "ar" ? VERSION.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)] ?? d) : VERSION}</bdi></p>
        </div>
        <div>
          <p className="eyebrow">{t("footer.website")}</p>
          <ul className="mt-4 space-y-2 text-sm opacity-80">
            <li><Link to="/about">{t("footer.about")}</Link></li>
            <li><Link to="/sources">{t("footer.sourcesAndMethodology")}</Link></li>
            <li><Link to="/about" hash="corrections">{t("footer.corrections")}</Link></li>
            <li><Link to="/about" hash="changelog">{t("footer.changelog")}</Link></li>
            <li><Link to="/about" hash="copyright">{t("footer.copyrightPrivacy")}</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">{t("footer.credits")}</p>
          <p className="mt-4 text-sm opacity-80">{t("footer.creditLine")} <strong>Minteez</strong></p>
          <p className="mt-2 text-sm opacity-80">{t("footer.builtWith")}</p>
        </div>
        <div>
          <p className="eyebrow">{t("footer.aboutDeveloper")}</p>
          <p className="mt-4 text-sm opacity-80">
            <bdi>Minteez</bdi> {t("footer.developerBioRest")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-4 text-sm">
            <li><a className="underline underline-offset-4" href="https://www.instagram.com/sudo.minteez" target="_blank" rel="noreferrer">{t("footer.instagram")}</a></li>
            <li><a className="underline underline-offset-4" href="https://www.youtube.com/@thecubermint" target="_blank" rel="noreferrer">{t("footer.youtube")}</a></li>
            <li><a className="underline underline-offset-4" href="https://minteez.lovable.app" target="_blank" rel="noreferrer">{t("footer.portfolio")}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 px-5 py-5 text-center text-xs opacity-50">
        {t("footer.independent")}
      </div>
    </footer>
  );
}
