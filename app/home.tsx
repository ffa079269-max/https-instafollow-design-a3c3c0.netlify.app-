import { Redirect } from 'expo-router';
import { PageShell } from '@/components/layout/PageShell';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { HomeContent } from '@/components/feature/HomeContent';
import { useLayout } from '@/hooks/useLayout';
import { useSession } from '@/hooks/useSession';
export function HomePage() {
  const { entered } = useSession(); const { wide } = useLayout();
  if (!entered) return <Redirect href="/" />;
  return <PageShell><BrandHeader compact /><HomeContent wide={wide} /></PageShell>;
}
export default HomePage;
