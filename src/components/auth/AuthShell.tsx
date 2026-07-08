import Link from "next/link";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="shell grid min-h-[calc(100dvh-72px)] items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr]">
      <div className="hidden lg:block">
        <div className="rounded-[2rem] border border-line bg-hero-glow p-10 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            SamCart Access
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1] tracking-[-0.06em] text-ink">
            Premium shopping,
            <br />
            built for hardware.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">
            Sign in to manage your orders, save builds, and move faster through
            checkout. SamCart authentication is now powered by the Flask API
            with real JWT session handling.
          </p>
          <div className="mt-10 flex items-center gap-3 text-sm">
            <Link
              href="/shop"
              className="rounded-xl2 bg-forest px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5"
            >
              Browse catalog
            </Link>
            <Link
              href="/"
              className="rounded-xl2 border border-line px-5 py-3 font-semibold text-slate transition hover:border-forest hover:text-forest"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="rounded-[2rem] border border-line bg-surface p-8 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Account
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-ink">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        {footer && (
          <div className="mt-4 text-center text-sm text-muted">{footer}</div>
        )}
      </div>
    </section>
  );
}
