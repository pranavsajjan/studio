
"use client";

import { use, useMemo } from 'react';
import { MOCK_ARTISTS, MOCK_SONGS } from '@/lib/mock-data';
import { SongCard } from '@/components/song-card';
import { Button } from '@/components/ui/button';
import { useMusic } from '@/context/MusicContext';
import { UserPlus, UserCheck, Play, Globe, Music, Mic2 } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export default function ArtistProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { followedArtistIds, toggleFollowArtist, playSong, uploadedSongs } = useMusic();

  const artist = MOCK_ARTISTS.find(a => a.id === id);
  
  const artistSongs = useMemo(() => {
    if (!artist) return [];
    
    // Combine official mock songs with any user-uploaded songs for this artist
    const allAvailableSongs = [...MOCK_SONGS, ...uploadedSongs];
    
    // Filter and sort A-Z
    return allAvailableSongs.filter(s => 
      s.artist.toLowerCase() === artist.name.toLowerCase() || 
      (artist.id.startsWith('gen_') && s.artist.includes(artist.name))
    ).sort((a, b) => a.title.localeCompare(b.title));
  }, [artist, uploadedSongs]);

  if (!artist) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <Mic2 className="h-20 w-20 text-muted-foreground/20 mb-6" />
        <h2 className="text-3xl font-headline font-bold">Artist not found</h2>
        <Button onClick={() => window.history.back()} className="mt-6 rounded-full">Go Back</Button>
      </div>
    );
  }

  const isFollowing = followedArtistIds.has(artist.id);

  return (
    <div className="space-y-10">
      {/* Hero Header */}
      <div className="relative h-[40vh] -mx-8 -mt-8 flex items-end p-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src={artist.imageUrl} 
            alt={artist.name} 
            fill 
            className="object-cover blur-3xl opacity-30 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-8 w-full max-w-7xl mx-auto">
          <div className="relative h-48 w-48 md:h-64 md:w-64 rounded-full overflow-hidden shadow-2xl border-4 border-background">
            <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Badge variant="secondary" className="bg-primary/20 text-primary border-none flex items-center gap-1">
                <Globe className="h-3 w-3" /> Verified Artist
              </Badge>
            </div>
            <h1 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter">{artist.name}</h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm font-medium">
              <span className="text-muted-foreground">{artist.followers} Monthly Listeners</span>
              <span className="text-primary font-bold">{artist.region} • {artist.language || 'Global'}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
              <Button 
                onClick={() => artistSongs.length > 0 && playSong(artistSongs[0])}
                className="bg-primary hover:bg-primary/90 text-white rounded-full h-14 px-8 text-lg font-bold gap-2 shadow-xl hover:scale-105 transition-transform"
              >
                <Play className="h-6 w-6 fill-current" /> Play Discography
              </Button>
              <Button 
                variant={isFollowing ? "outline" : "secondary"}
                onClick={() => toggleFollowArtist(artist.id)}
                className={`rounded-full h-14 px-8 text-lg font-bold gap-2 transition-all ${isFollowing ? 'border-primary text-primary' : ''}`}
              >
                {isFollowing ? <><UserCheck className="h-6 w-6" /> Following</> : <><UserPlus className="h-6 w-6" /> Follow</>}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Discography Section */}
      <section className="pt-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-headline font-bold">Discography (A-Z)</h2>
            <p className="text-muted-foreground">Every track released by {artist.name}, ordered alphabetically.</p>
          </div>
          <Badge variant="outline" className="text-primary border-primary">
            {artistSongs.length} Tracks
          </Badge>
        </div>

        {artistSongs.length > 0 ? (
          <div className="music-grid">
            {artistSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-secondary/10 rounded-3xl border border-dashed border-border/50">
            <Music className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <h3 className="text-xl font-bold">Catalog coming soon</h3>
            <p className="text-muted-foreground mt-2 max-w-sm text-center">
              We are currently indexing the full 60,000+ library for {artist.name}. Check back shortly for every official release.
            </p>
          </div>
        )}
      </section>

      {/* About Section */}
      <section className="bg-secondary/10 rounded-3xl p-8 border border-border/50">
        <h2 className="text-2xl font-headline font-bold mb-6">About the Artist</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              {artist.name} is a cornerstone of the {artist.region} music scene, known for their unique contribution to {artist.language || 'global'} culture. 
              With millions of monthly listeners on TAC Music, they continue to push the boundaries of their genre through original tracks and worldwide collaborations.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="p-4 bg-background rounded-2xl border border-border/50 text-center flex-1">
                <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mb-1">World Rank</p>
                <p className="text-2xl font-headline font-bold text-primary">#14</p>
              </div>
              <div className="p-4 bg-background rounded-2xl border border-border/50 text-center flex-1">
                <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mb-1">Regions</p>
                <p className="text-2xl font-headline font-bold text-accent">98+</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <Image src={artist.imageUrl} alt="Background" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Badge className="bg-white text-black font-bold px-4 py-2">Official Channel</Badge>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
