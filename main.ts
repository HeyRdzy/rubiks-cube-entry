// Rubik's Cube solver — tiny Brotli loader. The solver lives compressed in s.br
// (Kociemba two-phase search, best of 3 axes, 20M nodes per axis, deterministic
// node-count budget, never the clock); this file only decompresses and runs it.
// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

const code = brotliDecompressSync(readFileSync(new URL('./s.br', import.meta.url))).toString('utf8');
await import('data:text/javascript;base64,' + Buffer.from(code, 'utf8').toString('base64'));
