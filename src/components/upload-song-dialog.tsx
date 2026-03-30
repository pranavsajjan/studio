"use client";

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, Music, Upload, Image as ImageIcon, AlertCircle, Type } from 'lucide-react';
import { suggestSongMetadata } from '@/ai/flows/ai-song-metadata-suggester';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { useMusic } from '@/context/MusicContext';
import Image from 'next/image';

export function UploadSongDialog() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  const { toast } = useToast();
  const { playSong, addUploadedSong } = useMusic();

  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    description: '',
    lyrics: '',
    genre: '',
    mood: '',
    tags: [] as string[]
  });

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('audio/')) {
        toast({
          title: "Invalid File",
          description: "Please select a valid audio file (MP3, WAV, etc.).",
          variant: "destructive"
        });
        e.target.value = '';
        return;
      }
      setAudioFile(file);
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid Image",
          description: "Please select a valid image file for the song logo.",
          variant: "destructive"
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSuggest = async () => {
    if (!formData.title || !formData.artist) {
      toast({
        title: "Missing Info",
        description: "Please enter a song title and artist name first.",
        variant: "destructive"
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestSongMetadata({
        songTitle: formData.title,
        artistName: formData.artist,
        songDescription: formData.description
      });

      setFormData(prev => ({
        ...prev,
        genre: result.genre,
        mood: result.mood,
        tags: result.suggestedTags
      }));
      
      toast({
        title: "AI Analysis Complete",
        description: "Metadata has been automatically suggested.",
      });
    } catch (error) {
      toast({
        title: "AI Analysis Failed",
        description: "We couldn't generate suggestions at this time.",
        variant: "destructive"
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioFile) {
      toast({
        title: "Missing Audio",
        description: "Please upload a proper song file.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setOpen(false);
      
      const newSong = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        artist: formData.artist,
        album: 'Single',
        duration: '3:30',
        coverUrl: logoPreview || `https://picsum.photos/seed/${formData.title}/400/400`,
        audioUrl: URL.createObjectURL(audioFile),
        genre: formData.genre || 'Various',
        language: 'Various',
        isFavorite: false,
        lyrics: formData.lyrics,
        uploadedByUser: true
      };

      addUploadedSong(newSong);
      toast({
        title: "Upload Successful",
        description: `${formData.title} has been added to your library!`,
      });
      
      playSong(newSong);
      
      // Reset
      setFormData({ title: '', artist: '', description: '', lyrics: '', genre: '', mood: '', tags: [] });
      setAudioFile(null);
      setLogoPreview(null);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 rounded-full gap-2 font-bold shadow-lg">
          <Upload className="h-4 w-4" /> Upload Official Track
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card border-border overflow-y-auto max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline flex items-center gap-2">
            <Music className="h-6 w-6 text-primary" />
            Publish Your Music Worldwide
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="file">Official Audio File</Label>
                <div className="flex flex-col gap-2">
                  <Input 
                    id="file" 
                    type="file" 
                    accept="audio/*" 
                    ref={fileInputRef}
                    onChange={handleAudioChange}
                    className="cursor-pointer" 
                    required 
                  />
                  {audioFile && (
                    <p className="text-xs text-primary font-bold flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> Audio Verified: {audioFile.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="logo">Song Cover Art / Logo</Label>
                <div 
                  className="border-2 border-dashed border-border rounded-lg aspect-square flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => logoInputRef.current?.click()}
                >
                  {logoPreview ? (
                    <Image src={logoPreview} alt="Preview" fill className="object-cover" />
                  ) : (
                    <>
                      <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                      <span className="text-xs text-muted-foreground">Select Cover Art</span>
                    </>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="text-white text-xs font-bold">Change Image</span>
                  </div>
                </div>
                <input 
                  type="file" 
                  id="logo" 
                  ref={logoInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleLogoChange}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Track Title</Label>
                <Input 
                  id="title" 
                  placeholder="e.g. Moonlight Sonata" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="artist">Official Artist Name</Label>
                <Input 
                  id="artist" 
                  placeholder="e.g. Ludwig van Beethoven" 
                  value={formData.artist}
                  onChange={e => setFormData({...formData, artist: e.target.value})}
                  required 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lyrics">Original Lyrics</Label>
                <Textarea 
                  id="lyrics" 
                  placeholder="Paste the song lyrics here..." 
                  className="h-32"
                  value={formData.lyrics}
                  onChange={e => setFormData({...formData, lyrics: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button 
              type="button" 
              variant="outline" 
              className="w-full border-primary/50 text-primary hover:bg-primary/5 gap-2 font-bold"
              onClick={handleSuggest}
              disabled={isSuggesting}
            >
              {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              AI Design & Tag Helper
            </Button>
          </div>

          {(formData.genre || formData.mood || formData.tags.length > 0) && (
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-3">
              <div className="flex gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground block text-xs uppercase font-bold tracking-wider">Genre</span>
                  <span className="font-semibold text-primary">{formData.genre || '---'}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-xs uppercase font-bold tracking-wider">Mood</span>
                  <span className="font-semibold text-accent">{formData.mood || '---'}</span>
                </div>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {formData.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
                  ))}
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg py-6 font-bold" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Upload className="h-5 w-5 mr-2" />}
              Publish Track Now
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}