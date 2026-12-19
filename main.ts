import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string = 'I took one extra hour as interest on years of drool.';
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
