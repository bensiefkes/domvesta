// ============================================================================
// Texte der beiden Zielgruppenseiten (/hausverwaltungen/ und /gewerbe/).
// Textstand: Kundenvorschau vom November 2026. Beide Seiten teilen sich den
// Aufbau (src/components/AudiencePage.astro); hier steht, was sich
// unterscheidet. Texte, die auf beiden Seiten gleich sind, stehen direkt in
// der Komponente.
//
// Überschriften als [Zeile 1, Zeile 2]: Zeile 2 erscheint orange.
// "­" ist ein weiches Trennzeichen (nur bei Bedarf sichtbar).
// ============================================================================
import type { IconName } from "../components/icons";

type Heading = [string, string];
type Item = { icon: IconName; title: string; text: string };

export interface Audience {
  /** URL-Pfad der Seite. */
  path: "/hausverwaltungen/" | "/gewerbe/";
  /** body[data-page]: das Stylesheet unterscheidet die Seiten daran. */
  page: "hausverwaltung" | "gewerbe";
  title: string;
  description: string;
  /** Link zur jeweils anderen Zielgruppe, rechts in der Navigation. */
  other: { href: string; label: string };
  hero: { title: Heading; text: string; cta: string; note: string };
  /** Die drei Stichworte unter dem Hero. */
  strip: [string, string, string];
  /** Kurzes Zitat direkt unter dem Hero (nur Hausverwaltungen). */
  earlyVoice?: { label: string; eyebrow: string; quote: string; source: string };
  benefits: {
    eyebrow: string;
    title: Heading;
    lead: string;
    /** Die vier Gebäude der Netzgrafik neben der Überschrift. */
    art: [IconName, IconName, IconName, IconName];
    items: [Item, Item, Item];
    /** Hervorgehobener Kasten unter den drei Vorteilen. */
    note?: { title: string; text: string };
  };
  portal: {
    title: Heading;
    /** Einzahl / Mehrzahl in der Beispielansicht: "Liegenschaft 01" … */
    unit: "Liegenschaft" | "Standort";
    units: "Liegenschaften" | "Standorte";
    /** Erster und dritter Punkt neben dem Portal; der mittlere ist gleich. */
    documents: string;
    grow: { title: string; text: string };
  };
  /** Texte der drei Schritte (Überschriften sind auf beiden Seiten gleich). */
  steps: [string, string, string];
  strategy: { lead: string; green: string };
  /** Abschnitt "Kundenstimmen" (bisher nur aus Hausverwaltungen). */
  voices: boolean;
  faq: { q: string; a: string }[];
  contact: { title: Heading; text: string };
}

