
"use client";

import { Play, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Pause, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';
import { useMusic } from '@/context/MusicContext';

export function MusicPlayer() {
  const { 
    currentSong, 
    isPlaying, 
    togglePlay, 
    volume, 
    setVolume, 
    progress, 
    setProgress,
    currentTime,
    duration 
  } = useMusic();

  if (!currentSong) return null;

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-background/95 backdrop-blur-md border-t border-border flex items-center px-4 z-[100]">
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
          <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer truncate">
            {currentSong.artist}
          </span>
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
            className="h-10 w-10 rounded-full bg-foreground text-background hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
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
      <div className="flex items-center justify-end gap-3 w-1/4 min-w-[150px]">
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
  );
}
