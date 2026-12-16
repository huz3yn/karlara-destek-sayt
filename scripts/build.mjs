// Build used by Vercel (npm run build). With a database (DATABASE_URI) it first applies the committed
// Payload migrations (src/migrations), so the tables exist before pages are built from them; without a
// database it builds the site from the built-in content in src/content, as before the CMS.
import { spawnSync } from 'node:child_process';

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

// DATABASE_URL is the name Vercel's Neon integration uses
if (process.env.DATABASE_URI || process.env.DATABASE_URL) {
  console.log('[build] database set: applying Payload migrations');
  run('npx', ['payload', '--disable-transpile', 'migrate']);
} else {
  console.log('[build] no DATABASE_URI: building from the built-in content');
}
run('npx', ['next', 'build']);
