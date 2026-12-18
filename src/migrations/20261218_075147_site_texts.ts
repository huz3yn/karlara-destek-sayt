import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_texts_group" AS ENUM('nav', 'home', 'about', 'activities', 'projects', 'partners', 'news', 'events', 'courses', 'contact', 'joinPage', 'join', 'forms', 'cta', 'footer', 'common', 'brand', 'language', 'breadcrumbs', 'a11y', 'notFound', 'error', 'siteDescription', 'skipToContent');
  CREATE TABLE "texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" "enum_texts_group",
  	"key" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "texts_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "texts_id" integer;
  ALTER TABLE "texts_locales" ADD CONSTRAINT "texts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."texts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "texts_key_idx" ON "texts" USING btree ("key");
  CREATE INDEX "texts_updated_at_idx" ON "texts" USING btree ("updated_at");
  CREATE INDEX "texts_created_at_idx" ON "texts" USING btree ("created_at");
  CREATE UNIQUE INDEX "texts_locales_locale_parent_id_unique" ON "texts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "texts_locales_parent_id_idx" ON "texts_locales" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_texts_fk" FOREIGN KEY ("texts_id") REFERENCES "public"."texts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_texts_id_idx" ON "payload_locked_documents_rels" USING btree ("texts_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "texts_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "texts" CASCADE;
  DROP TABLE "texts_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_texts_fk";
  
  DROP INDEX "payload_locked_documents_rels_texts_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "texts_id";
  DROP TYPE "public"."enum_texts_group";`)
}
