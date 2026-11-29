// ============================================================================
// Zentrale Daten der Domvesta-Website: Kontaktwege und Rechtliches.
// Seitentexte der beiden Zielgruppenseiten: src/data/audiences.ts.
// ============================================================================

// --- Kontakt ----------------------------------------------------------------
export const mail = "info@domvesta.de";
export const phone = { label: "0176 45179132", href: "tel:+4917645179132" } as const;
/** WhatsApp Business: the number from the Impressum (Kundenvorgabe 29.10.2026). */
export const whatsapp = { label: "0172 7856681", href: "https://wa.me/491727856681" } as const;
export const instagram = "https://www.instagram.com/domvesta.de/";
/** Every "Erstgespräch vereinbaren" button: Calendly in a new tab. */
export const ctaLink = {
  href: "https://calendly.com/finanzen-bensiefkes/treffen-mit-domvesta-1",
  target: "_blank",
  rel: "noopener",
} as const;

// --- Rechtliches (Impressum + verantwortliche Stelle im Datenschutz) ---------
// Anschrift und E-Mail nach Kundenvorgabe (Oktober 2026), Telefon aus
// bensiefkes.de/impressum. Tätigkeit seit November 2026 ohne Versicherungen. Der
// Unternehmensberater ist extern und steht nur im Impressum als "Beraten
// durch" (Kundenvorgabe Oktober 2026).
export const legal = {
  owners: ["Ben Siefkes", "Joshua de Buhr"],
  business: "Energiemakler",
  consultant: { name: "Frank Willers", role: "Unternehmensberater", web: "https://frankwillers.com/" },
  street: "Hermann-Allmers-Weg 3",
  city: "26122 Oldenburg",
  phone: "+49 172 7856681",
  phoneHref: "+491727856681",
  email: "info@domvesta.de",
} as const;
