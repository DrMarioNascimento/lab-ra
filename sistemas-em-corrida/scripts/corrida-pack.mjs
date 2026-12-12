import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Nitro bundles PGlite's JS without its adjacent runtime data. Keep the
// disposable local PostgreSQL fallback usable in the packaged Node build.
const dir = '.output/server/_libs';
if (existsSync(join(dir, 'electric-sql__pglite.mjs'))) {
  const source = 'node_modules/@electric-sql/pglite/dist';
  for (const name of ['pglite.data', 'pglite.wasm', 'initdb.wasm']) {
    copyFileSync(join(source, name), join(dir, name));
  }
}
