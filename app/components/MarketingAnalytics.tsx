"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { openPrivacyPreferencesEvent } from "./PrivacyPreferencesButton";
import { createMetaEventId, getMetaBrowserIdentifiers } from "@/lib/analytics/browser-identifiers";
import type { MetaCapiEventName, MetaCustomData } from "@/lib/analytics/capi-types";

const consentStorageKey = "escalando-marketing-consent";
const gaMeasurementId = "G-BM9L0QC9JL";
const gtmContainerId = "GTM-PP2TMSW5";
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
const clarityProjectId = "x9l0ixclu5";

type Consent = "accepted" | "rejected" | null;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    __escalandoMarketingConsent?: boolean;
  }
}

function readConsent(): Consent {
  const value = window.localStorage.getItem(consentStorageKey);
  return value === "accepted" || value === "rejected" ? value : null;
}

function marketingEventName(anchor: HTMLAnchorElement) {
  if (anchor.href.includes("wa.me")) return "whatsapp_click";
  return null;
}

function sanitizeCtaText(value: string | null) {
  const sanitized = (value || "sin texto")
    .normalize("NFKC")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[^\p{L}\p{N}\s.,:;!?¿¡-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);

  return sanitized || "sin texto";
}

function metaCapiEventForAnchor(anchor: HTMLAnchorElement): MetaCapiEventName | undefined {
  if (!anchor.href.includes("wa.me")) return undefined;

  const location = anchor.dataset.analyticsLocation || "";
  if (location === "final_cta" || location.startsWith("plan_")) {
    return "Lead";
  }

  return "Contact";
}

function sendMetaCapiEvent(eventName: MetaCapiEventName, customData: MetaCustomData) {
  const eventId = createMetaEventId();
  const { fbp, fbc } = getMetaBrowserIdentifiers();

  if (metaPixelId) {
    window.fbq?.("track", eventName, customData, { eventID: eventId });
  }

  void fetch("/api/meta/conversions", {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      eventName,
      eventId,
      eventSourceUrl: window.location.href,
      ...(fbp ? { fbp } : {}),
      ...(fbc ? { fbc } : {}),
      customData,
    }),
  }).catch(() => undefined);
}

export default function MarketingAnalytics() {
  const [consent, setConsent] = useState<Consent>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setConsent(readConsent()));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const openPreferences = () => setPreferencesOpen(true);
    window.addEventListener(openPrivacyPreferencesEvent, openPreferences);
    return () => window.removeEventListener(openPrivacyPreferencesEvent, openPreferences);
  }, []);

  useEffect(() => {
    if (consent !== "accepted") return;

    window.__escalandoMarketingConsent = true;

    const trackClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a") : null;
      if (!(target instanceof HTMLAnchorElement)) return;

      const eventName = marketingEventName(target);
      if (!eventName) return;

      const parameters = {
        cta_text: sanitizeCtaText(target.textContent),
        cta_location: target.dataset.analyticsLocation || window.location.pathname,
        page_path: window.location.pathname,
      };

      window.dataLayer?.push({ event: eventName, ...parameters });
      window.gtag?.("event", eventName, parameters);

      const capiEventName = metaCapiEventForAnchor(target);
      if (capiEventName) sendMetaCapiEvent(capiEventName, parameters);
    };

    const trackScroll = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (documentHeight <= 0) return;

      const depth = Math.round((window.scrollY / documentHeight) * 100);
      [25, 50, 75, 90].forEach((milestone) => {
        const key = `escalando-scroll-${milestone}-${window.location.pathname}`;
        if (depth < milestone || window.sessionStorage.getItem(key)) return;

        window.sessionStorage.setItem(key, "1");
        const parameters = { percent_scrolled: milestone, page_path: window.location.pathname };
        window.dataLayer?.push({ event: "scroll_depth", ...parameters });
        window.gtag?.("event", "scroll_depth", parameters);
        window.fbq?.("trackCustom", "scroll_depth", parameters);
      });
    };

    document.addEventListener("click", trackClick);
    window.addEventListener("scroll", trackScroll, { passive: true });
    trackScroll();

    const trackedSections = document.querySelectorAll<HTMLElement>("[data-analytics-view]");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const eventName = (entry.target as HTMLElement).dataset.analyticsView;
          if (!eventName) return;

          const key = `escalando-view-${eventName}-${window.location.pathname}`;
          if (window.sessionStorage.getItem(key)) return;

          window.sessionStorage.setItem(key, "1");
          const parameters = { page_path: window.location.pathname };
          window.dataLayer?.push({ event: eventName, ...parameters });
          window.gtag?.("event", eventName, parameters);
          window.fbq?.("trackCustom", eventName, parameters);
          sendMetaCapiEvent("ViewContent", { ...parameters, content_name: eventName });
          sectionObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.35 },
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));

    return () => {
      document.removeEventListener("click", trackClick);
      window.removeEventListener("scroll", trackScroll);
      sectionObserver.disconnect();
    };
  }, [consent]);

  useEffect(() => {
    if (consent !== "accepted") return;
    if (document.querySelector("script[data-escalando-clarity]")) return;

    type QueuedClarity = ((...args: unknown[]) => void) & { q?: unknown[][] };
    const queuedClarity: QueuedClarity = (...args) => {
      (queuedClarity.q ??= []).push(args);
    };

    window.clarity = queuedClarity;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${clarityProjectId}`;
    script.dataset.escalandoClarity = "true";
    document.head.appendChild(script);
  }, [consent]);

  const saveConsent = (value: Exclude<Consent, null>) => {
    window.localStorage.setItem(consentStorageKey, value);
    window.__escalandoMarketingConsent = value === "accepted";
    setConsent(value);
    setPreferencesOpen(false);
  };

  const showBanner = consent === null || preferencesOpen;

  return (
    <>
      {consent === "accepted" ? (
        <>
          {/* GA4 and Meta Pixel are intentionally direct. Do not recreate these tags in GTM. */}
          <Script id="gtm-loader" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({"gtm.start": new Date().getTime(), event: "gtm.js"});
            (function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${gtmContainerId}");
          `}</Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} strategy="afterInteractive" />
          <Script id="ga4-config" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag("js", new Date());
            gtag("config", "${gaMeasurementId}", { anonymize_ip: true });
          `}</Script>
          {metaPixelId ? <Script id="meta-pixel" strategy="afterInteractive">{`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
            fbq("set", "autoConfig", false, "${metaPixelId}");
            fbq("init", "${metaPixelId}");
            fbq("track", "PageView");
          `}</Script> : null}
        </>
      ) : null}

      {showBanner ? (
        <aside
          aria-label="Preferencias de privacidad"
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto flex max-w-3xl flex-wrap items-center justify-end gap-x-6 gap-y-3 rounded-xl border border-[var(--border-strong)] bg-[var(--panel)] p-4 shadow-[var(--shadow-strong)]"
        >
          <p className="min-w-60 flex-1 text-[0.95rem] leading-snug text-[var(--text-primary)]">
            ¿Nos dejás medir tu visita con Google, Microsoft y Meta?{" "}
            <a href="/privacidad" className="text-[var(--text-strong)] underline underline-offset-4">
              Ver privacidad
            </a>
          </p>
          <div className="flex gap-2">
            {(["rejected", "accepted"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => saveConsent(value)}
                className="min-h-11 cursor-pointer rounded-lg border border-[var(--border-strong)] px-5 font-bold text-[var(--text-strong)] hover:border-white"
              >
                {value === "accepted" ? "Aceptar" : "Rechazar"}
              </button>
            ))}
          </div>
        </aside>
      ) : null}
    </>
  );
}
