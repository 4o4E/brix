import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import mime from 'mime-types';

// Skill 在没有 node_modules 的机器上也要能独立运行。
const require = createRequire(import.meta.url);
const license = await readFile(createRequire(require.resolve('mime-types')).resolve('mime-db/LICENSE'), 'utf8');
const types = { ...mime.types, tgz: 'application/gzip', zst: 'application/zstd', wav: 'audio/wav' };
const sorted = Object.fromEntries(Object.keys(types).sort().map(ext => [ext, types[ext]]));
await writeFile(new URL('../skills/brix-browser/scripts/mime.mjs', import.meta.url), `// Generated from mime-types / mime-db by npm run generate:mime.
/*
${license.trim()}
*/
import { extname } from 'node:path';

const types = ${JSON.stringify(sorted, null, 2)};

export function fileMime(filename) {
  const ext = extname(filename).slice(1).toLowerCase();
  return Object.hasOwn(types, ext) ? types[ext] : 'application/octet-stream';
}
`);
