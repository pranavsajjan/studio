
"use client";

import { SongCard } from '@/components/song-card';
import { MOCK_SONGS, MOCK_ARTISTS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useMusic } from '@/context/MusicContext';
import { Play, Pause } from 'lucide-react';

export default function HomePage() {
  const greeting = "Good evening";
  const { currentSong, isPlaying, playSong, pauseSong } = useMusic();

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-headline font-bold mb-6 text-foreground">{greeting}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_SONGS.slice(0, 6).map((song) => {
            const isActive = currentSong?.id === song.id && isPlaying;
            return (
              <div 
                key={song.id} 
                className="flex items-center gap-4 bg-secondary/30 rounded-md overflow-hidden hover:bg-secondary/50 transition-colors group cursor-pointer"
                onClick={() => playSong(song)}
              >
                <div className="relative h-20 w-20 flex-shrink-0">
                  <Image src={song.coverUrl} alt={song.title} fill className="object-cover" />
                </div>
                <span className={`font-bold text-sm truncate flex-1 ${currentSong?.id === song.id ? 'text-primary' : ''}`}>{song.title}</span>
                <div className={`pr-4 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                  <Button 
                    size="icon" 
                    className="h-10 w-10 rounded-full bg-primary shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      isActive ? pauseSong() : playSong(song);
                    }}
                  >
                    {isActive ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">Popular Artists</h2>
          <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {MOCK_ARTISTS.map((artist) => (
            <div key={artist.id} className="flex flex-col items-center p-4 bg-secondary/20 rounded-xl hover:bg-secondary/40 transition-all group cursor-pointer">
              <div className="relative h-40 w-40 rounded-full overflow-hidden shadow-xl mb-4">
                <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="font-headline font-bold text-foreground text-center">{artist.name}</span>
              <span className="text-xs text-muted-foreground">Artist</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">Jump back in</h2>
          <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
        </div>
        <div className="music-grid">
          {MOCK_SONGS.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">For you</h2>
          <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
        </div>
        <div className="music-grid">
          {MOCK_SONGS.slice().reverse().map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>
    </div>
  );
}
