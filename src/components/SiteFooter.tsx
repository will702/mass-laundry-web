import { site, whatsappHref } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-brand text-ink-on-brand">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 sm:py-14 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">
            {site.brand}
          </p>
          <p className="mt-2 max-w-sm text-sm text-ink-on-brand/75">
            {site.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            WhatsApp
          </a>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Instagram {site.instagram.handle}
          </a>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Google Maps
          </a>
        </div>
      </div>

      <div className="border-t border-ink-on-brand/15">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-ink-on-brand/55 sm:px-8">
          © {year} {site.brand}. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
