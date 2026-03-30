
"use client";

import { Play, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Pause, Heart, Type, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';
import { useMusic } from '@/context/MusicContext';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MOCK_ARTISTS } from '@/lib/mock-data';
import Link from 'next/link';

export function MusicPlayer() {
  const { 
    currentSong, 
    isPlaying, 
    isLoading,
    togglePlay, 
    volume, 
    setVolume, 
    progress, 
    setProgress,
    currentTime,
    duration 
  } = useMusic();

  if (!currentSong) return null;

  const artistData = MOCK_ARTISTS.find(a => a.name.toLowerCase() === currentSong.artist.toLowerCase());
  const artistId = artistData?.id;

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-background/95 backdrop-blur-md border-t border-border flex items-center px-4 z-[100] shadow-2xl">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-1/4 min-w-[200px]">
        <div className="relative h-14 w-14 rounded-md overflow-hidden shadow-lg border border-border">
          <Image 
            src={currentSong.coverUrl} 
            alt={currentSong.title} 
            fill 
            className="object-cover"
          />
        </div>
        <div className="flex flex-col truncate">
          <span className="text-sm font-bold text-foreground hover:underline cursor-pointer truncate">
            {currentSong.title}
          </span>
          {artistId ? (
            <Link 
              href={`/artist/${artistId}`}
              className="text-xs text-muted-foreground hover:text-primary hover:underline transition-colors truncate"
            >
              {currentSong.artist}
            </Link>
          ) : (
            <span className="text-xs text-muted-foreground truncate">
              {currentSong.artist}
            </span>
          )}
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
          <Heart className={`h-4 w-4 ${currentSong.isFavorite ? 'fill-primary text-primary' : ''}`} />
        </Button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center flex-1 max-w-2xl px-8">
        <div className="flex items-center gap-6 mb-2">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <SkipBack className="h-5 w-5 fill-current" />
          </Button>
          <Button 
            onClick={togglePlay}
            size="icon" 
            className="h-10 w-10 rounded-full bg-foreground text-background hover:scale-110 transition-transform shadow-md"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 fill-current ml-0.5" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <SkipForward className="h-5 w-5 fill-current" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Repeat className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2 w-full">
          <span className="text-[10px] text-muted-foreground w-8 text-right">{formatTime(currentTime)}</span>
          <Slider 
            value={[progress]} 
            onValueChange={(vals) => setProgress(vals[0])} 
            max={100} 
            step={0.1} 
            className="flex-1 cursor-pointer"
          />
          <span className="text-[10px] text-muted-foreground w-8">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume/Extra */}
      <div className="flex items-center justify-end gap-4 w-1/4 min-w-[200px]">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <Type className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[400px] sm:w-[540px] bg-background border-l border-border/50 p-0">
            <div className="h-full flex flex-col">
              <SheetHeader className="p-8 border-b border-border/30 bg-secondary/10">
                <div className="flex items-center gap-6">
                  <div className="relative h-20 w-20 rounded-lg overflow-hidden shadow-xl">
                    <Image src={currentSong.coverUrl} alt={currentSong.title} fill className="object-cover" />
                  </div>
                  <div>
                    <SheetTitle className="text-2xl font-headline font-bold">{currentSong.title}</SheetTitle>
                    <p className="text-muted-foreground font-medium">{currentSong.artist}</p>
                  </div>
                </div>
              </SheetHeader>
              <ScrollArea className="flex-1 p-8">
                <div className="max-w-md mx-auto">
                  <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-6">Original Lyrics</h3>
                  {currentSong.lyrics ? (
                    <div className="space-y-6">
                      {currentSong.lyrics.split('\n').map((line, i) => (
                        <p key={i} className="text-xl md:text-2xl font-headline font-bold text-foreground/80 hover:text-foreground transition-colors leading-relaxed">
                          {line || ' '}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
                      <Type className="h-12 w-12 mb-4 opacity-20" />
                      <p className="text-lg">Lyrics aren't available for this track yet.</p>
                      <p className="text-sm">Enjoy the music!</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
              <div className="p-8 bg-secondary/5 border-t border-border/30 text-center">
                <p className="text-xs text-muted-foreground font-medium">Provided by TAC Music Official</p>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-muted-foreground" />
          <Slider 
            value={[volume * 100]} 
            onValueChange={(vals) => setVolume(vals[0] / 100)} 
            max={100} 
            step={1} 
            className="w-24 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
