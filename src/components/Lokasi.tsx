import { site } from "@/content/site";
import { Reveal } from "./Reveal";
import { MapsCta, WhatsAppCta } from "./CtaButtons";

export function Lokasi() {
  return (
    <section
      id="lokasi"
      className="border-y border-border bg-surface-sunken/60"
      aria-labelledby="lokasi-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
          <Reveal>
            <h2
              id="lokasi-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Lokasi outlet
            </h2>
            <p className="mt-3 text-ink-muted">
              Datang langsung ke MASS Laundry Sekip, atau buka petunjuk arah di
              Google Maps.
            </p>

            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Alamat
                </dt>
                <dd className="mt-1 text-ink">{site.address}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wider text-brand">
                  WhatsApp
                </dt>
                <dd className="mt-1 text-ink">{site.phoneDisplay}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wider text-brand">
                  Jam buka
                </dt>
                <dd className="mt-1 text-ink">{site.hours}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MapsCta size="lg" />
              <WhatsAppCta size="lg" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface-raised shadow-[0_20px_50px_-28px_oklch(0.3_0.04_210/0.35)]">
              <iframe
                title="Peta MASS Laundry Sekip"
                src={site.mapsEmbedUrl}
                className="aspect-[4/3] w-full border-0 lg:aspect-square"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
