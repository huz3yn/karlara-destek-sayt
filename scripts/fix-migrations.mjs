// Payload writes migrations with type-only names in a value import
//   import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
// Node runs the Payload CLI on its own TypeScript support (--disable-transpile, see package.json), which
// needs `type` on such names. Runs after `npm run migrate:create`; safe to repeat.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('src/migrations');
for (const file of await readdir(dir)) {
  if (!file.endsWith('.ts') || file === 'index.ts') continue;
  const p = path.join(dir, file);
  const src = await readFile(p, 'utf8');
  const out = src.replace(/import \{([^}]*)\} from '@payloadcms\/db-postgres'/, (_m, names) => {
    const list = names.split(',').map((n) => n.trim()).filter(Boolean)
      .map((n) => (/^(Migrate(Up|Down)Args)$/.test(n) ? `type ${n}` : n));
    return `import { ${list.join(', ')} } from '@payloadcms/db-postgres'`;
  });
  if (out !== src) {
    await writeFile(p, out);
    console.log('fixed', file);
  }
}
