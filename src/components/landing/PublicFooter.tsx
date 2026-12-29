import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  "/demo",
  "/privacidad",
  "/terminos",
  "/eliminacion-datos",
] as const;

export function PublicFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-bgBase">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-textMuted">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 font-mono">
          <Image
            src="/escalando-mark.webp"
            width={20}
            height={20}
            alt=""
            unoptimized
          />
          <span className="text-textPrimary font-medium">Escalando Labs</span>
          <span>·</span>
          <span>Meta Tech Provider Oficial</span>
          <span>·</span>
          <a
            href="mailto:contacto@escalandolabs.com"
            className="hover:text-textPrimary transition-colors"
          >
            contacto@escalandolabs.com
          </a>
        </div>
        <nav
          className="flex flex-wrap items-center justify-center gap-5"
          aria-label="Enlaces del pie de página"
        >
          {footerLinks.map((href) => (
            <Link
              key={href}
              href={href}
              className="hover:text-textPrimary transition-colors"
            >
              {href}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
