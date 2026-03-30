
"use client";

import { Play, Pause, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Song } from '@/lib/mock-data';
import Image from 'next/image';
import { useMusic } from '@/context/MusicContext';

interface SongCardProps {
  song: Song;
}

export function SongCard({ song }: SongCardProps) {
  const { currentSong, isPlaying, playSong, pauseSong } = useMusic();
  
  const isCurrent = currentSong?.id === song.id;
  const isActive = isCurrent && isPlaying;

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isActive) {
      pauseSong();
    } else {
      playSong(song);
    }
  };

  return (
    <div 
      className="group relative bg-secondary/20 p-4 rounded-xl hover:bg-secondary/40 transition-all duration-300 cursor-pointer shadow-sm"
      onClick={() => playSong(song)}
    >
      <div className="relative aspect-square mb-4 rounded-lg overflow-hidden shadow-md">
        <Image 
          src={song.coverUrl} 
          alt={song.title} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className={`absolute inset-0 bg-black/40 transition-opacity flex items-center justify-center ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <Button 
            onClick={handlePlayClick}
            size="icon" 
            className="h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-xl hover:scale-110 transition-transform"
          >
            {isActive ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current ml-1" />}
          </Button>
        </div>
      </div>
      <div className="flex flex-col">
        <span className={`font-headline font-bold truncate ${isCurrent ? 'text-primary' : 'text-foreground'}`}>{song.title}</span>
        <span className="text-sm text-muted-foreground truncate">{song.artist}</span>
      </div>
      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/60 text-white hover:text-primary">
          <Heart className={`h-4 w-4 ${song.isFavorite ? 'fill-primary text-primary' : ''}`} />
        </Button>
      </div>
    </div>
  );
}
