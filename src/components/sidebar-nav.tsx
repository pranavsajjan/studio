"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, PlusSquare, Heart, Settings, Music2, Globe, Infinity, CloudUpload, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

export function SidebarNav() {
  const pathname = usePathname();

  const mainNav = [
    { name: 'Home', href: '/home', icon: Home },
    { name: 'Search', href: '/search', icon: Search },
  ];

  const libraryNav = [
    { name: 'Your Library', href: '/library', icon: Library },
    { name: 'Liked Songs', href: '/library?tab=favorites', icon: Heart },
    { name: 'Create Playlist', href: '#', icon: PlusSquare },
  ];

  const mySpaceNav = [
    { name: 'My Space (Push/Pull)', href: '/settings', icon: CloudUpload },
    { name: 'Settings', href: '/settings?tab=account', icon: Settings },
  ];

  return (
    <Sidebar collapsible="icon" className="bg-black border-r border-border/50">
      <SidebarHeader className="p-6">
        <Link href="/home" className="flex items-center gap-3">
          <Music2 className="h-8 w-8 text-primary shrink-0" />
          <span className="text-xl font-headline font-bold text-foreground tracking-tighter group-data-[collapsible=icon]:hidden">
            TAC Music
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main Menu Group */}
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="flex w-full items-center justify-between text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors group-data-[collapsible=icon]:hidden">
                Main Menu
                <ChevronRight className="h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {mainNav.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                        tooltip={item.name}
                        className={cn(
                          "font-bold py-6 px-4 rounded-lg",
                          pathname === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
                        )}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        {/* Library Group */}
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="flex w-full items-center justify-between text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors group-data-[collapsible=icon]:hidden">
                Your Library
                <ChevronRight className="h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {libraryNav.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                        tooltip={item.name}
                        className={cn(
                          "font-bold py-6 px-4 rounded-lg",
                          pathname === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
                        )}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        {/* My Space Group */}
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="flex w-full items-center justify-between text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors group-data-[collapsible=icon]:hidden">
                Creator Studio
                <ChevronRight className="h-3 w-3 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {mySpaceNav.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname === item.href}
                        tooltip={item.name}
                        className={cn(
                          "font-bold py-6 px-4 rounded-lg",
                          pathname === item.href ? "bg-accent/10 text-accent" : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
                        )}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-5 w-5" />
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <div className="mt-auto p-4 group-data-[collapsible=icon]:hidden">
          <div className="bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl p-6 border border-primary/20 shadow-xl">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="h-6 w-6 text-primary" />
              <Infinity className="h-5 w-5 text-accent" />
            </div>
            <p className="text-xs font-black text-primary mb-2 uppercase tracking-tighter">Unlimited Global Access</p>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Streaming 60,000+ tracks. Push your music and pull for offline play.
            </p>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
