export interface NavLink {
  label: string;
  href: string;
}
export interface ProblemItem {
  problem: string;
  solution: string;
}
export interface DasProblemCard {
  problem: string;
  solution: string;
}
export interface LeistungItem {
  icon: string;
  title: string;
  description: string;
  bullets: string[];
}
export interface ProzessStep {
  icon: string;
  title: string;
  duration: string;
  body: string;
}
export interface ErgebnisItem {
  metric: string;
  label: string;
  context: string;
  col: number;
}
export interface WarumWirItem {
  icon: string;
  title: string;
  text: string;
}
export interface VergleichRow {
  kriterium: string;
  skalero: string;
  andere: string;
}
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  location: string;
  tags: string[];
  instagram: string;
  linkedin: string;
}
export interface ReferenzItem {
  name: string;
  branche: string;
  initials: string;
  quote: string;
}
export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteContent {
  brand: string;
  calendlyUrl: string;
  ctaPrimary: string;
  logoUrl: string;
  navigation: NavLink[];
  socials: { instagram: string; tiktok: string; linkedin: string };
  hero: {
    badge: string;
    headlineStable: string;
    rotatingWords: string[];
    subtitle: string;
    videoUrl: string;
    primaryCta: string;
    secondaryCta: string;
  };
  videoSection: {
    eyebrow: string;
    headline: string;
    headlineOrange: string;
    subtitle: string;
    youtubeUrl: string;
    thumbnailUrl: string;
    playLabel: string;
    bottomLabel: string;
  };
  problems: {
    headline: string;
    items: ProblemItem[];
  };
  dasProblem: {
    eyebrow: string;
    headline: string;
    headlineGradient: string;
    subtitle: string;
    ctaHeadline: string;
    ctaHeadlineGradient: string;
    cards: DasProblemCard[];
  };
  leistungen: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: LeistungItem[];
  };
  prozess: {
    eyebrow: string;
    headline: string;
    headlineGradient: string;
    subtitle: string;
    steps: ProzessStep[];
  };
  ergebnisse: {
    eyebrow: string;
    headline: string;
    headlineGradient: string;
    subtitle: string;
    items: ErgebnisItem[];
  };
  versprechen: {
    eyebrow: string;
    lines: string[];
    subtitle: string;
  };
  warumWir: {
    eyebrow: string;
    headline: string;
    headlineGradient: string;
    subtitle: string;
    items: WarumWirItem[];
  };
  vergleich: {
    eyebrow: string;
    headline: string;
    headlineGradient: string;
    ctaHeadline: string;
    ctaHeadlineGradient: string;
    rows: VergleichRow[];
  };
  team: {
    eyebrow: string;
    headline: string;
    headlineGradient: string;
    subtitle: string;
    pullQuote: string;
    pullQuoteAuthor: string;
    members: TeamMember[];
  };
  ueberUns: {
    eyebrow: string;
    headline: string;
    text: string;
    bullets: string[];
    videoUrl: string;
    videoTitle: string;
    teamPhotoUrl: string;
    teamPhotoAlt: string;
  };
  referenzen: {
    eyebrow: string;
    headline: string;
    items: ReferenzItem[];
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: FaqItem[];
  };
  kontakt: {
    videoUrl: string;
    marquee: string;
    headline: string;
    subtitle: string;
    cta: string;
    note: string;
    availability: string;
  };
  legal: {
    impressum: string;
    datenschutz: string;
    agb: string;
  };
}

const PLACEHOLDER_VIDEO =
  "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

