
"use client";

import { SongCard } from '@/components/song-card';
import { MOCK_SONGS, MOCK_ARTISTS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useMusic } from '@/context/MusicContext';
import { Play, Pause, ChevronRight, UserPlus, UserCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function HomePage() {
  const greeting = "Good evening";
  const { currentSong, isPlaying, playSong, pauseSong, followedArtistIds, toggleFollowArtist } = useMusic();

  const hindiSongs = MOCK_SONGS.filter(s => s.language === 'Hindi');
  const kannadaSongs = MOCK_SONGS.filter(s => s.language === 'Kannada');
  const tamilSongs = MOCK_SONGS.filter(s => s.language === 'Tamil');
  const englishSongs = MOCK_SONGS.filter(s => s.language === 'English');

  // Show a diverse subset of the 400+ artists
  const topArtists = MOCK_ARTISTS.slice(0, 18);

  return (
    <div className="space-y-12 pb-10">
      <section>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-headline font-bold text-foreground">{greeting}</h1>
          <Badge variant="outline" className="border-primary text-primary font-bold px-4 py-1">Official & Unlimited</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_SONGS.slice(0, 6).map((song) => {
            const isActive = currentSong?.id === song.id && isPlaying;
            return (
              <div 
                key={song.id} 
                className="flex items-center gap-4 bg-secondary/20 rounded-lg overflow-hidden hover:bg-secondary/40 transition-all group cursor-pointer border border-border/30 shadow-sm"
                onClick={() => playSong(song)}
              >
                <div className="relative h-20 w-20 flex-shrink-0 shadow-md">
                  <Image src={song.coverUrl} alt={song.title} fill className="object-cover" />
                </div>
                <div className="flex flex-col truncate flex-1 px-2">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-bold text-sm truncate ${currentSong?.id === song.id ? 'text-primary' : ''}`}>{song.title}</span>
                    <Badge variant="secondary" className="text-[8px] h-3 px-1 uppercase tracking-tighter bg-primary/20 text-primary">Official</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{song.artist}</span>
                </div>
                <div className={`pr-4 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                  <Button 
                    size="icon" 
                    className="h-10 w-10 rounded-full bg-primary shadow-lg border-none"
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

      {/* Global Artists - Scaled with Follow Option */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-1">
            <h2 className="text-2xl font-headline font-bold text-foreground">Worldwide Artists</h2>
            <p className="text-sm text-muted-foreground">Unlimited access to {MOCK_ARTISTS.length}+ voices from around the globe.</p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80 gap-1 font-bold">
            See All <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {topArtists.map((artist) => {
            const isFollowing = followedArtistIds.has(artist.id);
            return (
              <div key={artist.id} className="flex flex-col items-center p-4 bg-secondary/10 rounded-2xl hover:bg-secondary/20 transition-all group cursor-pointer border border-transparent hover:border-border/50 relative">
                <Link href={`/artist/${artist.id}`} className="absolute inset-0 z-0" />
                <div className="relative h-32 w-32 md:h-40 md:w-40 rounded-full overflow-hidden shadow-2xl mb-4 border-4 border-background group-hover:border-primary/20 transition-all z-10">
                  <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <span className="font-headline font-bold text-foreground text-center truncate w-full z-10">{artist.name}</span>
                <span className="text-[10px] text-primary uppercase font-bold tracking-widest mt-1 z-10">
                  {artist.region || 'Global'}
                </span>
                <span className="text-xs text-muted-foreground mt-0.5 z-10">{artist.followers} followers</span>
                
                <Button 
                  size="sm" 
                  variant={isFollowing ? "secondary" : "default"}
                  className={`mt-4 w-full rounded-full h-8 text-xs font-bold gap-1 transition-all z-10 ${isFollowing ? 'bg-secondary text-primary border border-primary/20' : 'bg-primary hover:bg-primary/90'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFollowArtist(artist.id);
                  }}
                >
                  {isFollowing ? (
                    <><UserCheck className="h-3.5 w-3.5" /> Following</>
                  ) : (
                    <><UserPlus className="h-3.5 w-3.5" /> Follow</>
                  )}
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      {hindiSongs.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">Official Hindi Tracks</h2>
            <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
          </div>
          <div className="music-grid">
            {hindiSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}

      {kannadaSongs.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">Kannada Originals</h2>
            <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
          </div>
          <div className="music-grid">
            {kannadaSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}

      {tamilSongs.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">Tamil Kollywood</h2>
            <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
          </div>
          <div className="music-grid">
            {tamilSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-headline font-bold text-foreground hover:underline cursor-pointer">English Hits</h2>
          <Button variant="link" className="text-muted-foreground hover:text-foreground">Show all</Button>
        </div>
        <div className="music-grid">
          {englishSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>
    </div>
  );
}
