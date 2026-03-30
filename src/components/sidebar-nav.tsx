
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, PlusSquare, Heart, Settings, Music2 } from 'lucide-react';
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
    { name: 'Settings & Uploads', href: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-black flex flex-col h-full border-r border-border/50">
      <div className="p-6">
        <Link href="/home" className="flex items-center gap-2">
          <Music2 className="h-8 w-8 text-primary" />
          <span className="text-xl font-headline font-bold text-foreground">TAC Music</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-6">
        <div className="space-y-1">
          {mainNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                pathname === item.href 
                  ? "bg-secondary/50 text-foreground" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/20"
              )}
            >
              <item.icon className={cn("h-5 w-5", pathname === item.href && "text-primary")} />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="space-y-4 pt-4 border-t border-border/50">
          {secondaryNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                pathname === item.href 
                  ? "bg-secondary/50 text-foreground" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/20"
              )}
            >
              <item.icon className={cn("h-5 w-5", pathname === item.href && "text-accent")} />
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-4">
        <div className="bg-primary/10 rounded-lg p-4">
          <p className="text-xs font-semibold text-primary mb-1">FREE ACCOUNT</p>
          <p className="text-[10px] text-muted-foreground">Enjoy unlimited streaming and global library access.</p>
        </div>
      </div>
    </div>
  );
}
