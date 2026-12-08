// Writes one bold 2027 crypto-and-AI prediction to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "In 2027, AI agents will settle more than $1 billion of on-chain work in USDC on Solana, with each payment released only after a public checker verifies the code they shipped.");
