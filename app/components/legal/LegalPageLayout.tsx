import type { ReactNode } from "react";
import Link from "next/link";
import { PublicShell } from "@/src/components/landing/PublicShell";

type LegalPageLayoutProps = {
  title: string;
  subtitle: string;
  eyebrow?: string;
  children: ReactNode;
};

const legalLinks = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
  { href: "/contacto", label: "Contacto" },
  { href: "/eliminacion-datos", label: "Eliminación de datos" },
] as const;

export default function LegalPageLayout({
  title,
  subtitle,
  eyebrow = "Información legal",
  children,
}: LegalPageLayoutProps) {
  return (
    <PublicShell>
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <section className="max-w-3xl">
          <p className="inline-flex rounded-full border border-white/[0.08] bg-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-brand">
            {eyebrow}
          </p>
          <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.03em] text-textPrimary sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-textSecondary sm:text-lg">
            {subtitle}
          </p>
        </section>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start">
          <article className="sb-card rounded-xl p-5 sm:p-8">
            <div className="legal-content space-y-8 wrap-anywhere">
              {children}
            </div>
          </article>

          <aside className="sb-card rounded-xl p-5 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-wider text-textMuted">
              Páginas públicas
            </p>
            <nav className="mt-4 grid gap-2" aria-label="Páginas públicas">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg border border-white/[0.08] bg-bgBase px-4 py-3 text-sm text-textSecondary hover:border-brand/35 hover:text-textPrimary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </main>
    </PublicShell>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-textPrimary">
        {title}
      </h2>
      <div className="space-y-4 text-base leading-8 text-textSecondary">
        {children}
      </div>
    </section>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
