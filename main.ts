import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MIN_CHARS = 1;
const MAX_CHARS = 600;

const RECIPE_LINES: readonly string[] = [
  'Soy-Honey Brown-Butter Egg Toast (5 min)',
  '1 thick slice sourdough or white bread',
  '4 pantry staples: 2 tbsp salted butter, 1 egg, 1 tsp soy sauce, 1 tsp honey',
  '',
  '1. Brown 1 tbsp butter in a skillet on medium until nutty (1 min). Coat both sides of bread, toast 90 sec/side until golden and crackling; plate.',
  '2. Add remaining butter; crack in egg. Fry 2-3 min, spooning butter over white, for lacy-crisp edges and a molten yolk; slide onto toast.',
  '3. Off heat, swirl soy sauce and honey into hot brown butter; it foams into a glossy, salty-sweet umami glaze. Spoon sizzling over yolk and crust.',
];

function buildEntry(): string {
  return RECIPE_LINES.join('\n').trim();
}

function validateEntry(text: string): { chars: number; bytes: number } {
  const chars = Array.from(text).length;
  const bytes = Buffer.byteLength(text, 'utf8');
  if (text.trim().length === 0) {
    throw new Error('Entry text must not be empty or whitespace-only.');
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`Entry length ${chars} exceeds allowed ${MIN_CHARS}..${MAX_CHARS} UTF-8 characters.`);
  }
  if (/\r/.test(text)) {
    throw new Error('Entry text must use LF line endings only.');
  }
  return { chars, bytes };
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const entryPath = join(outputDir, 'entry.txt');
  const entry = buildEntry();
  validateEntry(entry);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(entryPath, entry, 'utf8');
}

main();
