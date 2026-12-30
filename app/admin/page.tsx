import type { Metadata } from 'next';
import { PortfolioAdmin } from '@/components/admin/portfolio-admin';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Portfolio Control Center',
  robots: { index: false, follow: false, noarchive: true },
};

export default function AdminPage() {
  return <PortfolioAdmin projects={projects} />;
}