export const hausverwaltungen: Audience = {
  path: "/hausverwaltungen/",
  page: "hausverwaltung",
  title: "Energie für Hausverwaltungen | Domvesta",
  description:
    "Energiebedarf bündeln, Großkundenkonditionen verhandeln und Ihre Verwaltung entlasten. Mit digitalem Lieferstellenportal und persönlicher Begleitung.",
  other: { href: "/gewerbe/", label: "Für Gewerbe" },
  hero: {
    title: ["Energie bündeln.", "Verwaltung entlasten."],
    text: "Verspätete Abrechnungen. Unangenehme Rückfragen von Eigentümern. Wir übernehmen die Kommunikation mit dem Energieversorger, bündeln Ihre Lieferstellen in einem Portal und prüfen bessere Konditionen. Sie gewinnen Zeit für Ihre Eigentümer.",
    cta: "Erstgespräch vereinbaren",
    note: "Unverbindlich kennenlernen. Ziele klären. Nächste Schritte festlegen.",
  },
  strip: ["Ein Portal für Ihren Bestand", "Persönlich betreut", "Mitwirkung vergüten"],
  earlyVoice: {
    label: "Stimme aus der Hausverwaltung",
    eyebrow: "Aus dem Alltag einer Hausverwaltung",
    quote: "„Ich schätze die unkomplizierte Zusammenarbeit mit Domvesta.“",
    source: "Carlo Kuhnert · Kuhnert Immobilien",
  },
  benefits: {
    eyebrow: "Gemeinsam mehr erreichen",
    title: ["Viele Liegenschaften.", "Eine klare Struktur."],
    lead: "Unterschiedliche Versorger, verstreute Abrechnungen und Rückfragen von Eigentümern: Energie bindet Zeit, die Sie für Ihren Bestand brauchen.",
    art: ["building", "building", "building", "building"],
    items: [
      {
        icon: "doc",
        title: "Ein Portal. Mehr Überblick.",
        text: "Sie brauchen die Jahresabrechnung? Liegenschaft auswählen, Dokument öffnen. Verträge und Zählerstände finden Sie am selben Ort.",
      },
      {
        icon: "chat",
        title: "Ein Ansprechpartner. Weniger Aufwand.",
        text: "Eine Rechnung wirft Fragen auf? Eine Liegenschaft kommt dazu? Eine Nachricht an uns genügt für den nächsten Schritt. Wir stimmen Ihr Anliegen mit dem Versorger ab.",
      },
      {
        icon: "check",
        title: "Ihre Mitwirkung wird vergütet.",
        text: "Sie stellen Daten und Zählerstände bereit. Für die vereinbarte Mitwirkung erhält Ihre Verwaltung eine Aufwandsentschädigung – mit klaren, schriftlich vereinbarten Voraussetzungen.",
      },
    ],
    note: {
      title: "Für Ihre Eigentümer: nachvollziehbare Energiekosten.",
      text: "Wir vergleichen Konditionen und Laufzeiten und erklären die passende Beschaffung. So können Sie Rückfragen auf einer klaren Grundlage beantworten.",
    },
  },
  portal: {
    title: ["Alle Liegenschaften.", "Ein Portal."],
    unit: "Liegenschaft",
    units: "Liegenschaften",
    documents:
      "Verträge und Jahresabrechnungen je Liegenschaft digital finden. Den Abrechnungstermin – zum 01.01. oder unterjährig – stimmen wir mit dem Versorger nach Vereinbarung ab.",
    grow: {
      title: "Bestand erweitern",
      text: "Neue Liegenschaften aufnehmen, weitere Verträge importieren oder Kündigungen anstoßen: Wir klären Voraussetzungen und nächste Schritte mit dem Versorger.",
    },
  },
  steps: [
    "Wir klären, wo Ihre Verwaltung Zeit verliert und was Sie verbessern möchten. Danach wissen Sie, welche Unterlagen wir für die Prüfung brauchen.",
    "Sie erhalten eine nachvollziehbare Gegenüberstellung und eine Empfehlung für die passende Beschaffung.",
    "Nach Ihrer Entscheidung und den nötigen Freigaben begleiten wir den Wechsel und die Einrichtung des Portals.",
  ],
  strategy: {
    lead: "Die nächste Vertragsfrist kommt bestimmt. Wir behalten sie und den Energiemarkt im Blick. Sie erhalten eine begründete Empfehlung, bevor Sie neu entscheiden.",
    green:
      "Sie möchten Ihren Bestand grüner versorgen? Wir beziehen Ökostrom- und Biogasangebote gerne in Ihre Beschaffung ein. Anteil, Herkunftsnachweise, Verfügbarkeit und Konditionen prüfen wir gemeinsam mit dem Versorger.",
  },
  voices: true,
  faq: [
    {
      q: "Wie viel Arbeit nimmt Domvesta unserer Verwaltung ab?",
      a: "Wir sichten Ihre Lieferstellen und Vertragsdaten, vergleichen Angebote und koordinieren die Abstimmung mit dem Versorger. Im Lieferstellenportal behalten Sie Verträge, Abrechnungen und Zählerstände im Blick. Sie liefern die nötigen Informationen und Freigaben; wir bleiben auch bei Rückfragen, fehlenden Unterlagen und neuen Liegenschaften Ihre Ansprechpartner. Portalumfang und Abrechnungstermine stimmen wir mit dem Versorgungspartner ab.",
    },
    {
      q: "Wofür bekommen wir eine Aufwandsentschädigung?",
      a: "Ihre Hausverwaltung erhält eine Aufwandsentschädigung für vereinbarte Mitwirkung, etwa beim Zusammenstellen von Lieferstellendaten und beim Bereitstellen von Zählerständen. Leistungen, Voraussetzungen und Vergütung halten wir vorab schriftlich fest. Erforderliche Freigaben klären wir gemeinsam.",
    },
    {
      q: "Wie finden Sie die passenden Preise für unseren Bestand?",
      a: "Wir bündeln Energiebedarf, verhandeln Konditionen und beobachten täglich den Energiemarkt. Gemeinsam prüfen wir, ob flexible Preise oder ein Festpreis zur Marktlage und Ihrem Sicherheitsbedürfnis passen. Eine Ersparnis ist nicht garantiert; wir vergleichen konkrete Angebote und erklären Chancen und Risiken nachvollziehbar. Unsere Beratung ist für Sie kostenfrei; bei erfolgreicher Vermittlung erhalten wir eine Provision vom Versorger.",
    },
    {
      q: "Müssen alle Liegenschaften gleichzeitig wechseln?",
      a: "Nein. Wir berücksichtigen Laufzeiten und Kündigungsfristen je Lieferstelle. Der Einstieg kann schrittweise erfolgen, neue Liegenschaften können später hinzukommen. Nach Ihrer Entscheidung und den nötigen Freigaben koordinieren wir die Umsetzung. Ben und Joshua begleiten Ihren Bestand auch nach dem Wechsel langfristig.",
    },
  ],
  contact: {
    title: ["Mehr Zeit für Ihre", "Liegenschaften & Eigentümer."],
    text: "Erzählen Sie uns, wo Energie gerade Aufwand macht. Wir klären gemeinsam, was sich vereinfachen lässt und welche Unterlagen wir dafür brauchen. Im Erstgespräch entscheiden Sie noch keinen Liefervertrag.",
  },
};

