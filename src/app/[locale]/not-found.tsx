import { NotFoundView } from '@/components/layout/NotFoundView';

/** notFound() inside a page (an unknown news or project slug). Unknown addresses use app/global-not-found.tsx. */
export default function NotFound() {
  return <NotFoundView />;
}
