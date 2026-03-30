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
  region?: string;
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
  },
  { 
    id: 'e2', 
    title: 'Blinding Lights', 
    artist: 'The Weeknd', 
    album: 'After Hours', 
    duration: '3:20', 
    coverUrl: 'https://picsum.photos/seed/lights/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    genre: 'Pop', 
    language: 'English',
    isFavorite: false,
    lyrics: "I've been tryna call\nI've been on my own for long enough\nMaybe you can show me how to love, maybe"
  }
];

export const MOCK_ARTISTS: Artist[] = [
  // Global / English
  { id: 'a1', name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/weeknd/400/400', followers: '110M', isFavorite: true, region: 'Global' },
  { id: 'a2', name: 'Taylor Swift', imageUrl: 'https://picsum.photos/seed/swift/400/400', followers: '105M', isFavorite: false, region: 'Global' },
  { id: 'a3', name: 'Drake', imageUrl: 'https://picsum.photos/seed/drake/400/400', followers: '85M', isFavorite: false, region: 'Global' },
  { id: 'a4', name: 'Ed Sheeran', imageUrl: 'https://picsum.photos/seed/sheeran/400/400', followers: '90M', isFavorite: false, region: 'Global' },
  { id: 'a5', name: 'Justin Bieber', imageUrl: 'https://picsum.photos/seed/bieber/400/400', followers: '75M', isFavorite: false, region: 'Global' },
  
  // Hindi
  { id: 'h_a1', name: 'Arijit Singh', imageUrl: 'https://picsum.photos/seed/arijit/400/400', followers: '98M', isFavorite: true, language: 'Hindi', region: 'India' },
  { id: 'h_a2', name: 'Neha Kakkar', imageUrl: 'https://picsum.photos/seed/neha/400/400', followers: '72M', isFavorite: false, language: 'Hindi', region: 'India' },
  { id: 'h_a3', name: 'Badshah', imageUrl: 'https://picsum.photos/seed/badshah/400/400', followers: '25M', isFavorite: false, language: 'Hindi', region: 'India' },
  { id: 'h_a4', name: 'Shreya Ghoshal', imageUrl: 'https://picsum.photos/seed/shreya/400/400', followers: '40M', isFavorite: false, language: 'Hindi', region: 'India' },
  
  // Kannada
  { id: 'k_a1', name: 'Vijay Prakash', imageUrl: 'https://picsum.photos/seed/vp/400/400', followers: '5M', isFavorite: true, language: 'Kannada', region: 'Karnataka' },
  { id: 'k_a2', name: 'Sanjith Hegde', imageUrl: 'https://picsum.photos/seed/sanjith/400/400', followers: '3M', isFavorite: false, language: 'Kannada', region: 'Karnataka' },
  { id: 'k_a3', name: 'Arjun Janya', imageUrl: 'https://picsum.photos/seed/janya/400/400', followers: '4M', isFavorite: false, language: 'Kannada', region: 'Karnataka' },
  
  // Tamil
  { id: 't_a1', name: 'Anirudh Ravichander', imageUrl: 'https://picsum.photos/seed/anirudh/400/400', followers: '18M', isFavorite: true, language: 'Tamil', region: 'Tamil Nadu' },
  { id: 't_a2', name: 'A.R. Rahman', imageUrl: 'https://picsum.photos/seed/arr/400/400', followers: '35M', isFavorite: false, language: 'Tamil', region: 'Tamil Nadu' },
  { id: 't_a3', name: 'Sid Sriram', imageUrl: 'https://picsum.photos/seed/sid/400/400', followers: '10M', isFavorite: false, language: 'Tamil', region: 'Tamil Nadu' },
  
  // Other World regions
  { id: 'w_a1', name: 'Bad Bunny', imageUrl: 'https://picsum.photos/seed/bunny/400/400', followers: '70M', isFavorite: false, region: 'Latin America' },
  { id: 'w_a2', name: 'BTS', imageUrl: 'https://picsum.photos/seed/bts/400/400', followers: '65M', isFavorite: false, region: 'South Korea' },
  { id: 'w_a3', name: 'Shakira', imageUrl: 'https://picsum.photos/seed/shakira/400/400', followers: '80M', isFavorite: false, region: 'Latin America' }
];
