import { site } from "@/content/site";
import { WhatsAppCta } from "./CtaButtons";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-ink-on-brand sm:text-xl"
        >
          {site.brand}
        </a>
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-ink-on-brand/85 md:flex"
          aria-label="Navigasi utama"
        >
          <a href="#layanan" className="hover:text-ink-on-brand">
            Layanan
          </a>
          <a href="#harga" className="hover:text-ink-on-brand">
            Harga
          </a>
          <a href="#lokasi" className="hover:text-ink-on-brand">
            Lokasi
          </a>
          <WhatsAppCta size="md" className="!py-2 !text-sm" />
        </nav>
      </div>
    </header>
  );
}
