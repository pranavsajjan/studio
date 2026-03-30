"use client";

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, Music, CloudUpload, Image as ImageIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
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
          title: "File Check Failed",
          description: "Please select a proper audio file (MP3, WAV, etc.) for high-quality voice reproduction.",
          variant: "destructive"
        });
        e.target.value = '';
        return;
      }
      setAudioFile(file);
      toast({
        title: "Audio Verified",
        description: "File is ready for unlimited push to My Space.",
      });
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid Design",
          description: "Please select a valid image file for the customizable song logo.",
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
        title: "Missing Metadata",
        description: "Enter song title and artist to pull AI suggestions.",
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
        description: "Studio-grade metadata suggested successfully.",
      });
    } catch (error) {
      toast({
        title: "AI Analysis Failed",
        description: "Could not fetch suggestions. Please fill manually.",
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
        title: "Push Blocked",
        description: "A proper audio file is required to push to My Space.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate push to cloud
    setTimeout(() => {
      setIsLoading(false);
      setOpen(false);
      
      const newSong = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        artist: formData.artist,
        album: 'Official Studio Release',
        duration: '3:30',
        coverUrl: logoPreview || `https://picsum.photos/seed/${formData.title}/400/400`,
        audioUrl: URL.createObjectURL(audioFile),
        genre: formData.genre || 'Verified Original',
        language: 'Various',
        isFavorite: false,
        lyrics: formData.lyrics,
        uploadedByUser: true
      };

      addUploadedSong(newSong);
      toast({
        title: "Push Successful",
        description: `${formData.title} is now active in My Space for pull/playback.`,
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
        <Button className="bg-primary hover:bg-primary/90 rounded-full gap-2 font-black shadow-xl h-12 px-8">
          <CloudUpload className="h-5 w-5" /> Push Track to My Space
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] bg-card border-border overflow-y-auto max-h-[90vh] p-8 rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-headline font-bold flex items-center gap-3">
            <Music className="h-8 w-8 text-primary" />
            Creator Studio: Push Track
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-8 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="grid gap-3">
                <Label htmlFor="file" className="text-md font-bold">Proper Audio Track (High Voice Quality)</Label>
                <div className="flex flex-col gap-3">
                  <div 
                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${audioFile ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <CloudUpload className={`h-10 w-10 mb-2 ${audioFile ? 'text-primary animate-bounce' : 'text-muted-foreground'}`} />
                    <span className="text-sm font-bold">{audioFile ? audioFile.name : 'Select Official Audio'}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">MP3, WAV, FLAC</span>
                  </div>
                  <input 
                    id="file" 
                    type="file" 
                    accept="audio/*" 
                    ref={fileInputRef}
                    onChange={handleAudioChange}
                    className="hidden" 
                    required 
                  />
                  {audioFile && (
                    <div className="flex items-center gap-2 text-primary text-xs font-black animate-in fade-in slide-in-from-top-1">
                      <CheckCircle2 className="h-4 w-4" /> AUDIO FILE VERIFIED & READY
                    </div>
                  )}
                </div>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="logo" className="text-md font-bold">Customizable Design / Logo</Label>
                <div 
                  className="border-2 border-dashed border-border rounded-2xl aspect-square flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:border-accent/50 transition-all shadow-inner bg-secondary/10"
                  onClick={() => logoInputRef.current?.click()}
                >
                  {logoPreview ? (
                    <Image src={logoPreview} alt="Custom Preview" fill className="object-cover" />
                  ) : (
                    <div className="text-center p-4">
                      <ImageIcon className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm font-bold text-muted-foreground">Select Custom Logo</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-sm">
                    <span className="text-white text-sm font-black uppercase tracking-widest">Update Design</span>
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

            <div className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="title" className="text-md font-bold">Official Track Title</Label>
                <Input 
                  id="title" 
                  placeholder="e.g. Universal Rhythm" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="h-12 text-lg rounded-xl"
                  required 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="artist" className="text-md font-bold">Verified Artist Name</Label>
                <Input 
                  id="artist" 
                  placeholder="e.g. Studio Master" 
                  value={formData.artist}
                  onChange={e => setFormData({...formData, artist: e.target.value})}
                  className="h-12 text-lg rounded-xl"
                  required 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lyrics" className="text-md font-bold">Official Lyrics</Label>
                <Textarea 
                  id="lyrics" 
                  placeholder="Paste the official track lyrics for push..." 
                  className="h-44 rounded-2xl resize-none text-md leading-relaxed"
                  value={formData.lyrics}
                  onChange={e => setFormData({...formData, lyrics: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button 
              type="button" 
              variant="outline" 
              className="w-full h-14 border-primary/30 text-primary hover:bg-primary/5 gap-3 font-black uppercase tracking-widest rounded-2xl transition-all"
              onClick={handleSuggest}
              disabled={isSuggesting}
            >
              {isSuggesting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
              AI Design & Studio Helper
            </Button>
          </div>

          {(formData.genre || formData.mood || formData.tags.length > 0) && (
            <div className="p-6 bg-secondary/20 rounded-2xl border border-border/50 space-y-4 animate-in zoom-in-95 duration-300">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-black tracking-widest mb-1">Assigned Genre</span>
                  <span className="text-lg font-bold text-primary">{formData.genre || '---'}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[10px] uppercase font-black tracking-widest mb-1">Studio Mood</span>
                  <span className="text-lg font-bold text-accent">{formData.mood || '---'}</span>
                </div>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="px-3 py-1 text-[11px] font-bold bg-primary/10 text-primary border-none">{tag}</Badge>
                  ))}
                </div>
              )}
            </div>
          )}

          <DialogFooter className="pt-6">
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-2xl h-20 rounded-3xl font-black shadow-2xl hover:scale-[1.02] active:scale-95 transition-all" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-8 w-8 animate-spin mr-3" />
                  PUSHING TO CLOUD...
                </>
              ) : (
                <>
                  <CloudUpload className="h-8 w-8 mr-3" />
                  PUSH TO MY SPACE
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
