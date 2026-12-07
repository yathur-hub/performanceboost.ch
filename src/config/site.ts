/** Zentrale Firmen- und Kontaktangaben. Überall von hier lesen, nie hart codieren. */
export const SITE = {
  name: 'performanceboost',
  baseUrl: 'https://performanceboost.ch',
  owner: 'Yathur Nathan',
  email: 'hallo@performanceboost.ch',
  street: 'Patschär 4',
  postalCode: '7306',
  locality: 'Fläsch',
  region: 'Graubünden',
  country: 'CH',
  linkedinPerson: 'https://www.linkedin.com/in/yathurnathan/',
  logoUrl:
    'https://raw.githubusercontent.com/yathur-hub/performanceboost-brandassets/main/perfromanceboost_logo_transparent-removebg-preview.png',
  /** Social-Sharing-Bild (1200 × 630): Favicon-Marke auf dunklem Grund, public/images/og-image.png */
  ogImageUrl: 'https://performanceboost.ch/images/og-image.png',
  /** Porträt Yathur Nathan (12/2026), selbst gehostet in public/images/portrait. Quadrat: Kopf und Schultern mittig. */
  portraitUrl: '/images/portrait/yathur-nathan-square-320.webp',
  portraitSrcSet:
    '/images/portrait/yathur-nathan-square-160.webp 160w, /images/portrait/yathur-nathan-square-320.webp 320w, /images/portrait/yathur-nathan-square-640.webp 640w',
  /** Absolute JPG-Fassung für strukturierte Daten. */
  portraitSchemaUrl: 'https://performanceboost.ch/images/portrait/yathur-nathan-square-800.jpg',
  /** Hochformat 4:5 (Über uns). */
  portrait4x5Url: '/images/portrait/yathur-nathan-4x5-640.webp',
  portrait4x5SrcSet: '/images/portrait/yathur-nathan-4x5-640.webp 640w, /images/portrait/yathur-nathan-4x5-1080.webp 1080w',
} as const;

/** n8n-Webhook für das Kontaktformular (Payload-Vertrag: docs/lead-payload-v3.md). */
export const CONTACT_WEBHOOK_URL: string =
  import.meta.env?.VITE_CONTACT_WEBHOOK_URL ||
  'https://n8n.performanceboost.ch/webhook/performanceboost/contact-v3';
