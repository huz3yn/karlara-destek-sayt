import type { Access, FieldAccess } from 'payload';

/** Roles: "admin" manages users and everything else; "editor" edits content only. */
export type Role = 'admin' | 'editor';

type WithRole = { role?: Role | null } | null | undefined;

export const isAdmin = (user: WithRole) => user?.role === 'admin';

/** Anyone signed in to the admin panel */
export const signedIn: Access = ({ req }) => Boolean(req.user);
/** Only administrators */
export const adminOnly: Access = ({ req }) => isAdmin(req.user as WithRole);
/** Published content is public on the site */
export const anyone: Access = () => true;
/** A user may read and edit their own account; administrators may edit every account */
export const selfOrAdmin: Access = ({ req }) => {
  if (!req.user) return false;
  if (isAdmin(req.user as WithRole)) return true;
  return { id: { equals: req.user.id } };
};
/** Only administrators may change a role */
export const adminField: FieldAccess = ({ req }) => isAdmin(req.user as WithRole);
