"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function TopNav() {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-40 flex h-16 items-center justify-between bg-background/60 px-8 backdrop-blur-xl border-b border-border/10">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="h-10 w-10 hover:bg-secondary/80 rounded-full" />
        <div className="flex items-center gap-2 ml-2">
          <Button 
            variant="secondary" 
            size="icon" 
            className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/60 border border-white/5" 
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button 
            variant="secondary" 
            size="icon" 
            className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/60 border border-white/5 opacity-50 cursor-not-allowed" 
            disabled
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Universal Sync Active</span>
        </div>
      </div>
    </div>
  );
}
