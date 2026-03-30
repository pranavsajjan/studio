
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Sparkles, Loader2, Music, Upload } from 'lucide-react';
import { suggestSongMetadata } from '@/ai/flows/ai-song-metadata-suggester';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { useMusic } from '@/context/MusicContext';

export function UploadSongDialog() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();
  const { playSong } = useMusic();

  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    description: '',
    genre: '',
    mood: '',
    tags: [] as string[]
  });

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
    setIsLoading(true);
    // Simulate upload and adding to local state
    setTimeout(() => {
      setIsLoading(false);
      setOpen(false);
      
      const newSong = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        artist: formData.artist,
        album: 'Unknown Album',
        duration: '3:30',
        coverUrl: `https://picsum.photos/seed/${formData.title}/400/400`,
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', // Sample for all uploads
        genre: formData.genre || 'Various',
        isFavorite: false,
        uploadedByUser: true
      };

      toast({
        title: "Upload Successful",
        description: `${formData.title} has been added and is ready to play!`,
      });
      
      // Auto-play the newly uploaded song for a better user experience
      playSong(newSong);
      
      // Reset form
      setFormData({ title: '', artist: '', description: '', genre: '', mood: '', tags: [] });
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 rounded-full gap-2">
          <Upload className="h-4 w-4" /> Upload Song
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline flex items-center gap-2">
            <Music className="h-6 w-6 text-primary" />
            Add to Personal Collection
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="file">Audio File</Label>
              <Input id="file" type="file" accept="audio/*" className="cursor-pointer" required />
              <p className="text-[10px] text-muted-foreground">Supported formats: MP3, WAV, FLAC</p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="title">Song Title</Label>
              <Input 
                id="title" 
                placeholder="Enter song title" 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                required 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="artist">Artist Name</Label>
              <Input 
                id="artist" 
                placeholder="Enter artist name" 
                value={formData.artist}
                onChange={e => setFormData({...formData, artist: e.target.value})}
                required 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="desc">Description (Optional)</Label>
              <Textarea 
                id="desc" 
                placeholder="Give us some context about the song..." 
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="pt-2">
              <Button 
                type="button" 
                variant="outline" 
                className="w-full border-primary/50 text-primary hover:bg-primary/5 gap-2"
                onClick={handleSuggest}
                disabled={isSuggesting}
              >
                {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Use AI to Suggest Metadata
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
                  <div>
                    <span className="text-muted-foreground block text-xs uppercase font-bold tracking-wider mb-1">Tags</span>
                    <div className="flex flex-wrap gap-1">
                      {formData.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Complete Upload
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
