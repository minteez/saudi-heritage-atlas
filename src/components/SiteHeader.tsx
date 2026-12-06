import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

export function SiteHeader() {
  const { t, lang, setLang } = useLang();
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/history", label: t("nav.history") },
    { to: "/map", label: t("nav.map") },
    { to: "/provinces", label: t("nav.provinces") },
    { to: "/collections", label: t("nav.collections") },
    { to: "/sources", label: t("nav.sources") },
    { to: "/about", label: t("nav.about") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 md:gap-6 px-5 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="font-display text-lg leading-snug">{t("brand.title")}</span>
        </Link>
        <nav className="ms-auto hidden items-center gap-5 text-sm lg:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <form
          className="ms-auto hidden md:block lg:ms-0"
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/search", search: { q } }); }}
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search.placeholder")}
            aria-label={t("search.label")}
            className="w-56 border-b border-border bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
          />
        </form>
        <Button variant="outline" size="sm"
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="border border-border px-2 py-1 text-xs hover:border-primary"
          aria-label={t("lang.switchAria")}
        >
          {lang === "en" ? t("lang.toArabic") : t("lang.toEnglish")}
        </Button>
        <Button variant="outline" size="sm" className="lg:hidden text-sm" onClick={() => setOpen(!open)} aria-label={t("nav.menu")} aria-expanded={open}>☰</Button>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t border-border px-5 py-4 lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link to="/search" search={{ q: "" }} onClick={() => setOpen(false)}>{t("search.label")}</Link>
        </nav>
      )}
      <div className="h-px bg-primary origin-[inline-start] transition-transform" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
