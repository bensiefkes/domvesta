// Line icons, strokes in currentColor.
//
// icon(): the 48-grid icons of the audience pages and the start page (from the
// customer's preview, November 2026); sized and coloured by src/styles/site.css
// through the class "icon".
// sm(): small 24-grid icons for the contact channels (legal-page nav, Social);
// those components style ".ic" themselves.

const ICONS = {
  check: `<path d="M8 25l10 10L41 12"/>`,
  building: `<path d="M7 42V12l20-7v37M27 17h13v25M3 42h42M13 16h6m-6 8h6m-6 8h6m14-8h3m-3 8h3"/>`,
  shop: `<path d="M7 22v20h34V22M4 21l6-15h28l6 15M4 21c0 7 10 7 10 0 0 7 10 7 10 0 0 7 10 7 10 0 0 7 10 7 10 0M15 42V29h9v13M30 29h5"/>`,
  doc: `<path d="M12 4h18l9 9v31H12zM30 4v10h9M18 23h15M18 30h15M18 37h9"/>`,
  chat: `<path d="M42 23c0 10-8 17-19 17-3 0-6-.5-8-2L5 42l2-10C0 20 9 6 23 6c11 0 19 7 19 17zM15 23h1m7 0h1m7 0h1"/>`,
  gauge: `<path d="M8 37a21 21 0 1 1 32 0M24 26l9-12M24 6v5M9 14l4 4M4 27h6M38 27h6"/>`,
  plus: `<circle cx="24" cy="24" r="20"/><path d="M24 14v20M14 24h20"/>`,
  chart: `<path d="M6 8v34h37M12 33l9-11 8 5 13-18M12 42v-5m10 5V31m10 11v-9m10 9V22"/>`,
  layers: `<path d="M3 15L24 4l21 11-21 11zM3 25l21 11 21-11M3 35l21 11 21-11"/>`,
};

const SM = {
  whatsapp: `<path d="M3.6 20.4 4.8 16.2A8.4 8.4 0 1 1 8 19.3z"/><path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z" transform="translate(12 11.9) scale(.42) translate(-11.75 -12.25)" fill="currentColor" stroke="none"/>`,
  instagram: `<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/>`,
};

export type IconName = keyof typeof ICONS;
export type SmIcon = keyof typeof SM;

/** Page icon (48 grid). */
export const icon = (name: IconName) =>
  `<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

/** Small single-tone UI icon (24 grid). */
export const sm = (name: SmIcon, cls = "") =>
  `<svg class="ic ic-sm${cls ? ` ${cls}` : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SM[name]}</svg>`;
