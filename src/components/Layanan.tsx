import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Layanan() {
  return (
    <section
      id="layanan"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="layanan-heading"
    >
      <Reveal>
        <h2
          id="layanan-heading"
          className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Layanan kami
        </h2>
        <p className="mt-3 max-w-lg text-ink-muted">
          Satu tempat untuk kebutuhan cuci harian hingga item spesial.
        </p>
      </Reveal>

      <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {site.services.map((service, i) => (
          <Reveal key={service.id} delay={0.06 * i}>
            <li className="border-t border-border pt-5">
              <h3 className="font-display text-xl font-semibold text-ink">
                {service.name}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                {service.description}
              </p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
