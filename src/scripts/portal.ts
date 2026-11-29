// The clickable "Lieferstellenportal" example on the audience pages: three
// views behind three tabs. A demo with made-up entries; nothing is stored or
// sent. Used twice: AudiencePage.astro renders the first view into the page
// (so it is there without JavaScript), mountPortal() makes it interactive.

export type PortalView = "overview" | "documents" | "service";

export const portalTabs: { id: PortalView; label: string }[] = [
  { id: "overview", label: "Lieferstelle wählen" },
  { id: "documents", label: "Abrechnung finden" },
  { id: "service", label: "Zählerstand melden" },
];

/** HTML of one view. unit: "Liegenschaft" or "Standort"; site: 1–3. */
export function portalView(view: PortalView, unit: string, site = 1): string {
  const current = `${unit} 0${site}`;
  switch (view) {
    case "overview":
      return (
        `<p class="demo-instruction">Wählen Sie eine Lieferstelle. Die passende Abrechnung wartet schon.</p>` +
        `<h3>Alles am richtigen Ort.</h3>` +
        `<div class="demo-sites">` +
        [1, 2, 3]
          .map(
            (i) =>
              `<button class="demo-site" type="button" data-site="${i}"><span><strong>${unit} 0${i}</strong><small>Strom &amp; Gas · 4 Beispieldokumente</small></span><span class="demo-site-action">Ansehen</span></button>`,
          )
          .join("") +
        `</div>`
      );
    case "documents":
      return (
        `<p class="demo-instruction">${current} · Beispieldaten</p>` +
        `<h3>Die Abrechnung. Ohne Suchen.</h3>` +
        `<div class="portal-doc"><div><strong>Jahresabrechnung Strom</strong><small>${current} · Beispieldokument</small></div><button type="button" class="demo-link" aria-expanded="false" data-sample>Öffnen</button></div>` +
        `<div class="sample-document" hidden><strong>Beispiel einer Dokumentansicht</strong><p>Hier öffnen Sie die Abrechnung der ausgewählten Lieferstelle. Verbrauch, Kosten und Abrechnungszeitraum stehen im Dokument zusammen.</p><span>Demo: Es wird keine echte Abrechnung angezeigt.</span></div>` +
        `<div class="portal-doc"><div><strong>Gasliefervertrag</strong><small>${current} · Beispieldokument</small></div><span>Vertrag</span></div>` +
        `<button type="button" class="demo-next" data-demo-next="service">Zählerstand für diese Lieferstelle melden</button>`
      );
    case "service":
      return (
        `<p class="demo-instruction">${current} · Strom · Beispieldaten</p>` +
        `<h3>Zähler ablesen. Hier eintragen.</h3>` +
        `<form class="demo-reading"><label for="demo-reading">Zählerstand in kWh</label><div><input id="demo-reading" type="number" min="0" step="0.001" required placeholder="Zum Beispiel 12480" inputmode="decimal"><button type="submit" class="demo-next">Meldung ausprobieren</button></div></form>` +
        `<p class="demo-feedback" role="status"></p>` +
        `<p class="demo-service-note">Je nach Portal können Sie auch Abschläge, Rechnungsadressen und SEPA-Mandate verwalten. Bei Rückfragen unterstützen wir Sie.</p>`
      );
  }
}

/** Wires the tabs and the buttons inside the views. */
export function mountPortal(panel: HTMLElement) {
  const unit = panel.dataset.unit ?? "Lieferstelle";
  const tabs = [...document.querySelectorAll<HTMLButtonElement>("[data-tab]")];
  const tab = (view: PortalView) => tabs.find((t) => t.dataset.tab === view);
  let site = 1;

  function show(view: PortalView, focusTab = false) {
    panel.innerHTML = portalView(view, unit, site);
    panel.setAttribute("aria-labelledby", `portal-tab-${view}`);
    for (const t of tabs) {
      const active = t.dataset.tab === view;
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    }
    if (focusTab) tab(view)?.focus({ preventScroll: true });

    panel.querySelectorAll<HTMLElement>("[data-site]").forEach((b) =>
      b.addEventListener("click", () => {
        site = Number(b.dataset.site);
        show("documents", true);
      }),
    );
    const sample = panel.querySelector<HTMLElement>("[data-sample]");
    sample?.addEventListener("click", () => {
      const box = panel.querySelector<HTMLElement>(".sample-document")!;
      box.hidden = !box.hidden;
      sample.textContent = box.hidden ? "Öffnen" : "Schließen";
      sample.setAttribute("aria-expanded", String(!box.hidden));
    });
    panel.querySelector("[data-demo-next]")?.addEventListener("click", () => show("service", true));
    panel.querySelector(".demo-reading")?.addEventListener("submit", (e) => {
      e.preventDefault();
      panel.querySelector(".demo-feedback")!.textContent =
        "So einfach kann die Meldung sein. In dieser Demo wurde nichts gespeichert oder an einen Versorger gesendet.";
    });
  }

  show("overview");
  for (const t of tabs) {
    t.addEventListener("click", () => show(t.dataset.tab as PortalView));
    t.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const i =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? tabs.length - 1
            : (tabs.indexOf(t) + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[i].focus();
      show(tabs[i].dataset.tab as PortalView);
    });
  }
}
