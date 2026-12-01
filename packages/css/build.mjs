#!/usr/bin/env node
// Concatenate src/*.css -> components.css, and copy the generated tokens.css in.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readdirSync(path.join(HERE, 'src')).filter(f => f.endsWith('.css')).sort();
fs.writeFileSync(path.join(HERE, 'components.css'), src.map(f => fs.readFileSync(path.join(HERE, 'src', f), 'utf8')).join(''));
fs.copyFileSync(path.join(HERE, '../tokens/dist/tokens.css'), path.join(HERE, 'tokens.css'));
console.log(`css: ${src.length} component files -> components.css`);
