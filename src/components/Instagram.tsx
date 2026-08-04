import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Instagram() {
  return (
    <section
      id="instagram"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="ig-heading"
    >
      <Reveal>
        <h2
          id="ig-heading"
          className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Ikuti di Instagram
        </h2>
        <p className="mt-3 max-w-lg text-ink-muted">
          Promo, pricelist, dan update outlet —{" "}
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand underline-offset-4 hover:underline"
          >
            {site.instagram.handle}
          </a>
        </p>
      </Reveal>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {site.instagram.posts.map((post, i) => (
          <Reveal key={post.url} delay={0.08 * i}>
            <li>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-t border-border py-6 transition-colors hover:border-brand"
              >
                <span className="font-display text-lg font-semibold text-ink group-hover:text-brand">
                  {post.title}
                </span>
                <span
                  className="text-ink-faint transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:text-brand"
                  aria-hidden
                >
                  →
                </span>
              </a>
            </li>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8">
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-border bg-surface-raised px-5 py-3 text-sm font-semibold text-ink transition-[background,border-color,transform] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-brand hover:bg-brand-tint"
        >
          <IgIcon className="size-5" />
          Buka profil Instagram
        </a>
      </Reveal>
    </section>
  );
}

function IgIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
