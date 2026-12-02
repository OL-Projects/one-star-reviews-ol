import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { REVIEW } from './src/review.ts';

export const OUTPUT_PATH = '/output/entry.txt';

const path = process.env.ENTRY_OUT ?? OUTPUT_PATH;
mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, REVIEW, 'utf8');
console.log(`wrote ${REVIEW.length} characters to ${path}`);
