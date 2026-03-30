export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverUrl: string;
  audioUrl: string;
  genre: string;
  language: string;
  isFavorite: boolean;
  uploadedByUser?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  followers: string;
  isFavorite: boolean;
  language?: string;
}

export const MOCK_SONGS: Song[] = [
  // Global / English
  { 
    id: '1', 
    title: 'Midnight City', 
    artist: 'M83', 
    album: 'Hurry Up, We\'re Dreaming', 
    duration: '4:03', 
    coverUrl: 'https://picsum.photos/seed/m83/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Electronic', 
    language: 'English',
    isFavorite: true 
  },
  { 
    id: '2', 
    title: 'Blinding Lights', 
    artist: 'The Weeknd', 
    album: 'After Hours', 
    duration: '3:20', 
    coverUrl: 'https://picsum.photos/seed/weeknd/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Pop', 
    language: 'English',
    isFavorite: false 
  },
  { 
    id: '3', 
    title: 'Starboy', 
    artist: 'The Weeknd', 
    album: 'Starboy', 
    duration: '3:50', 
    coverUrl: 'https://picsum.photos/seed/starboy/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'R&B', 
    language: 'English',
    isFavorite: true 
  },
  { 
    id: '4', 
    title: 'Heat Waves', 
    artist: 'Glass Animals', 
    album: 'Dreamland', 
    duration: '3:58', 
    coverUrl: 'https://picsum.photos/seed/glass/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Indie', 
    language: 'English',
    isFavorite: false 
  },
  
  // Hindi
  { 
    id: 'h1', 
    title: 'Kesariya', 
    artist: 'Arijit Singh', 
    album: 'Brahmastra', 
    duration: '4:28', 
    coverUrl: 'https://picsum.photos/seed/kesariya/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Bollywood', 
    language: 'Hindi',
    isFavorite: true 
  },
  { 
    id: 'h2', 
    title: 'Tum Hi Ho', 
    artist: 'Arijit Singh', 
    album: 'Aashiqui 2', 
    duration: '4:22', 
    coverUrl: 'https://picsum.photos/seed/tumhiho/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    genre: 'Bollywood', 
    language: 'Hindi',
    isFavorite: false 
  },
  { 
    id: 'h3', 
    title: 'Channa Mereya', 
    artist: 'Arijit Singh', 
    album: 'Ae Dil Hai Mushkil', 
    duration: '4:49', 
    coverUrl: 'https://picsum.photos/seed/channa/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    genre: 'Bollywood', 
    language: 'Hindi',
    isFavorite: true 
  },
  { 
    id: 'h4', 
    title: 'Gully Boy Mashup', 
    artist: 'Various Artists', 
    album: 'Gully Boy', 
    duration: '3:15', 
    coverUrl: 'https://picsum.photos/seed/gully/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    genre: 'Hip Hop', 
    language: 'Hindi',
    isFavorite: false 
  },

  // Kannada
  { 
    id: 'k1', 
    title: 'Ra Ra Rakkamma', 
    artist: 'Nakash Aziz', 
    album: 'Vikrant Rona', 
    duration: '3:45', 
    coverUrl: 'https://picsum.photos/seed/rakka/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: true 
  },
  { 
    id: 'k2', 
    title: 'Singara Siriye', 
    artist: 'Vijay Prakash', 
    album: 'Kantara', 
    duration: '4:40', 
    coverUrl: 'https://picsum.photos/seed/kantara/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: false 
  },
  { 
    id: 'k3', 
    title: 'Belageddu', 
    artist: 'Vijay Prakash', 
    album: 'Kirik Party', 
    duration: '3:30', 
    coverUrl: 'https://picsum.photos/seed/belageddu/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: true 
  },
  { 
    id: 'k4', 
    title: 'Tagaru Banthu', 
    artist: 'Anthony Daasan', 
    album: 'Tagaru', 
    duration: '4:10', 
    coverUrl: 'https://picsum.photos/seed/tagaru/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: false 
  },

  // Tamil (Adding more languages as requested for "worldwide")
  { 
    id: 't1', 
    title: 'Arabic Kuthu', 
    artist: 'Anirudh Ravichander', 
    album: 'Beast', 
    duration: '4:40', 
    coverUrl: 'https://picsum.photos/seed/beast/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    genre: 'Kollywood', 
    language: 'Tamil',
    isFavorite: true 
  },
  { 
    id: 't2', 
    title: 'Rowdy Baby', 
    artist: 'Dhanush', 
    album: 'Maari 2', 
    duration: '4:44', 
    coverUrl: 'https://picsum.photos/seed/rowdy/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3',
    genre: 'Kollywood', 
    language: 'Tamil',
    isFavorite: false 
  },

  // Malayalam
  { 
    id: 'm1', 
    title: 'Malare', 
    artist: 'Vijay Yesudas', 
    album: 'Premam', 
    duration: '5:02', 
    coverUrl: 'https://picsum.photos/seed/premam/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Mollywood', 
    language: 'Malayalam',
    isFavorite: true 
  }
];

export const MOCK_ARTISTS: Artist[] = [
  { id: 'a1', name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/a1/400/400', followers: '82M', isFavorite: true },
  { id: 'a6', name: 'Arijit Singh', imageUrl: 'https://picsum.photos/seed/arijit/400/400', followers: '95M', isFavorite: true, language: 'Hindi' },
  { id: 'a3', name: 'Queen', imageUrl: 'https://picsum.photos/seed/a3/400/400', followers: '50M', isFavorite: true },
  { id: 'a7', name: 'Vijay Prakash', imageUrl: 'https://picsum.photos/seed/vijay/400/400', followers: '5M', isFavorite: false, language: 'Kannada' },
  { id: 'a8', name: 'Anirudh Ravichander', imageUrl: 'https://picsum.photos/seed/anirudh/400/400', followers: '15M', isFavorite: true, language: 'Tamil' },
];