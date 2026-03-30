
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

// Global Song List - Deep Library with Official Tracks
export const MOCK_SONGS: Song[] = [
  // English / Global Hits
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
    lyrics: "Waiting in a car\nWaiting for a ride in the dark\nThe night city grows\nLook at the horizon glow..."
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
    lyrics: "I've been tryna call\nI've been on my own for long enough..."
  },
  { 
    id: 'e3', 
    title: 'Save Your Tears', 
    artist: 'The Weeknd', 
    album: 'After Hours', 
    duration: '3:35', 
    coverUrl: 'https://picsum.photos/seed/tears/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    genre: 'Pop', 
    language: 'English',
    isFavorite: false
  },
  { 
    id: 'e4', 
    title: 'Anti-Hero', 
    artist: 'Taylor Swift', 
    album: 'Midnights', 
    duration: '3:20', 
    coverUrl: 'https://picsum.photos/seed/antihero/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    genre: 'Pop', 
    language: 'English',
    isFavorite: false
  },
  { 
    id: 'e5', 
    title: 'Starboy', 
    artist: 'The Weeknd', 
    album: 'Starboy', 
    duration: '3:50', 
    coverUrl: 'https://picsum.photos/seed/starboy/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    genre: 'R&B', 
    language: 'English',
    isFavorite: true
  },
  { 
    id: 'e6', 
    title: 'Die For You', 
    artist: 'The Weeknd', 
    album: 'Starboy', 
    duration: '4:20', 
    coverUrl: 'https://picsum.photos/seed/die/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    genre: 'R&B', 
    language: 'English',
    isFavorite: false
  },

  // Hindi / Bollywood Official Tracks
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
    lyrics: "Mujhko itna bataaye koi\nKaise tujhse dil na lagaaye koi\nRabba ne tujhko banaane mein..."
  },
  { 
    id: 'h2', 
    title: 'Tum Hi Ho', 
    artist: 'Arijit Singh', 
    album: 'Aashiqui 2', 
    duration: '4:22', 
    coverUrl: 'https://picsum.photos/seed/tumhiho/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    genre: 'Bollywood', 
    language: 'Hindi',
    isFavorite: false
  },
  { 
    id: 'h3', 
    title: 'Agar Tum Saath Ho', 
    artist: 'Arijit Singh', 
    album: 'Tamasha', 
    duration: '5:41', 
    coverUrl: 'https://picsum.photos/seed/agar/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    genre: 'Bollywood', 
    language: 'Hindi',
    isFavorite: true
  },
  { 
    id: 'h4', 
    title: 'Channa Mereya', 
    artist: 'Arijit Singh', 
    album: 'Ae Dil Hai Mushkil', 
    duration: '4:49', 
    coverUrl: 'https://picsum.photos/seed/channa/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    genre: 'Bollywood', 
    language: 'Hindi',
    isFavorite: false
  },
  { 
    id: 'h5', 
    title: 'Heeriye', 
    artist: 'Arijit Singh', 
    album: 'Single', 
    duration: '3:15', 
    coverUrl: 'https://picsum.photos/seed/heeriye/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    genre: 'Pop', 
    language: 'Hindi',
    isFavorite: true
  },

  // Kannada Official Tracks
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
    title: 'Belageddu', 
    artist: 'Vijay Prakash', 
    album: 'Kirik Party', 
    duration: '3:50', 
    coverUrl: 'https://picsum.photos/seed/kirik/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: true
  },
  { 
    id: 'k3', 
    title: 'Yava Mohana', 
    artist: 'Vijay Prakash', 
    album: 'Melodies', 
    duration: '4:10', 
    coverUrl: 'https://picsum.photos/seed/yava/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: false
  },
  { 
    id: 'k4', 
    title: 'Open Hair', 
    artist: 'Vijay Prakash', 
    album: 'Single', 
    duration: '3:20', 
    coverUrl: 'https://picsum.photos/seed/open/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    genre: 'Sandalwood', 
    language: 'Kannada',
    isFavorite: false
  },

  // Tamil Official Tracks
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
    title: 'Vaathi Coming', 
    artist: 'Anirudh Ravichander', 
    album: 'Master', 
    duration: '3:50', 
    coverUrl: 'https://picsum.photos/seed/master/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3',
    genre: 'Kollywood', 
    language: 'Tamil',
    isFavorite: true
  },
  { 
    id: 't3', 
    title: 'Naa Ready', 
    artist: 'Anirudh Ravichander', 
    album: 'Leo', 
    duration: '4:08', 
    coverUrl: 'https://picsum.photos/seed/leo/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3',
    genre: 'Kollywood', 
    language: 'Tamil',
    isFavorite: false
  },
  { 
    id: 't4', 
    title: 'Badass', 
    artist: 'Anirudh Ravichander', 
    album: 'Leo', 
    duration: '3:50', 
    coverUrl: 'https://picsum.photos/seed/badass/400/400', 
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3',
    genre: 'Kollywood', 
    language: 'Tamil',
    isFavorite: true
  }
];

// Generate a larger set of artists (400+)
const generateArtists = () => {
  const baseArtists: Artist[] = [
    { id: 'a1', name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/weeknd/400/400', followers: '110M', isFavorite: true, region: 'Global', language: 'English' },
    { id: 'a2', name: 'Taylor Swift', imageUrl: 'https://picsum.photos/seed/swift/400/400', followers: '105M', isFavorite: false, region: 'Global', language: 'English' },
    { id: 'h_a1', name: 'Arijit Singh', imageUrl: 'https://picsum.photos/seed/arijit/400/400', followers: '98M', isFavorite: true, language: 'Hindi', region: 'India' },
    { id: 'k_a1', name: 'Vijay Prakash', imageUrl: 'https://picsum.photos/seed/vp/400/400', followers: '5M', isFavorite: true, language: 'Kannada', region: 'Karnataka' },
    { id: 't_a1', name: 'Anirudh Ravichander', imageUrl: 'https://picsum.photos/seed/anirudh/400/400', followers: '18M', isFavorite: true, language: 'Tamil', region: 'Tamil Nadu' },
    { id: 'm_a1', name: 'M83', imageUrl: 'https://picsum.photos/seed/m83artist/400/400', followers: '12M', isFavorite: false, region: 'Global', language: 'English' },
  ];

  const extended: Artist[] = [...baseArtists];
  const regions = ['Global', 'India', 'Karnataka', 'Tamil Nadu', 'Latin America', 'South Korea', 'Nigeria', 'Japan', 'UK', 'USA'];
  const names = ['Star', 'Wave', 'Beat', 'Soul', 'Pulse', 'Vibe', 'Echo', 'Harmony', 'Luna', 'Neo', 'Max', 'Aria', 'Zen', 'Koda', 'Riva'];
  
  // Deterministic generation to prevent hydration mismatch
  for (let i = 1; i <= 400; i++) {
    const region = regions[i % regions.length];
    const followerBase = ((i * 13) % 45 + 5); 
    extended.push({
      id: `gen_${i}`,
      name: `${names[i % names.length]} Artist ${i}`,
      imageUrl: `https://picsum.photos/seed/artist_${i}/400/400`,
      followers: `${followerBase.toFixed(1)}M`,
      isFavorite: false,
      region: region,
      language: region === 'India' ? 'Hindi' : region === 'Karnataka' ? 'Kannada' : region === 'Tamil Nadu' ? 'Tamil' : 'English'
    });
  }
  return extended;
};

export const MOCK_ARTISTS: Artist[] = generateArtists();