export const gewerbe: Audience = {
  path: "/gewerbe/",
  page: "gewerbe",
  title: "Bündelkonditionen für den Mittelstand | Domvesta",
  description:
    "Unsere Mission: Bündelkonditionen für den Mittelstand. Wir bündeln den Energiebedarf mehrerer Unternehmen und verhandeln Strom- und Gaskonditionen.",
  other: { href: "/hausverwaltungen/", label: "Für Hausverwaltungen" },
  hero: {
    title: ["Bündel­konditionen", "für den Mittelstand."],
    text: "Mehrere Standorte. Ein erheblicher Kostenfaktor: Energie. Wir bündeln Ihren Strom- und Gasbedarf mit dem weiterer Unternehmen und verhandeln mit Versorgern über bessere Konditionen. Damit mehr Budget für Ihr Geschäft bleibt.",
    cta: "Konditionen prüfen lassen",
    note: "Aktuelle Abrechnungen genügen für den Einstieg. Persönlich und unverbindlich.",
  },
  strip: ["Gebündelt einkaufen", "Alle Standorte im Blick", "Persönlich betreut"],
  benefits: {
    eyebrow: "Bündeln zahlt sich aus",
    title: ["Gebündelter Bedarf.", "Stärkere Konditionen."],
    lead: "Jede Filiale einzeln verhandeln? Nutzen Sie die Einkaufskraft Ihres gesamten Unternehmens – und die weiterer Betriebe. Wir führen den Bedarf zusammen und bringen dieses Volumen in die Verhandlung mit Energieversorgern ein.",
    art: ["shop", "building", "shop", "building"],
    items: [
      {
        icon: "layers",
        title: "Ihr Bedarf bekommt mehr Gewicht.",
        text: "Mehrere Unternehmen, ein gebündeltes Einkaufsvolumen. Wir fragen Versorger an und vergleichen Angebote für Ihren Bedarf – damit Sie auf einer stärkeren Grundlage entscheiden.",
      },
      {
        icon: "doc",
        title: "Alle Standorte. Ein Portal.",
        text: "Eine Rechnung fehlt, der Monatsabschluss wartet? Wir bündeln die Energieunterlagen aller Standorte in einem Portal und haken beim Versorger nach, wenn etwas fehlt. Weniger Suchen und Hinterhertelefonieren für die Buchhaltung.",
      },
      {
        icon: "chat",
        title: "Ein Ansprechpartner für alle Einheiten",
        text: "Ein neuer Standort oder eine unklare Abrechnung: Sie geben uns Bescheid. Wir übernehmen die Abstimmung mit dem Versorger, während Sie sich um Ihr Geschäft kümmern.",
      },
    ],
  },
  portal: {
    title: ["Alle Standorte.", "Ein Portal."],
    unit: "Standort",
    units: "Standorte",
    documents:
      "Strom- und Gasverträge sowie Abrechnungen je Standort zentral finden. Die Buchhaltung kann benötigte Unterlagen direkt abrufen – ohne verschiedene Postfächer und Ablagen zu durchsuchen.",
    grow: {
      title: "Neue Standorte integrieren",
      text: "Neue Filiale, weiterer Betrieb oder Standortwechsel? Wir prüfen Laufzeiten und Lieferbeginn und koordinieren die Aufnahme in Ihre Lösung.",
    },
  },
  steps: [
    "Wir besprechen Ihre Standorte, Ihren Energiebedarf und Ihre Ziele. Danach steht fest, welche Abrechnungen, Laufzeiten und gegebenenfalls Lastgänge wir benötigen.",
    "Wir vergleichen Angebote auf einer einheitlichen Mengen- und Kostenbasis. Sie erhalten eine Empfehlung, die zum Verbrauch, Budget und Sicherheitsbedürfnis Ihres Betriebs passt.",
    "Nach Ihrer Freigabe koordinieren wir die Umstellung je Standort, begleiten die Einrichtung des Portals und bleiben für Rückfragen erreichbar.",
  ],
  strategy: {
    lead: "Wenn Verträge auslaufen, müssen Sie nicht bei null anfangen. Wir beobachten täglich den Markt und prüfen, welche Beschaffung zu Verbrauch, Budget und Planung Ihres Betriebs passt.",
    green:
      "Sie möchten Ihre Standorte grüner versorgen? Wir beziehen Ökostrom- und Biogasangebote gerne in Ihre Beschaffung ein. Anteil, Herkunftsnachweise, Verfügbarkeit und Konditionen prüfen wir gemeinsam mit dem Versorger.",
  },
  voices: false,
  faq: [
    {
      q: "Wie bringt die Bündelung unserem Unternehmen bessere Konditionen?",
      a: "Wir bündeln den Bedarf Ihres Unternehmens mit dem weiterer Betriebe. Das größere Gesamtvolumen stärkt unsere Verhandlungsposition gegenüber Energieversorgern. Wir holen Angebote ein und prüfen, welche Konditionen zu Ihrem Verbrauch und Ihren Laufzeiten passen. Das funktioniert für einen Standort ebenso wie für mehrere. Ob und wie viel Sie sparen, zeigt der konkrete Angebotsvergleich.",
    },
    {
      q: "Festpreis oder flexibel – was passt zu unserem Betrieb?",
      a: "Das hängt von Verbrauchsprofil, Betriebszeiten, Budget und Risikobereitschaft ab. Wir beobachten täglich den Markt und prüfen Festpreis, flexible Beschaffung sowie bei passendem Volumen und Angebot auch Tranchenmodelle. Flexible Preise können steigen oder sinken; ein Festpreis schafft Planbarkeit im vereinbarten Umfang. Sie entscheiden auf Basis unserer Empfehlung.",
    },
    {
      q: "Welche Daten brauchen Sie und wann können wir wechseln?",
      a: "Für den Einstieg reichen eine Standortliste, aktuelle Strom- und Gasabrechnungen und die bestehenden Vertragslaufzeiten. Vorhandene Lastgänge beziehen wir ein. Die Umstellung planen wir je Lieferstelle zum vertraglich möglichen Zeitpunkt – unterschiedliche Laufzeiten sind kein Hindernis für einen schrittweisen Einstieg.",
    },
    {
      q: "Was kostet die Betreuung und wer bleibt zuständig?",
      a: "Für unsere Beratung entstehen Ihnen keine Kosten. Bei erfolgreicher Vermittlung erhalten wir eine Provision vom Energieversorger; Konditionen und Leistungsumfang besprechen wir transparent. Ben und Joshua bleiben Ihre Ansprechpartner, koordinieren Anliegen mit dem Versorger und begleiten weitere Standorte sowie anstehende Vertragsverlängerungen. Günstigere Preise können wir nicht pauschal garantieren.",
    },
  ],
  contact: {
    title: ["Mehr Einkaufskraft.", "Für Ihr Unternehmen."],
    text: "Wo liegen die Möglichkeiten für Ihre Standorte? Bringen Sie Ihre aktuellen Strom- und Gasabrechnungen mit. Wir klären Verbrauch, Laufzeiten und Ziele – und zeigen Ihnen, wie der nächste Angebotsvergleich aussieht.",
  },
};

