/* Admin panel brand marks (payload.config admin.components.graphics). Styles: app/(payload)/custom.scss */

/** Login and account screens: the round logo with the organization's name */
export function Logo() {
  return (
    <span className="kd-admin-logo">
      {/* eslint-disable-next-line @next/next/no-img-element -- the admin panel has no next/image loader setup */}
      <img src="/brand/karlara-destek-logo-ig.png" alt="" width={56} height={56} />
      <span>
        <strong>Karlara Dəstək</strong>
        <small>İctimai Birliyi · idarəetmə paneli</small>
      </span>
    </span>
  );
}

/** Small mark in the top bar and the sidebar */
export function Icon() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="kd-admin-icon" src="/brand/karlara-destek-logo-ig.png" alt="Karlara Dəstək" width={28} height={28} />
  );
}
