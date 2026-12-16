import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload';

/**
 * Pages are static (rebuilt at most daily), so a change in the admin panel refreshes the whole site
 * at once: it is small, and one item can appear on many pages (news on the home page, project pages…).
 * Skipped outside a Next.js request (the seed script) and when the caller sets context.skipRevalidate.
 */
async function refresh(context: Record<string, unknown>) {
  if (context.skipRevalidate) return;
  try {
    const { revalidatePath } = await import('next/cache');
    revalidatePath('/', 'layout');
  } catch {
    // Not inside Next.js (scripts): nothing is cached there
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, req }) => {
  await refresh(req.context);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  await refresh(req.context);
  return doc;
};
