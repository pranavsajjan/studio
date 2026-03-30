"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, PlusSquare, Heart, Settings, Music2, Globe, Infinity, CloudUpload } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SidebarNav() {
  const pathname = usePathname();

  const mainNav = [
    { name: 'Home', href: '/home', icon: Home },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Your Library', href: '/library', icon: Library },
  ];

  const secondaryNav = [
    { name: 'Create Playlist', href: '#', icon: PlusSquare },
    { name: 'Liked Songs', href: '/library?tab=favorites', icon: Heart },
    { name: 'My Space (Push/Pull)', href: '/settings', icon: CloudUpload },
  ];

  return (
    <div className="w-64 bg-black flex flex-col h-full border-r border-border/50">
      <div className="p-8">
        <Link href="/home" className="flex items-center gap-3">
          <Music2 className="h-10 w-10 text-primary" />
          <span className="text-2xl font-headline font-bold text-foreground tracking-tighter">TAC Music</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-8">
        <div className="space-y-1">
          {mainNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 text-sm font-bold rounded-lg transition-all",
                pathname === item.href 
                  ? "bg-primary/10 text-primary shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/20"
              )}
            >
              <item.icon className={cn("h-5 w-5", pathname === item.href && "text-primary")} />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="space-y-2 pt-6 border-t border-border/30">
          <p className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">My Studio Space</p>
          {secondaryNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 text-sm font-bold rounded-lg transition-all",
                pathname === item.href 
                  ? "bg-accent/10 text-accent shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/20"
              )}
            >
              <item.icon className={cn("h-5 w-5", pathname === item.href && "text-accent")} />
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-6">
        <div className="bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl p-6 border border-primary/20 shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="h-6 w-6 text-primary" />
            <Infinity className="h-5 w-5 text-accent" />
          </div>
          <p className="text-xs font-black text-primary mb-2 uppercase tracking-tighter">Unlimited Global Access</p>
          <p className="text-[10px] text-muted-foreground leading-relaxed">Streaming over 60,000+ tracks. Push your music to the world and pull any track for offline playback.</p>
        </div>
      </div>
    </div>
  );
}
