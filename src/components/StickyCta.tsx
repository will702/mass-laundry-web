import { site, whatsappHref } from "@/content/site";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface-raised/95 p-3 backdrop-blur-md md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] bg-brand py-3 text-sm font-semibold text-ink-on-brand"
        >
          WhatsApp
        </a>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] border border-border bg-surface-sunken py-3 text-sm font-semibold text-ink"
        >
          Maps
        </a>
      </div>
    </div>
  );
}
