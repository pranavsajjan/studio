
"use client";

import { useSearchParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SongCard } from '@/components/song-card';
import { MOCK_SONGS, MOCK_ARTISTS } from '@/lib/mock-data';
import { Heart, Music, Mic2 } from 'lucide-react';
import Image from 'next/image';

export default function LibraryPage() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'songs';
  
  const favoriteSongs = MOCK_SONGS.filter(s => s.isFavorite);
  const favoriteArtists = MOCK_ARTISTS.filter(a => a.isFavorite);

  return (
    <div className="space-y-10">
      <div className="flex items-end gap-6 mb-8">
        <div className="h-48 w-48 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-2xl">
          <Heart className="h-24 w-24 text-white fill-current" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Playlist</span>
          <h1 className="text-6xl font-headline font-bold">Liked Songs</h1>
          <span className="text-sm font-medium text-foreground">User Name • {favoriteSongs.length} songs</span>
        </div>
      </div>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 mb-6">
          <TabsTrigger 
            value="songs" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
          >
            Songs
          </TabsTrigger>
          <TabsTrigger 
            value="artists" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
          >
            Artists
          </TabsTrigger>
          <TabsTrigger 
            value="uploads" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
          >
            My Uploads
          </TabsTrigger>
        </TabsList>

        <TabsContent value="songs">
          {favoriteSongs.length > 0 ? (
            <div className="music-grid">
              {favoriteSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-secondary/10 rounded-2xl">
              <Music className="h-16 w-16 text-muted mb-4" />
              <h3 className="text-xl font-bold">No liked songs yet</h3>
              <p className="text-muted-foreground mt-2">Songs you like will appear here.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="artists">
          {favoriteArtists.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {favoriteArtists.map((artist) => (
                <div key={artist.id} className="flex flex-col items-center p-4 bg-secondary/20 rounded-xl hover:bg-secondary/40 transition-all group cursor-pointer">
                  <div className="relative h-40 w-40 rounded-full overflow-hidden shadow-xl mb-4">
                    <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <span className="font-headline font-bold text-foreground text-center">{artist.name}</span>
                  <span className="text-xs text-muted-foreground">Artist</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-secondary/10 rounded-2xl">
              <Mic2 className="h-16 w-16 text-muted mb-4" />
              <h3 className="text-xl font-bold">No followed artists yet</h3>
              <p className="text-muted-foreground mt-2">Follow artists to see them here.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="uploads">
          <div className="flex flex-col items-center justify-center py-20 bg-secondary/10 rounded-2xl border-2 border-dashed border-border">
            <Music className="h-16 w-16 text-muted mb-4" />
            <h3 className="text-xl font-bold">Start building your personal library</h3>
            <p className="text-muted-foreground mt-2">Upload your own tracks and manage them in Settings.</p>
            <div className="mt-6 flex gap-4">
              <button onClick={() => window.location.href='/settings'} className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full font-bold">
                Go to Uploads
              </button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
