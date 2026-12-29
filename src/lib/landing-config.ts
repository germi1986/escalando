const fallbackWhatsAppUrl = "https://wa.me/5491153230859";

export const whatsAppUrl =
  process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || fallbackWhatsAppUrl;

export function whatsappLink(message: string) {
  return (
    whatsAppUrl.replace(/\?.*$/, "") + "?text=" + encodeURIComponent(message)
  );
}
