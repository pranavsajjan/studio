
import { SidebarNav } from '@/components/sidebar-nav';
import { MusicPlayer } from '@/components/music-player';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <SidebarNav />
      <main className="flex-1 overflow-y-auto relative pb-32">
        <div className="max-w-7xl mx-auto p-8">
          {children}
        </div>
      </main>
      <MusicPlayer />
    </div>
  );
}
