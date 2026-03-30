"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { Song, Artist, MOCK_SONGS, MOCK_ARTISTS } from '@/lib/mock-data';

interface MusicContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  playSong: (song: Song) => void;
  pauseSong: () => void;
  resumeSong: () => void;
  togglePlay: () => void;
  volume: number;
  setVolume: (volume: number) => void;
  progress: number;
  setProgress: (progress: number) => void;
  duration: number;
  currentTime: number;
  seek: (time: number) => void;
  uploadedSongs: Song[];
  addUploadedSong: (song: Song) => void;
  followedArtistIds: Set<string>;
  toggleFollowArtist: (artistId: string) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [uploadedSongs, setUploadedSongs] = useState<Song[]>([]);
  const [followedArtistIds, setFollowedArtistIds] = useState<Set<string>>(new Set(['a1', 'h_a1', 'k_a1', 't_a1']));
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    const audio = audioRef.current;

    const updateProgress = () => {
      if (audio.duration) {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const playSong = (song: Song) => {
    if (audioRef.current) {
      if (currentSong?.id === song.id && !isPlaying) {
        audioRef.current.play();
      } else if (currentSong?.id !== song.id) {
        audioRef.current.src = song.audioUrl;
        audioRef.current.play();
        setCurrentSong(song);
      }
      setIsPlaying(true);
    }
  };

  const pauseSong = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const resumeSong = () => {
    if (audioRef.current && currentSong) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseSong();
    } else {
      resumeSong();
    }
  };

  const seek = (timePercent: number) => {
    if (audioRef.current && audioRef.current.duration) {
      const time = (timePercent / 100) * audioRef.current.duration;
      audioRef.current.currentTime = time;
      setCurrentTime(time);
      setProgress(timePercent);
    }
  };

  const addUploadedSong = (song: Song) => {
    setUploadedSongs(prev => [song, ...prev]);
  };

  const toggleFollowArtist = (artistId: string) => {
    setFollowedArtistIds(prev => {
      const next = new Set(prev);
      if (next.has(artistId)) {
        next.delete(artistId);
      } else {
        next.add(artistId);
      }
      return next;
    });
  };

  return (
    <MusicContext.Provider value={{
      currentSong,
      isPlaying,
      playSong,
      pauseSong,
      resumeSong,
      togglePlay,
      volume,
      setVolume,
      progress,
      setProgress: seek,
      duration,
      currentTime,
      seek,
      uploadedSongs,
      addUploadedSong,
      followedArtistIds,
      toggleFollowArtist
    }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
}
