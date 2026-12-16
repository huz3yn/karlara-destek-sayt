// npm run migrate:create <name>: a new Payload migration in src/migrations, then the import fix
// (scripts/fix-migrations.mjs) that Node's own TypeScript support needs.
import { spawnSync } from 'node:child_process';

const name = process.argv.slice(2);
const r = spawnSync('npx', ['payload', '--disable-transpile', 'migrate:create', ...name, '--skip-empty'], { stdio: 'inherit', shell: process.platform === 'win32' });
if (r.status !== 0) process.exit(r.status ?? 1);
spawnSync('node', ['scripts/fix-migrations.mjs'], { stdio: 'inherit' });
