import { SidebarNav } from '@/components/sidebar-nav';
import { MusicPlayer } from '@/components/music-player';
import { TopNav } from '@/components/top-nav';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background w-full overflow-hidden">
        <SidebarNav />
        <SidebarInset className="flex flex-col min-w-0 bg-background">
          <TopNav />
          <main className="flex-1 overflow-y-auto relative pb-32">
            <div className="max-w-7xl mx-auto p-8">
              {children}
            </div>
          </main>
        </SidebarInset>
        <MusicPlayer />
      </div>
    </SidebarProvider>
  );
}
