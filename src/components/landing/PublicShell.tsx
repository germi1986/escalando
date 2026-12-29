import type { ReactNode } from "react";
import { PublicFooter } from "./PublicFooter";
import { PublicNavbar } from "./PublicNavbar";

export function PublicShell({
  children,
  home = false,
}: {
  children: ReactNode;
  home?: boolean;
}) {
  return (
    <div className="public-site flex min-h-screen flex-col bg-bgBase text-textPrimary selection:bg-brand/25 selection:text-brand">
      <PublicNavbar home={home} />
      {home ? (
        children
      ) : (
        <div className="relative isolate flex-1 pt-16">
          <div
            className="pointer-events-none absolute z-0 inset-x-0 top-0 h-[680px] bg-dot-grid"
            aria-hidden="true"
          />
          {children}
        </div>
      )}
      <PublicFooter />
    </div>
  );
}
