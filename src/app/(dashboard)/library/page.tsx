
"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SongCard } from '@/components/song-card';
import { MOCK_SONGS, MOCK_ARTISTS } from '@/lib/mock-data';
import { Heart, Music, Mic2, UserCheck } from 'lucide-react';
import Image from 'next/image';
import { useMusic } from '@/context/MusicContext';
import { Button } from '@/components/ui/button';

function LibraryContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'songs';
  const { followedArtistIds, toggleFollowArtist } = useMusic();
  
  const favoriteSongs = MOCK_SONGS.filter(s => s.isFavorite);
  const favoriteArtists = MOCK_ARTISTS.filter(a => followedArtistIds.has(a.id));

  return (
    <div className="space-y-10">
      <div className="flex items-end gap-6 mb-8">
        <div className="h-48 w-48 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-2xl">
          <Heart className="h-24 w-24 text-white fill-current" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Library</span>
          <h1 className="text-6xl font-headline font-bold tracking-tighter">Your Collection</h1>
          <span className="text-sm font-medium text-foreground">Unlimited Access • {favoriteSongs.length} Liked Songs • {favoriteArtists.length} Artists Followed</span>
        </div>
      </div>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 mb-6">
          <TabsTrigger 
            value="songs" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 font-bold"
          >
            Liked Songs
          </TabsTrigger>
          <TabsTrigger 
            value="artists" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 font-bold"
          >
            Followed Artists
          </TabsTrigger>
          <TabsTrigger 
            value="uploads" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 font-bold"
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
            <div className="flex flex-col items-center justify-center py-20 bg-secondary/10 rounded-2xl border border-dashed border-border/50">
              <Music className="h-16 w-16 text-muted mb-4 opacity-20" />
              <h3 className="text-xl font-bold font-headline">No liked songs yet</h3>
              <p className="text-muted-foreground mt-2">Browse our 60,000+ track library and start liking!</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="artists">
          {favoriteArtists.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {favoriteArtists.map((artist) => (
                <div key={artist.id} className="flex flex-col items-center p-6 bg-secondary/10 rounded-2xl hover:bg-secondary/20 transition-all group cursor-pointer border border-transparent hover:border-border/50 relative">
                  <div className="relative h-40 w-40 rounded-full overflow-hidden shadow-xl mb-4 border-2 border-background">
                    <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <span className="font-headline font-bold text-foreground text-center truncate w-full">{artist.name}</span>
                  <span className="text-xs text-muted-foreground mt-1">{artist.region} Artist</span>
                  
                  <Button 
                    size="sm" 
                    variant="secondary"
                    className="mt-4 w-full rounded-full h-8 text-xs font-bold gap-1 bg-primary/10 text-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFollowArtist(artist.id);
                    }}
                  >
                    <UserCheck className="h-3.5 w-3.5" /> Following
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-secondary/10 rounded-2xl border border-dashed border-border/50">
              <Mic2 className="h-16 w-16 text-muted mb-4 opacity-20" />
              <h3 className="text-xl font-bold font-headline">No followed artists yet</h3>
              <p className="text-muted-foreground mt-2">Follow your favorite worldwide artists to see them here.</p>
              <Button onClick={() => window.location.href='/home'} className="mt-6 bg-primary rounded-full px-8">Browse Artists</Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="uploads">
          <div className="flex flex-col items-center justify-center py-20 bg-secondary/5 rounded-2xl border-2 border-dashed border-border">
            <Music className="h-16 w-16 text-primary mb-4 opacity-40" />
            <h3 className="text-2xl font-bold font-headline">Unlimited Studio Space</h3>
            <p className="text-muted-foreground mt-2 max-w-sm text-center">Your published tracks and official releases are managed in your account settings.</p>
            <div className="mt-8 flex gap-4">
              <Button onClick={() => window.location.href='/settings'} className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full font-bold shadow-xl">
                Manage Official Uploads
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function LibraryPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><Music className="h-12 w-12 animate-pulse text-primary" /></div>}>
      <LibraryContent />
    </Suspense>
  );
}