// Kundenstimmen: Text und Fotos aus den Social-Media-Beiträgen des Kunden
// (29.10.2026). Nur echte, vom Kunden gelieferte Stimmen ergänzen.
export const voices = [
  {
    title: ["Klare Antworten.", "Kurze Wege."],
    quote:
      "Ich schätze die unkomplizierte Zusammenarbeit mit Domvesta. Feste Ansprechpartner, verständliche Antworten und Unterstützung bei der Abstimmung mit den Versorgern – das entlastet uns im Tagesgeschäft.",
    name: "Carlo Kuhnert",
    from: "Kuhnert Immobilien",
    img: "testimonial-kuhnert",
    height: 471,
    alt: "Carlo Kuhnert neben dem Logo von Kuhnert Immobilien",
  },
  {
    title: ["Persönlich betreut.", "Im Alltag entlastet."],
    quote:
      "Bei Fragen sind Ben und Joshua schnell erreichbar und kümmern sich persönlich. Das erleichtert uns den Verwaltungsalltag und gibt uns mehr Zeit für unsere Eigentümer, Mieter und Objekte.",
    name: "BKM Immobilienverwaltung",
    from: "Kundenstimme aus der Verwaltung",
    img: "testimonial-bkm",
    height: 469,
    alt: "Das Team der BKM Immobilienverwaltung vor dem Firmenlogo",
  },
] as const;
