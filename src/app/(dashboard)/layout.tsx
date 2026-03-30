
import { SidebarNav } from '@/components/sidebar-nav';
import { MusicPlayer } from '@/components/music-player';
import { TopNav } from '@/components/top-nav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <SidebarNav />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />
        <main className="flex-1 overflow-y-auto relative pb-32">
          <div className="max-w-7xl mx-auto p-8">
            {children}
          </div>
        </main>
      </div>
      <MusicPlayer />
    </div>
  );
}
