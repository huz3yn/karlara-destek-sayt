// Local Postgres for development only: a real Postgres 17 (the same major version as Neon's default),
// run from the embedded-postgres package, so neither Docker nor a system install is needed.
// Data lives in .data/pg (git-ignored). Start it with `npm run db:local` and keep it running beside
// `npm run dev`; stop it with Ctrl+C. The site's .env.local points DATABASE_URI at it:
//   DATABASE_URI=postgres://karlara:karlara@127.0.0.1:5433/karlara
import EmbeddedPostgres from 'embedded-postgres';
import { existsSync } from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve('.data/pg');
const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: 'karlara',
  password: 'karlara',
  port: 5433,
  persistent: true,
  // UTF8 like Neon; Windows would otherwise pick WIN1252, which cannot store "ə"
  initdbFlags: ['--encoding=UTF8', '--locale=C'],
  onLog: () => {},
});

const fresh = !existsSync(path.join(dataDir, 'PG_VERSION'));
if (fresh) await pg.initialise();
await pg.start();
if (fresh) await pg.createDatabase('karlara');
console.log('Local Postgres ready: postgres://karlara:karlara@127.0.0.1:5433/karlara (Ctrl+C to stop)');

const stop = async () => {
  await pg.stop();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
