import { site } from "@/content/site";
import { Reveal } from "./Reveal";
import { WhatsAppCta } from "./CtaButtons";

export function CaraOrder() {
  return (
    <section
      id="order"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="order-heading"
    >
      <Reveal>
        <h2
          id="order-heading"
          className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Cara order
        </h2>
        <p className="mt-3 max-w-lg text-ink-muted">
          Tiga langkah sederhana — mulai dari chat WhatsApp.
        </p>
      </Reveal>

      <ol className="mt-12 grid gap-10 sm:grid-cols-3">
        {site.orderSteps.map((item, i) => (
          <Reveal key={item.step} delay={0.08 * i}>
            <li>
              <span
                className="font-display text-5xl font-semibold leading-none text-brand-soft"
                style={{ color: "var(--brand)", opacity: 0.35 }}
                aria-hidden
              >
                {String(item.step).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-12">
        <WhatsAppCta size="lg" />
      </Reveal>
    </section>
  );
}
