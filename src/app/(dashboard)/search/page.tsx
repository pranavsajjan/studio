
"use client";

import { useState } from 'react';
import { Search as SearchIcon, X, Globe, Music, Mic2, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SongCard } from '@/components/song-card';
import { MOCK_SONGS, MOCK_ARTISTS } from '@/lib/mock-data';
import Image from 'next/image';
import Link from 'next/link';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [filteredSongs, setFilteredSongs] = useState(MOCK_SONGS);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (!val) {
      setFilteredSongs(MOCK_SONGS);
      return;
    }
    const filtered = MOCK_SONGS.filter(s => 
      s.title.toLowerCase().includes(val.toLowerCase()) || 
      s.artist.toLowerCase().includes(val.toLowerCase()) ||
      s.language.toLowerCase().includes(val.toLowerCase()) ||
      s.genre.toLowerCase().includes(val.toLowerCase()) ||
      s.album.toLowerCase().includes(val.toLowerCase())
    );
    setFilteredSongs(filtered);
  };

  const categories = [
    { title: 'Global Top 50', color: 'bg-blue-600', query: 'English' },
    { title: 'Hindi Bollywood', color: 'bg-orange-600', query: 'Hindi' },
    { title: 'Kannada Hits', color: 'bg-yellow-600', query: 'Kannada' },
    { title: 'Tamil Kollywood', color: 'bg-teal-600', query: 'Tamil' },
    { title: 'Latin Fever', color: 'bg-red-600', query: 'Pop' },
    { title: 'K-Pop Universe', color: 'bg-pink-600', query: 'Electronic' },
    { title: 'Rock Classics', color: 'bg-zinc-800', query: 'Rock' },
    { title: 'R&B & Soul', color: 'bg-purple-600', query: 'R&B' },
    { title: 'Indie Gems', color: 'bg-emerald-600', query: 'Indie' },
  ];

  const selectCategory = (catQuery: string) => {
    setQuery(catQuery);
    const filtered = MOCK_SONGS.filter(s => 
      s.language.toLowerCase().includes(catQuery.toLowerCase()) ||
      s.genre.toLowerCase().includes(catQuery.toLowerCase())
    );
    setFilteredSongs(filtered);
  };

  return (
    <div className="space-y-10">
      <div className="relative max-w-2xl mx-auto">
        <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
        <Input 
          value={query}
          onChange={handleSearch}
          placeholder="Search millions of songs, global artists, or languages..." 
          className="pl-16 h-16 bg-card border-border/50 rounded-full text-xl shadow-2xl focus-visible:ring-primary focus-visible:ring-offset-0"
        />
        {query && (
          <button 
            onClick={() => { setQuery(''); setFilteredSongs(MOCK_SONGS); }}
            className="absolute right-6 top-1/2 -translate-y-1/2"
          >
            <X className="h-6 w-6 text-muted-foreground hover:text-foreground" />
          </button>
        )}
      </div>

      {!query ? (
        <>
          <section>
            <h2 className="text-2xl font-headline font-bold mb-6 flex items-center gap-2">
              <Globe className="h-6 w-6 text-primary" /> Browse the World
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {categories.map((cat) => (
                <div 
                  key={cat.title} 
                  onClick={() => selectCategory(cat.query)}
                  className={`${cat.color} aspect-square p-6 rounded-2xl relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-all shadow-xl hover:shadow-2xl active:scale-95`}
                >
                  <span className="text-2xl font-bold font-headline leading-tight block pr-8">{cat.title}</span>
                  <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rotate-[20deg] rounded-xl backdrop-blur-sm" />
                  <Star className="absolute bottom-4 left-4 h-6 w-6 text-white/30" />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-headline font-bold mb-6 flex items-center gap-2">
              <Mic2 className="h-6 w-6 text-accent" /> Featured Global Artists
            </h2>
            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
              {MOCK_ARTISTS.slice(0, 20).map((artist) => (
                <Link 
                  key={artist.id} 
                  href={`/artist/${artist.id}`}
                  className="flex-shrink-0 w-32 md:w-40 text-center space-y-2 group cursor-pointer"
                >
                  <div className="relative aspect-square rounded-full overflow-hidden border-4 border-transparent group-hover:border-primary/40 transition-all shadow-lg">
                    <Image src={artist.imageUrl} alt={artist.name} fill className="object-cover" />
                  </div>
                  <p className="font-bold text-sm truncate">{artist.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{artist.region}</p>
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section>
          <div className="flex items-center justify-between mb-8 border-b border-border/30 pb-4">
            <h2 className="text-3xl font-headline font-bold">Results for "{query}"</h2>
            <span className="text-sm font-medium text-muted-foreground px-4 py-1 bg-secondary/50 rounded-full">{filteredSongs.length} matches found</span>
          </div>
          {filteredSongs.length > 0 ? (
            <div className="music-grid">
              {filteredSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center bg-secondary/5 rounded-3xl border border-dashed border-border/50">
              <SearchIcon className="h-20 w-20 text-muted-foreground/30 mb-6" />
              <h3 className="text-2xl font-bold">No results found for "{query}"</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">Try searching for a global artist like 'The Weeknd' or a language like 'Kannada'.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
