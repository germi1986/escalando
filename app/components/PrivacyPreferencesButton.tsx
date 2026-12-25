"use client";

export const openPrivacyPreferencesEvent = "escalando:privacy-preferences";

export default function PrivacyPreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(openPrivacyPreferencesEvent))}
    >
      Privacidad y cookies
    </button>
  );
}
