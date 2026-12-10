import { useSeo } from '../hooks/useSeo';
import { NotFoundState } from '../components/States';

export default function NotFound() {
  useSeo({ title: 'Page not found', noindex: true });
  return <NotFoundState />;
}
