import * as fs from 'fs';
import * as path from 'path';

const CSV_DIR = path.resolve(process.cwd(), 'testdata'); // Folder containing your .csv files
const OUTPUT_FILE = path.resolve(process.cwd(), 'utils/generatedCsvSchema.ts');

function generateCsvSchema() {
  if (!fs.existsSync(CSV_DIR)) {
    throw new Error(`Directory not found: ${CSV_DIR}`);
  }

  const csvFiles = fs.readdirSync(CSV_DIR).filter((file) => file.endsWith('.csv'));

  let schemaEntries: string[] = [];
  let pathEntries: string[] = [];

  for (const file of csvFiles) {
    const alias = path.basename(file, '.csv'); // e.g., "users.csv" -> "users"
    const fullPath = path.join(CSV_DIR, file);
    const firstLine = fs.readFileSync(fullPath, 'utf-8').split(/\r?\n/)[0];

    if (!firstLine) continue;

    // Extract column headers and strip quotes/whitespace
    const headers = firstLine
      .split(',')
      .map((h) => h.trim().replace(/^"|"$/g, ''))
      .filter(Boolean);

    const fields = headers.map((header) => `    "${header}": string;`).join('\n');

    schemaEntries.push(`  "${alias}": {\n${fields}\n  };`);
    pathEntries.push(`  "${alias}": "data/${file}",`);
  }

  const outputContent = `// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Run "npm run sync-data" whenever you add or modify CSV columns.

export const csvFilePaths = {
${pathEntries.join('\n')}
} as const;

export interface CsvSchemaMap {
${schemaEntries.join('\n')}
}
`;

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf-8');
  console.log(`✅ Generated CSV types for ${csvFiles.length} file(s) -> ${OUTPUT_FILE}`);
}

generateCsvSchema();
