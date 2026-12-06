/**
 * Schreibt public/lead-taxonomy.json aus src/data/leadTaxonomy.ts (Teil von `npm run build`).
 * `npm run taxonomy -- --n8n` gibt zusätzlich die kompakte Zeile `const TAXONOMY = …` für den n8n-Node «Parse & Validate» aus
 * (nach jeder neuen oder umbenannten Leistungsseite dort ersetzen, siehe docs/lead-management/01-architektur.md).
 */
import { writeFileSync } from 'node:fs';
import { taxonomyJson } from '../src/data/leadTaxonomy';

const t = taxonomyJson();
writeFileSync('public/lead-taxonomy.json', JSON.stringify(t, null, 2) + '\n');
console.log(`lead-taxonomy: ${t.services.length} Leistungen`);

if (process.argv.includes('--n8n')) {
  const compact = {
    divisions: Object.fromEntries(t.divisions.map((d) => [d.division_id, d.division_label])),
    services: Object.fromEntries(t.services.map((s) => [s.service_id, [s.division_id, s.service_label, s.page_path, s.inquiry_type]])),
  };
  console.log(`const TAXONOMY = ${JSON.stringify(compact)};`);
}
