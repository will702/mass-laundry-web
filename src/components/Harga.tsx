import { formatRupiah, site } from "@/content/site";
import { Reveal } from "./Reveal";
import { WhatsAppCta } from "./CtaButtons";

export function Harga() {
  return (
    <section
      id="harga"
      className="border-y border-border bg-surface-sunken/60"
      aria-labelledby="harga-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2
            id="harga-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Daftar harga
          </h2>
          <p className="mt-3 max-w-xl text-ink-muted">{site.pricingNote}</p>
        </Reveal>

        <Reveal className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Laundry kiloan
          </h3>
          <div className="mt-4 overflow-x-auto border-y border-border">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-ink-faint">
                  <th className="py-3 pr-4 font-semibold">Layanan</th>
                  <th className="py-3 pr-4 font-semibold">Harga</th>
                  <th className="py-3 pr-4 font-semibold">Estimasi</th>
                  <th className="py-3 font-semibold">Minimum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {site.kiloan.map((item) => (
                  <tr key={`${item.name}-${item.price}-${item.duration}`}>
                    <td className="py-3.5 pr-4 font-medium text-ink">
                      {item.name}
                      {item.promo ? (
                        <span className="ml-2 inline-block rounded bg-amount-soft px-1.5 py-0.5 text-xs font-semibold text-amount">
                          Promo
                        </span>
                      ) : null}
                    </td>
                    <td className="py-3.5 pr-4 font-amount text-base font-semibold whitespace-nowrap">
                      {formatRupiah(item.price)}
                      <span className="text-ink-faint font-sans text-xs font-normal">
                        /kg
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 text-ink-muted">{item.duration}</td>
                    <td className="py-3.5 text-ink-muted">{item.minimum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="mt-14" delay={0.08}>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Laundry satuan
          </h3>
          <ul className="mt-4 grid divide-y divide-border border-y border-border sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0 sm:border-0">
            {site.satuan.map((item) => (
              <li
                key={item.name}
                className="flex items-baseline justify-between gap-4 border-b border-border py-3.5"
              >
                <span className="font-medium text-ink">{item.name}</span>
                <span className="font-amount shrink-0 text-base font-semibold">
                  {formatRupiah(item.price)}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-muted">
            Lihat brosur lengkap di Instagram, atau tanya langsung via WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.instagram.posts[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-[var(--radius)] border border-border bg-surface-raised px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-tint"
            >
              Pricelist IG
            </a>
            <WhatsAppCta />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
