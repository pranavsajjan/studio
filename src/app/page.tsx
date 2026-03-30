import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Music2, Play, Heart, Search, Library } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <Music2 className="h-6 w-6 text-primary" />
          <span className="text-xl font-headline font-bold text-foreground">TAC Music</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/login">
            Login
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/signup">
            Sign Up
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex items-center justify-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Music for everyone. <span className="text-primary">Free forever.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Millions of songs and podcasts. No credit card needed. Just listen, upload, and enjoy.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/signup">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8">
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Play className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-bold">Listen Everywhere</h3>
                <p className="text-sm text-muted-foreground">Stream your favorite tracks on any device, anytime.</p>
              </div>
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="p-3 bg-accent/10 rounded-full">
                  <Search className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-headline font-bold">Search All Songs</h3>
                <p className="text-sm text-muted-foreground">Find any artist or celebrity track from around the world.</p>
              </div>
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Library className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-bold">Build Your Library</h3>
                <p className="text-sm text-muted-foreground">Save favorites and upload your own music collection.</p>
              </div>
              <div className="flex flex-col items-center space-y-2 text-center">
                <div className="p-3 bg-accent/10 rounded-full">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-headline font-bold">AI Metadata Helper</h3>
                <p className="text-sm text-muted-foreground">Automatically tag and categorize your uploaded music.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-border">
        <p className="text-xs text-muted-foreground">© 2024 TAC Music Inc. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
