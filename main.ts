import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const text = "JavaScript: NaN is a number, [] == ![] is true, and we still trust it with our money.";

if (text.length < 1 || text.length > 160) {
  throw new Error('entry must be 1-160 characters');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, 'entry.txt'), text, 'utf8');
