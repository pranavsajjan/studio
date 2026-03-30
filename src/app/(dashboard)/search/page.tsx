"use client";

import { useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SongCard } from '@/components/song-card';
import { MOCK_SONGS } from '@/lib/mock-data';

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
    { title: 'Hindi Hits', color: 'bg-orange-600', query: 'Hindi' },
    { title: 'Kannada Hits', color: 'bg-yellow-600', query: 'Kannada' },
    { title: 'Tamil Hits', color: 'bg-teal-600', query: 'Tamil' },
    { title: 'Malayalam', color: 'bg-emerald-600', query: 'Malayalam' },
    { title: 'Pop', color: 'bg-pink-600', query: 'Pop' },
    { title: 'Rock', color: 'bg-red-600', query: 'Rock' },
    { title: 'Electronic', color: 'bg-purple-600', query: 'Electronic' },
    { title: 'R&B', color: 'bg-blue-600', query: 'R&B' },
    { title: 'Hip-Hop', color: 'bg-indigo-600', query: 'Hip-Hop' },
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
    <div className="space-y-8">
      <div className="relative max-w-lg">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input 
          value={query}
          onChange={handleSearch}
          placeholder="Search 60,000+ songs, artists, or languages..." 
          className="pl-12 h-12 bg-white/10 border-none rounded-full text-lg focus-visible:ring-primary"
        />
        {query && (
          <button 
            onClick={() => { setQuery(''); setFilteredSongs(MOCK_SONGS); }}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            <X className="h-5 w-5 text-muted-foreground hover:text-foreground" />
          </button>
        )}
      </div>

      {!query ? (
        <section>
          <h2 className="text-2xl font-headline font-bold mb-6">Browse Worldwide</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div 
                key={cat.title} 
                onClick={() => selectCategory(cat.query)}
                className={`${cat.color} aspect-square p-4 rounded-lg relative overflow-hidden cursor-pointer hover:brightness-110 transition-all shadow-lg hover:shadow-xl`}
              >
                <span className="text-2xl font-bold font-headline">{cat.title}</span>
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/20 rotate-[25deg] rounded-md shadow-xl" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-headline font-bold">Results for "{query}"</h2>
            <span className="text-sm text-muted-foreground">{filteredSongs.length} matches found</span>
          </div>
          {filteredSongs.length > 0 ? (
            <div className="music-grid">
              {filteredSongs.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <SearchIcon className="h-16 w-16 text-muted mb-4" />
              <h3 className="text-xl font-bold">No results found for "{query}"</h3>
              <p className="text-muted-foreground mt-2">Try searching for a different language or artist.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}