import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN "seed_src" varchar;
  CREATE INDEX "media_seed_src_idx" ON "media" USING btree ("seed_src");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "media_seed_src_idx";
  ALTER TABLE "media" DROP COLUMN "seed_src";`)
}
