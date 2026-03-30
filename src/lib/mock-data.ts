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
  lyrics?: string;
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
    isFavorite: true,
    lyrics: "Waiting in a car\nWaiting for a ride in the dark\nThe night city grows\nLook at the horizon glow\n\nWaiting in a car\nWaiting for a ride in the dark\nThe night city grows\nLook at the horizon glow"
  },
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
    isFavorite: true,
    lyrics: "Mujhko itna bataaye koi\nKaise tujhse dil na lagaaye koi\nRabba ne tujhko banaane mein\nKardi hai husn ki khaali tijoriyaan"
  },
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
    isFavorite: true,
    lyrics: "Ra Ra Rakkamma\nRa Ra Rakkamma\nEkka Sakka Ekka Sakka\nRa Ra Rakkamma"
  },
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
    isFavorite: true,
    lyrics: "Halamithi Habibo\nHalamithi Habibo\nMalama Pitha Pithadhe\nMalama Pitha Pithadhe"
  }
];

export const MOCK_ARTISTS: Artist[] = [
  { id: 'a1', name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/a1/400/400', followers: '82M', isFavorite: true },
  { id: 'a6', name: 'Arijit Singh', imageUrl: 'https://picsum.photos/seed/arijit/400/400', followers: '95M', isFavorite: true, language: 'Hindi' },
  { id: 'a8', name: 'Anirudh Ravichander', imageUrl: 'https://picsum.photos/seed/anirudh/400/400', followers: '15M', isFavorite: true, language: 'Tamil' },
];