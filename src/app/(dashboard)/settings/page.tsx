"use client";

import { UploadSongDialog } from '@/components/upload-song-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit2, Trash2, Shield, User, Bell, LogOut, Download, Smartphone, CheckCircle, Infinity, CloudUpload, CloudDownload, Activity } from 'lucide-react';
import { useMusic } from '@/context/MusicContext';
import { Badge } from '@/components/ui/badge';

export default function MySpacePage() {
  const { uploadedSongs } = useMusic();

  const handleDownloadAPK = () => {
    // Mock download behavior for the official APK
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'TACMusic_Official_Global.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePullTrack = (song: any) => {
    const link = document.createElement('a');
    link.href = song.audioUrl;
    link.download = `${song.artist} - ${song.title}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-5xl font-headline font-bold tracking-tighter">My Space</h1>
          <p className="text-muted-foreground mt-2">Unlimited Push & Pull Studio Dashboard</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10 rounded-full px-6">
            <LogOut className="h-4 w-4 mr-2" /> Log Out
          </Button>
        </div>
      </div>

      {/* APK & System Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-primary/5 border-primary/20 shadow-lg">
          <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-primary rounded-2xl shadow-xl rotate-3">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-headline">TAC Music Official APK</h3>
                <p className="text-sm text-muted-foreground max-w-sm">Pull the latest official build for Android. Experience high-quality voices and 60,000+ tracks on the go.</p>
              </div>
            </div>
            <Button onClick={handleDownloadAPK} size="lg" className="bg-primary hover:bg-primary/90 gap-2 rounded-full h-14 px-8 font-bold shadow-2xl hover:scale-105 transition-transform">
              <CloudDownload className="h-5 w-5" /> Download APK
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-accent/5 border-accent/20 shadow-lg">
          <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-4 bg-accent/20 rounded-full">
              <Activity className="h-8 w-8 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold font-headline">Universal Sync</p>
              <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">Active & Unlimited</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Banner */}
      <div className="flex flex-col md:flex-row items-center gap-8 p-10 bg-card rounded-3xl border border-border shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <Avatar className="h-32 w-32 border-8 border-primary/10 shadow-2xl">
          <AvatarImage src="https://picsum.photos/seed/user-studio/400/400" />
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div className="flex-1 text-center md:text-left z-10">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <h2 className="text-4xl font-headline font-bold">Official Studio Account</h2>
            <Badge variant="secondary" className="bg-primary/20 text-primary border-none font-bold px-3 py-1">Verified Artist</Badge>
          </div>
          <p className="text-muted-foreground text-lg mt-1">studio@tacmusic.com</p>
          <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
            <Button size="lg" variant="secondary" className="rounded-full px-8 font-bold">Edit Profile</Button>
            <UploadSongDialog />
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: CloudUpload, title: "Push Capacity", value: "Unlimited", color: "text-primary" },
          { icon: CloudDownload, title: "Pull Capacity", value: "Unlimited", color: "text-accent" },
          { icon: Infinity, title: "Library View", value: "60,000+", color: "text-yellow-500" }
        ].map((stat, i) => (
          <Card key={i} className="bg-secondary/5 border-border/50">
            <CardContent className="p-6 flex items-center gap-4">
              <stat.icon className={`h-10 w-10 ${stat.color}`} />
              <div>
                <p className="text-xs font-black uppercase text-muted-foreground tracking-tighter">{stat.title}</p>
                <p className={`text-2xl font-headline font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="studio" className="w-full">
        <TabsList className="bg-secondary/30 p-1 rounded-full w-full md:w-auto">
          <TabsTrigger value="studio" className="data-[state=active]:bg-background rounded-full px-8 py-2 font-bold">Creator Studio</TabsTrigger>
          <TabsTrigger value="account" className="data-[state=active]:bg-background rounded-full px-8 py-2 font-bold">Account</TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-background rounded-full px-8 py-2 font-bold">Security</TabsTrigger>
        </TabsList>
        
        <TabsContent value="studio" className="pt-8 space-y-6">
          <Card className="border-border/40 shadow-xl overflow-hidden">
            <CardHeader className="flex flex-col md:flex-row items-center justify-between gap-4 bg-secondary/10 p-8 border-b border-border/20">
              <div>
                <CardTitle className="text-3xl font-headline font-bold">My Pushed Music</CardTitle>
                <CardDescription className="text-md">Manage your verified tracks and official releases with unlimited studio capacity.</CardDescription>
              </div>
              <UploadSongDialog />
            </CardHeader>
            <CardContent className="p-0">
              {uploadedSongs.length > 0 ? (
                <Table>
                  <TableHeader className="bg-secondary/5">
                    <TableRow className="border-none hover:bg-transparent">
                      <TableHead className="py-6 px-8">Verified Track</TableHead>
                      <TableHead>Official Artist</TableHead>
                      <TableHead>Sync Status</TableHead>
                      <TableHead className="text-right px-8">Push/Pull Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {uploadedSongs.map((song) => (
                      <TableRow key={song.id} className="hover:bg-secondary/10 transition-colors border-border/10">
                        <TableCell className="py-6 px-8">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg overflow-hidden relative shadow-lg">
                              <img src={song.coverUrl} alt={song.title} className="object-cover w-full h-full" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-bold text-lg">{song.title}</span>
                              <span className="text-xs text-muted-foreground uppercase tracking-widest">{song.genre}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{song.artist}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            <span className="text-sm font-bold text-primary">Pushed</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right px-8">
                          <div className="flex justify-end gap-3">
                            <Button 
                              variant="secondary" 
                              size="icon" 
                              className="h-10 w-10 rounded-full bg-accent/10 text-accent hover:bg-accent/20" 
                              onClick={() => handlePullTrack(song)}
                              title="Pull Track (Download)"
                            >
                              <CloudDownload className="h-5 w-5" />
                            </Button>
                            <Button 
                              variant="secondary" 
                              size="icon" 
                              className="h-10 w-10 rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                            >
                              <Edit2 className="h-5 w-5" />
                            </Button>
                            <Button 
                              variant="secondary" 
                              size="icon" 
                              className="h-10 w-10 rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20"
                            >
                              <Trash2 className="h-5 w-5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-24 text-muted-foreground bg-secondary/5">
                  <CloudUpload className="h-20 w-20 mx-auto mb-6 opacity-20" />
                  <h3 className="text-2xl font-bold font-headline text-foreground">Studio is Empty</h3>
                  <p className="max-w-xs mx-auto mt-2">Start pushing your original tracks to your unlimited space.</p>
                  <div className="mt-8">
                    <UploadSongDialog />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="pt-8">
          <Card className="p-8">
            <div className="grid gap-8">
              <div className="flex items-center gap-4">
                <User className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold font-headline">Personal Identity</h3>
                  <p className="text-sm text-muted-foreground">Manage your public artist persona and studio details.</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-8 border-t pt-8">
                <div className="space-y-2">
                  <p className="text-sm font-black uppercase text-muted-foreground tracking-tighter">Display Name</p>
                  <p className="text-xl font-bold">Official Studio Account</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-black uppercase text-muted-foreground tracking-tighter">Email Status</p>
                  <p className="text-xl font-bold">Verified ✅</p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="pt-8">
          <Card className="p-8">
            <div className="flex items-center gap-4 mb-8">
              <Shield className="h-8 w-8 text-accent" />
              <div>
                <h3 className="text-xl font-bold font-headline">Universal Shield</h3>
                <p className="text-sm text-muted-foreground">Encryption and access control for your 60,000+ track view.</p>
              </div>
            </div>
            <Button variant="outline" className="rounded-full h-12 px-8 font-bold">Rotate Studio Keys</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