export const defaultContent: SiteContent = {
  brand: "Skalero",
  calendlyUrl: "https://calendly.com/skalero/30min",
  ctaPrimary: "Kostenloses Strategiegespräch",
  logoUrl: "/skalero-logo-new.png",
  navigation: [
    { label: "Leistungen", href: "#leistungen" },
    { label: "Prozess", href: "#prozess" },
    { label: "Über uns", href: "#ueber-uns" },
    { label: "Kontakt", href: "#kontakt" },
  ],
  socials: {
    instagram: "https://instagram.com/skalero.de",
    tiktok: "https://tiktok.com/@skalero",
    linkedin: "https://linkedin.com/company/skalero",
  },
  hero: {
    badge: "Spezialisiert auf Handwerksbetriebe",
    headlineStable: "Dein Handwerk verdient",
    rotatingWords: [
      "mehr Wachstum.",
      "mehr Aufträge.",
      "bessere Kunden.",
      "mehr Sichtbarkeit.",
      "volle Auftragsbücher.",
      "echten Erfolg.",
    ],
    subtitle:
      "Wir machen Handwerksbetriebe digital sichtbar — mit Websites, Werbekampagnen und Content, das funktioniert. Aus dem Handwerk. Fürs Handwerk.",
    videoUrl: PLACEHOLDER_VIDEO,
    primaryCta: "Erstgespräch buchen",
    secondaryCta: "Unsere Leistungen",
  },
  videoSection: {
    eyebrow: "Skalero in Aktion",
    headline: "Sieh, was wir für",
    headlineOrange: "Handwerksbetriebe leisten.",
    subtitle:
      "Echte Ergebnisse, echte Betriebe. Wir erklären in 3 Minuten, wie wir deinen Betrieb online zum Laufen bringen.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnailUrl: "",
    playLabel: "Video ansehen · 3 Min.",
    bottomLabel: "Skalero erklärt — Marketing fürs Handwerk",
  },
  problems: {
    headline: "Dein Betrieb ist gut. Es weiß bloß keiner.",
    items: [
      {
        problem: "Mein Telefon klingelt nicht mehr so wie früher.",
        solution:
          "Wir bauen dir einen Online-Auftritt, der täglich Anfragen liefert. Planbar statt zufällig.",
      },
      {
        problem: "Die Anfragen, die kommen, sind die falschen.",
        solution:
          "Wir steuern über gezielte Werbung, wer dich findet — Premium-Kunden statt Schnäppchenjäger.",
      },
      {
        problem: "Marketing-Geld versenkt, ohne Ergebnis.",
        solution:
          "Wir zeigen dir jeden Euro: Was rein geht, was raus kommt. Schwarz auf weiß, monatlich.",
      },
      {
        problem: "Ich finde keine guten Mitarbeiter mehr.",
        solution:
          "Wir bauen Social Recruiting auf — Gesellen und Azubis bewerben sich bei DIR.",
      },
    ],
  },
  dasProblem: {
    eyebrow: "Die Realität im Handwerk",
    headline: "Wo stehst du",
    headlineGradient: "gerade?",
    subtitle:
      "Klick auf das Problem, das dir am bekanntesten vorkommt — und sieh, wie wir es lösen.",
    ctaHeadline: "Klingt bekannt?",
    ctaHeadlineGradient: "Lass uns drüber reden.",
    cards: [
      {
        problem: "Zu wenig Aufträge",
        solution: "Ads + Landingpage, die qualifizierte Anfragen bringen",
      },
      {
        problem: "Nur Billig-Aufträge",
        solution: "Hochwertigere Zielgruppen, bessere Anfragen, mehr Marge",
      },
      {
        problem: "Keine Sichtbarkeit online",
        solution:
          "Du wirst gefunden, bevor die Konkurrenz überhaupt angerufen wird",
      },
    ],
  },
  leistungen: {
    eyebrow: "Unsere Disziplinen",
    headline: "Alles, was dein Betrieb online braucht.",
    subtitle:
      "Vom ersten Klick bis zum unterschriebenen Auftrag. Ein System statt Patchwork.",
    items: [
      {
        icon: "IconWorld",
        title: "Websites, die verkaufen",
        description:
          'Schnell. Mobil. Conversion-optimiert. Nicht „schöne Visitenkarte", sondern Anfrage-Maschine.',
        bullets: [
          "Hero → Trust → Leistungen → Kontakt",
          "Mobile-First Design",
          "Eigenes CMS — Texte selbst ändern",
        ],
      },
      {
        icon: "IconSpeakerphone",
        title: "Werbekampagnen",
        description:
          "Google + Meta Ads, täglich überwacht, wöchentlich optimiert. Wenn's nicht rentiert, schalten wir ab.",
        bullets: [
          "Google Ads für Such-Intent",
          "Meta Ads für Reichweite & Retargeting",
          "Klare KPIs: CPL, Termin-Quote, ROI",
        ],
      },
      {
        icon: "IconBrandInstagram",
        title: "Social Media & Content",
        description:
          "Instagram, TikTok, Facebook. Vertrauen aufbauen, Betrieb zeigen — authentisch, nicht polished.",
        bullets: [
          "Content-Plan auf 3 Monate",
          "Content Days vor Ort — 1 Tag = 6 Wochen Material",
          "Schnitt zu 20–30 Clips inklusive",
          "Community-Management inklusive",
        ],
      },
      {
        icon: "IconUsers",
        title: "Recruiting-Ads",
        description:
          "Fachkräfte finden über Social Media. Gesellen und Azubis bewerben sich bei DIR, nicht umgekehrt.",
        bullets: [
          "Meta Ads gezielt für Fachkräfte in deiner Region",
          "Ansprechende Stellenanzeigen & Creatives",
          "Bewerbungs-Landingpage inklusive",
        ],
      },
    ],
  },
  prozess: {
    eyebrow: "So arbeiten wir",
    headline: "Drei Schritte.",
    headlineGradient: "Klarer Plan.",
    subtitle:
      "Vom ersten Gespräch bis zum vollen Auftragsbuch — du weißt immer, wo wir stehen und was als nächstes kommt.",
    steps: [
      {
        icon: "IconPhone",
        title: "Erstgespräch",
        duration: "30 Min · kostenlos",
        body: "Wir lernen deinen Betrieb kennen. Wo stehst du, wo willst du hin, was hat schon nicht funktioniert. Ehrlich, direkt — kein Verkaufsgespräch.",
      },
      {
        icon: "IconRocket",
        title: "Strategie & Umsetzung",
        duration: "Woche 1–4",
        body: "Wir bauen was du brauchst: Website, Ads, Social Media — oder alles zusammen. Maßgeschneidert, nicht von der Stange.",
      },
      {
        icon: "IconTrendingUp",
        title: "Wachstum & Kontrolle",
        duration: "Laufend",
        body: "Monatlicher Strategie-Call, wöchentliche Updates, messbare KPIs. Du siehst jeden Euro und was er bringt.",
      },
    ],
  },
  ergebnisse: {
    eyebrow: "Was du erwarten kannst",
    headline: "Konkrete Ergebnisse.",
    headlineGradient: "Keine Versprechen.",
    subtitle:
      "Scroll durch — das sind die Ergebnisse, auf die unsere Kunden sich verlassen.",
    items: [
      {
        metric: "3×",
        label: "Mehr Anfragen",
        context: "Typisch in den ersten 90 Tagen",
        col: 0,
      },
      {
        metric: "Top 3",
        label: "Google-Position",
        context: "Für lokale Suchbegriffe in 60 Tagen",
        col: 1,
      },
      {
        metric: "14 Tage",
        label: "Website live",
        context: "Vom Erstgespräch zur fertigen Seite",
        col: 2,
      },
      {
        metric: "Woche 1",
        label: "Erste Anfragen",
        context: "Deine Seite arbeitet sofort für dich",
        col: 0,
      },
      {
        metric: "100%",
        label: "Transparenz",
        context: "Monatlicher Report — jeder Euro sichtbar",
        col: 1,
      },
      {
        metric: "24 / 7",
        label: "Aktiv für dich",
        context: "Auch wenn du auf der Baustelle bist",
        col: 2,
      },
    ],
  },
  versprechen: {
    eyebrow: "Unser Versprechen",
    lines: [
      "Kein Pauschalpaket.",
      "Kein Marketing-Bullshit.",
      "Nur was deinen Betrieb\nwirklich nach vorne bringt.",
    ],
    subtitle:
      "Jedes Angebot ist individuell — weil kein Betrieb wie der andere ist. Im Erstgespräch hören wir zu, analysieren und machen dir dann einen konkreten Vorschlag.",
  },
  warumWir: {
    eyebrow: "Warum Skalero",
    headline: "Nicht die größte Agentur.",
    headlineGradient: "Aber die richtige für dich.",
    subtitle:
      "Die meisten Agenturen kennen deine Branche nicht. Wir schon. Das macht den Unterschied.",
    items: [
      {
        icon: "IconTool",
        title: "Wir kommen aus dem Handwerk",
        text: "Angelos Vater ist seit 20+ Jahren Fliesenleger. Wir kennen euren Alltag, eure Sprache, eure Probleme. Kein Freelancer aus dem Co-Working-Space.",
      },
      {
        icon: "IconTarget",
        title: "100% auf Handwerk fokussiert",
        text: "Wir arbeiten ausschließlich mit Handwerksbetrieben. Keine Mode-Brands, kein E-Commerce, kein SaaS. Nur Handwerk.",
      },
      {
        icon: "IconPhone",
        title: "Direkter Draht zu den Gründern",
        text: "Kein Account-Manager der dich durchstellt. Du redest direkt mit Angelo oder Jenny — immer.",
      },
      {
        icon: "IconChartBar",
        title: "Transparenz statt Buzzwords",
        text: "Monatliche Reports in Klartext. Kein Marketing-Deutsch, keine geschönten Zahlen. Du siehst genau, was dein Geld bringt.",
      },
      {
        icon: "IconClock",
        title: "Reaktionszeit unter 24 Stunden",
        text: "Wenn du Freitagnachmittag schreibst, antwortest du nicht erst Montag. Wir sind erreichbar wenn du uns brauchst.",
      },
    ],
  },
  vergleich: {
    eyebrow: "Der Unterschied",
    headline: "Skalero vs.",
    headlineGradient: "typische Marketing-Agentur",
    ctaHeadline: "Überzeug dich selbst —",
    ctaHeadlineGradient: "kostenlos und unverbindlich",
    rows: [
      {
        kriterium: "Branchenerfahrung",
        skalero: "Spezialisiert auf Handwerk seit Tag 1",
        andere: "Generalist für alle Branchen",
      },
      {
        kriterium: "Kommunikation",
        skalero: "Direkt mit den Gründern",
        andere: "Account-Manager-Kette",
      },
      {
        kriterium: "Transparenz",
        skalero: "Monatlicher Report in Klartext",
        andere: "Schöngerechnete Dashboards",
      },
      {
        kriterium: "Verständnis",
        skalero: "Kennen Baustellen-Alltag",
        andere: "Kennen nur PowerPoints",
      },
      {
        kriterium: "Reaktionszeit",
        skalero: "Unter 24h garantiert",
        andere: "Ticket-System, 3–5 Werktage",
      },
      {
        kriterium: "Preisgestaltung",
        skalero: "Individuell, nach Bedarf",
        andere: "Pauschalpreise von der Stange",
      },
      {
        kriterium: "Content",
        skalero: "Echter Betrieb, echte Bilder",
        andere: "Stock-Fotos und Templates",
      },
    ],
  },
  team: {
    eyebrow: "Wer wir sind",
    headline: "Ein Team.",
    headlineGradient: "Echte Leidenschaft.",
    subtitle:
      "Jung, hungrig, handwerknah. Wir wissen, was Betriebe brauchen — weil wir selbst damit aufgewachsen sind.",
    pullQuote:
      "Wir machen Marketing für Betriebe, die gute Arbeit leisten — und dafür auch die Anerkennung verdienen.",
    pullQuoteAuthor: "Angelo & Jenny · Skalero",
    members: [
      {
        name: "Angelo",
        role: "Gründer & Marketing-Stratege",
        bio: "Aufgewachsen mit dem Handwerk — sein Vater ist seit über 20 Jahren Fliesenleger. Angelo weiß, was es bedeutet, jeden Tag auf der Baustelle zu stehen. Genau das treibt ihn an, Betrieben zu echten Ergebnissen zu verhelfen.",
        imageUrl: "",
        location: "Stuttgart",
        tags: ["Meta Ads", "Strategie", "Handwerk"],
        instagram: "https://instagram.com/skalero.de",
        linkedin: "https://linkedin.com/company/skalero",
      },
      {
        name: "Jenny",
        role: "Content & Social Media",
        bio: "Marketing ist ihre Leidenschaft — von der ersten Idee bis zum fertigen Reel. Jenny sorgt dafür, dass Handwerksbetriebe auf Social Media nicht nur sichtbar sind, sondern im Gedächtnis bleiben.",
        imageUrl: "",
        location: "Stuttgart",
        tags: ["Content", "Social Media", "Video"],
        instagram: "https://instagram.com/skalero.de",
        linkedin: "https://linkedin.com/company/skalero",
      },
    ],
  },
  ueberUns: {
    eyebrow: "Wer wir sind",
    headline: "Wir kennen Werkbank und Werbebudget.",
    text: "Skalero wurde von einem Paar gegründet, das selbst aus dem Handwerk kommt. Eigene Marken aufgebaut, sechsstellige Werbebudgets bewegt. Wir wissen, wo bei dir der Hund begraben liegt — und wie man ihn ausgräbt.",
    bullets: [
      "100% spezialisiert auf Handwerk",
      "5+ Jahre Marketing-Erfahrung",
      "24h Antwort-Zeit garantiert",
    ],
    videoUrl: PLACEHOLDER_VIDEO,
    videoTitle: "Warum Skalero — von uns selbst erklärt",
    teamPhotoUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
    teamPhotoAlt: "Handwerker auf der Baustelle",
  },
  referenzen: {
    eyebrow: "Stimmen aus echten Werkstätten",
    headline: "Betriebe, die heute volle Auftragsbücher haben.",
    items: [
      {
        name: "Michael K.",
        branche: "Sanitär · Stuttgart",
        initials: "MK",
        quote: "In 3 Monaten mehr Anfragen als im ganzen Jahr davor.",
      },
      {
        name: "Andrea W.",
        branche: "Maler · Hessen",
        initials: "AW",
        quote: "12 Gesellen-Bewerbungen in 6 Wochen über Social Recruiting.",
      },
      {
        name: "Tobias R.",
        branche: "Dachdecker · NRW",
        initials: "TR",
        quote: "Endlich eine Agentur, die nicht in Fremdwörtern spricht.",
      },
      {
        name: "Stefan B.",
        branche: "Elektro · BW",
        initials: "SB",
        quote: "Die beiden verstehen das Handwerk. Tag und Nacht Unterschied.",
      },
    ],
  },
  faq: {
    eyebrow: "Häufige Fragen",
    headline: "Bevor du fragst.",
    items: [
      {
        q: "Wie läuft das Onboarding?",
        a: "Erstgespräch (30 min) → Analyse + schriftlicher Plan → Vertrag → Kickoff-Call. Ab da bekommst du wöchentliche Loom-Updates und einen monatlichen Strategie-Call.",
      },
      {
        q: "Wie lange ist die Laufzeit?",
        a: "Website-Projekte: keine Laufzeit, die Seite gehört dir. Werbe- + Social-Betreuung: 3 Monate Mindestlaufzeit, danach monatlich kündbar.",
      },
      {
        q: "Wie sieht die Zusammenarbeit aus?",
        a: "1–2 Stunden pro Monat für unseren Strategie-Call. Den Rest übernehmen wir. Kein Buzzword-Bingo, deutsche Sprache, direkter Draht zu den Gründern.",
      },
      {
        q: "Was kostet das?",
        a: "Preise besprechen wir im Erstgespräch — und erst dann, wenn wir verstanden haben, was du brauchst. Keine Wischiwaschi-Pauschalen. Nach dem Gespräch bekommst du ein konkretes Angebot.",
      },
      {
        q: "Muss ich selber viel Zeit investieren?",
        a: "Minimal. Einmal im Monat ein 30-minütiger Strategie-Call, plus einmalig ein paar Stunden für das Onboarding. Den Rest übernehmen wir. Du kümmerst dich um dein Handwerk.",
      },
      {
        q: "Was wenn die Ads nicht funktionieren?",
        a: "Dann sagen wir dir das ehrlich — und optimieren so lange bis sie es tun. Wenn nach 90 Tagen echtem Testing nichts funktioniert, hören wir auf und schauen gemeinsam warum. Wir verdienen nur, wenn du Ergebnisse siehst.",
      },
      {
        q: "Macht ihr auch Websites für andere Branchen?",
        a: "Nein. Wir sind bewusst auf Handwerksbetriebe fokussiert. Das bedeutet: tiefes Branchenwissen, erprobte Strategien, und kein Raten. Wenn du kein Handwerksbetrieb bist, empfehlen wir dir jemanden der das besser kann als wir.",
      },
      {
        q: "Was brauche ich um loszulegen?",
        a: "Nichts außer 30 Minuten Zeit für das Erstgespräch. Kein Logo nötig, keine Texte, kein Foto. Das erarbeiten wir zusammen oder produzieren es für dich.",
      },
      {
        q: "Kann ich jederzeit aufhören?",
        a: "Bei Website-Projekten: kein Problem, die Seite gehört dir ab dem ersten Tag. Bei laufender Betreuung (Ads, Social): 3 Monate Mindestlaufzeit, danach monatlich kündbar mit 4 Wochen Frist. Kein Kleingedrucktes.",
      },
    ],
  },
  kontakt: {
    videoUrl: PLACEHOLDER_VIDEO,
    marquee: "MEHR AUFTRÄGE • AUS DEM HANDWERK • PLANBAR WACHSEN • SKALERO • ",
    headline: "Lass uns 30 Minuten reden.",
    subtitle:
      "Kostenlos. Unverbindlich. Wir schauen uns deinen Betrieb an und sagen dir ehrlich, wo Potenzial liegt.",
    cta: "Jetzt Strategiegespräch buchen",
    note: "Kein Risiko. Keine Verpflichtung. 15 Minuten.",
    availability: "Verfügbar für neue Projekte",
  },
  legal: {
    impressum:
      "Skalero\nAngelo & Lisa\nDeutschland · Remote-first\n\nE-Mail: info@skalero.net\nTelefon: +49 (0) 123 456 78 90\n\nUmsatzsteuer-ID: DE000000000\nVerantwortlich für den Inhalt: Angelo, Anschrift wie oben",
    datenschutz:
      "Diese Website verarbeitet personenbezogene Daten nur, soweit dies für die Bereitstellung der Inhalte und Funktionen erforderlich ist.\n\n1. Verantwortlicher\nAngelo & Lisa, info@skalero.net\n\n2. Server-Logs\nBeim Aufruf werden technische Daten (IP, Browser, Zeitpunkt) temporär gespeichert.\n\n3. Calendly\nDer Termin-Button öffnet einen Calendly-Dialog. Calendly verarbeitet dabei die Daten gemäß eigener Datenschutzerklärung.",
    agb: "Allgemeine Geschäftsbedingungen\n\n1. Geltungsbereich\nFür alle Verträge zwischen Skalero und Auftraggebern gelten ausschließlich diese AGB.\n\n2. Leistungen\nUmfang und Inhalt der Leistungen ergeben sich aus dem jeweiligen Angebot.\n\n3. Vergütung & Zahlung\nDie Vergütung richtet sich nach dem individuellen Angebot. Zahlungsfristen 14 Tage netto.\n\n4. Laufzeit\nWebsite-Projekte: ohne Mindestlaufzeit. Laufende Betreuung: 3 Monate Mindestlaufzeit, danach monatlich kündbar.",
  },
};
