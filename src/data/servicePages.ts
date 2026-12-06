/**
 * Gemeinsames Datenmodell der Leistungsseiten unter einem Geschäftsbereich (Studios: /studios/<slug>, Media: /media/<slug>).
 * Darstellung: src/views/ServicePageView.tsx. Reihenfolge der Abschnitte pro Seite über `order`.
 */
import type { DivisionId } from './divisions';

export type StudioSectionKey = 'intro' | 'offerings' | 'distinction' | 'applications' | 'approach' | 'day' | 'process' | 'deliverables' | 'principles' | 'outlook' | 'media' | 'reference' | 'cross' | 'faq';

export interface StudioMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  poster?: string;
  caption?: string;
  /** Seitenverhältnis, z. B. '16/9', '9/16', '4/5'. */
  aspect: string;
}

export interface ServicePage {
  slug: string;
  path: `/studios/${string}` | `/media/${string}`;
  /** Leistungsname in Menü, Breadcrumb und Karten. */
  name: string;
  /** Kurzbeschreibung für Karten und Menü. */
  teaser: string;
  /** Formatbild im Hero: Kinoformat, mehrere Plattformformate, Hochformat mit Interviewbildaufbau, Kontaktbogen. */
  frame: 'cinema' | 'formats' | 'portrait' | 'contact' | 'column' | 'transcript' | 'logbook' | 'masthead';
  order: StudioSectionKey[];
  hero: { title: string; intro: string; ctaLabel: string };
  intro: { title: string; paragraphs: string[]; audienceTitle: string; audience: string[] };
  offerings: { title: string; intro?: string; groups: { label: string; items: { title: string; desc: string }[] }[] };
  distinction?: { title: string; intro: string; columns: { title: string; desc: string; points: string[] }[]; note?: string };
  applications: { title: string; intro?: string; items: { title: string; desc: string }[]; /** Hinweis, dass es sich um Beispiele handelt. */ note?: string };
  approach: { title: string; intro: string; items: { title: string; desc: string }[] };
  /** Beispielablauf eines Produktionstags (nur Fotografie & Social Content), ausdrücklich als Beispiel gekennzeichnet. */
  day?: { title: string; intro: string; slots: { time: string; title: string; desc: string }[]; note: string };
  process: { title: string; intro: string; steps: { label: string; title: string; desc: string }[] };
  deliverables: { title: string; intro: string; items: { title: string; desc: string; format?: string }[]; note: string };
  media: StudioMediaItem[];
  /** ID aus TESTIMONIALS_DATA (wörtlich), nur wenn der Wortlaut die Leistung belegt. */
  testimonial?: { id: string; context: string };
  cross: { title: string; intro: string; items: { to: DivisionId; href: string; title: string; desc: string }[] };
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; label: string };
  /** Media: redaktionelle Ansprache per E-Mail (kein CRM-Lead), Auftragsarbeiten optional über das Formular. */
  contact?: { mode: 'editorial'; subject: string; commissionLabel?: string; commissionText?: string };
  /** Für die Leistung relevante Qualitätsstandards (Media), mit Link auf die vollständige Seite. */
  principles?: { title: string; intro: string; items: { title: string; desc: string }[] };
  /** Vorhaben in Vorbereitung (Media Publishing), klar als nicht veröffentlicht gekennzeichnet. */
  outlook?: { title: string; intro: string; items: { title: string; desc: string }[] };
  seo: { title: string; description: string; serviceType: string; keywords: string[] };
  /** Benötigtes Bild- und Filmmaterial (Dokumentation, nicht auf der Website). */
  assetNeeds: string[];
}

