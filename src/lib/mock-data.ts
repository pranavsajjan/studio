
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverUrl: string;
  audioUrl: string;
  genre: string;
  isFavorite: boolean;
  uploadedByUser?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  followers: string;
  isFavorite: boolean;
}

export const MOCK_SONGS: Song[] = [
  { 
    id: '1', 
    title: 'Midnight City', 
    artist: 'M83', 
    album: 'Hurry Up, We\'re Dreaming', 
    duration: '4:03', 
    coverUrl: 'https://picsum.photos/seed/m83/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Electronic', 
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
    isFavorite: false 
  },
  { 
    id: '5', 
    title: 'Levitating', 
    artist: 'Dua Lipa', 
    album: 'Future Nostalgia', 
    duration: '3:23', 
    coverUrl: 'https://picsum.photos/seed/dua/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'Pop', 
    isFavorite: false 
  },
  { 
    id: '6', 
    title: 'Bohemian Rhapsody', 
    artist: 'Queen', 
    album: 'A Night at the Opera', 
    duration: '5:54', 
    coverUrl: 'https://picsum.photos/seed/queen/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'Rock', 
    isFavorite: true 
  },
  { 
    id: '7', 
    title: 'Seven Nation Army', 
    artist: 'The White Stripes', 
    album: 'Elephant', 
    duration: '3:51', 
    coverUrl: 'https://picsum.photos/seed/stripes/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    genre: 'Rock', 
    isFavorite: false 
  },
  { 
    id: '8', 
    title: 'Rolling in the Deep', 
    artist: 'Adele', 
    album: '21', 
    duration: '3:48', 
    coverUrl: 'https://picsum.photos/seed/adele/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    genre: 'Soul', 
    isFavorite: false 
  },
];

export const MOCK_ARTISTS: Artist[] = [
  { id: 'a1', name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/a1/400/400', followers: '82M', isFavorite: true },
  { id: 'a2', name: 'Dua Lipa', imageUrl: 'https://picsum.photos/seed/a2/400/400', followers: '45M', isFavorite: false },
  { id: 'a3', name: 'Queen', imageUrl: 'https://picsum.photos/seed/a3/400/400', followers: '50M', isFavorite: true },
  { id: 'a4', name: 'Adele', imageUrl: 'https://picsum.photos/seed/a4/400/400', followers: '38M', isFavorite: false },
  { id: 'a5', name: 'Glass Animals', imageUrl: 'https://picsum.photos/seed/a5/400/400', followers: '12M', isFavorite: false },
];
