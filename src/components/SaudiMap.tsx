import { ClientOnly, Link, useNavigate } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { places, type Layer } from "@/data/places";

const LeafletCanvas = lazy(() => import("./LeafletCanvas"));
import { type UIKey, useLang } from "@/lib/i18n";

const layerMeta: Record<Layer | "provinces", { label: UIKey; cls: string }> = {
  provinces: { label: "map.layer.provinces", cls: "fill-accent" },
  cities: { label: "map.layer.cities", cls: "fill-foreground" },
  archaeology: { label: "map.layer.archaeology", cls: "fill-primary" },
  heritage: { label: "map.layer.heritage", cls: "fill-sea" },
  routes: { label: "map.layer.routes", cls: "fill-sand" },
};

export function SaudiMap({ compact = false }: { compact?: boolean }) {
  const { lang, t, L } = useLang();
  const [active, setActive] = useState<Record<string, boolean>>({ provinces: false, cities: true, archaeology: true, heritage: true, routes: false });
  const [sel, setSel] = useState<string | null>("diriyah");
  const navigate = useNavigate();
  const selected = places.find((p) => p.id === sel);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="relative overflow-hidden border border-border bg-card">
        <ClientOnly fallback={<div className="h-[520px] lg:h-[640px]" />}>
          <Suspense fallback={<div className="h-[520px] lg:h-[640px]" />}>
            <LeafletCanvas active={active} sel={sel} lang={lang} onSelect={setSel} onProvince={(slug) => navigate({ to: "/provinces/$slug", params: { slug } })} />
          </Suspense>
        </ClientOnly>
        <p className="pointer-events-none absolute bottom-2 start-3 z-[500] text-[10px] text-muted-foreground">{t("map.hint")}</p>
      </div>
      <aside className="space-y-6">
        <div>
          <p className="eyebrow">{t("map.layers")}</p>
          <div className="mt-3 space-y-2">
            {(Object.keys(layerMeta) as (keyof typeof layerMeta)[]).map((k) => (
              <label key={k} className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" checked={!!active[k]} onChange={() => setActive({ ...active, [k]: !active[k] })} className="accent-primary" />
                <svg width="12" height="12"><circle cx="6" cy="6" r="5" className={layerMeta[k].cls} /></svg>
                {t(layerMeta[k].label)}
              </label>
            ))}
          </div>
        </div>
        {selected && (
          <div className="border-t border-border pt-5">
            <p className="eyebrow">{t(layerMeta[selected.layer].label)}</p>
            <h3 className="mt-2 text-2xl">{L(selected.name)}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{L(selected.note)}</p>
            {selected.article && (
              <Link to="/articles/$slug" params={{ slug: selected.article }} className="mt-4 inline-block text-sm text-primary underline underline-offset-4">{t("map.readArticle")} <span className="dir-arrow inline-block">→</span></Link>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
