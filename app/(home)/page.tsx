import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/');

export default function Page() {
  return <HomePage />;
}
