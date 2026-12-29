"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "../../lib/landing-config";
import { Icon } from "./Icon";
import { WhatsAppIcon } from "./WhatsAppIcon";

const links = [
  ["calculadora", "Tarifas Meta 2026"],
  ["como-funciona", "Cómo funciona"],
  ["comparativa", "Comparativa"],
  ["planes", "Planes"],
] as const;

export function PublicNavbar({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const landingHref = home ? "" : "/";
  const demoHref = landingHref + "#hero-stage";
  const contact = whatsappLink(
    "Hola, quiero conocer Escalando Labs para mi negocio.",
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bgBase/80 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href={home ? "#top" : "/"}
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/escalando-mark.webp"
            width={32}
            height={32}
            alt=""
            unoptimized
          />
          <span className="font-semibold tracking-[-0.02em] text-textPrimary text-[15px]">
            Escalando Labs
          </span>
        </Link>

        <nav
          className="hidden md:flex items-center gap-7 text-sm text-textSecondary"
          aria-label="Navegación principal"
        >
          {links.map(([id, label]) => (
            <Link
              key={id}
              href={landingHref + "#" + id}
              className="hover:text-textPrimary transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href={demoHref}
            className="text-sm text-textSecondary hover:text-textPrimary transition-colors"
          >
            Ver demo
          </Link>
          <a
            href={contact}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location={home ? "landing_header" : "public_header"}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-brand hover:bg-brandHover text-[#07150E] font-medium text-sm transition-colors"
          >
            <WhatsAppIcon />
            Hablar por WhatsApp
          </a>
        </div>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((current) => !current)}
          className="md:hidden p-2 rounded-lg border border-white/[0.08] text-textSecondary hover:text-textPrimary"
        >
          <Icon name="menu" className="w-5 h-5" />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Navegación móvil"
        className={
          (open ? "" : "hidden ") +
          "md:hidden border-t border-white/[0.08] bg-bgBase/95 backdrop-blur-md"
        }
      >
        <div className="px-4 py-4 flex flex-col gap-3 text-sm">
          {[
            ...links.map(([id, label]) => ({
              href: landingHref + "#" + id,
              label,
            })),
            { href: demoHref, label: "Ver demo" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-2 text-textSecondary hover:text-textPrimary"
            >
              {label}
            </Link>
          ))}
          <a
            href={contact}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location={
              home ? "landing_mobile_header" : "public_mobile_header"
            }
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brandHover text-[#07150E] font-medium"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
