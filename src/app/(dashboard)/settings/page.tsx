"use client";

import { UploadSongDialog } from '@/components/upload-song-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit2, Trash2, Shield, User, Bell, LogOut, Download, Smartphone, CheckCircle, Infinity } from 'lucide-react';
import { useMusic } from '@/context/MusicContext';
import { Badge } from '@/components/ui/badge';

export default function SettingsPage() {
  const { uploadedSongs } = useMusic();

  const handleDownloadAPK = () => {
    // Mock download behavior
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'TACMusic_Official.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-headline font-bold">Settings</h1>
        <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10">
          <LogOut className="h-4 w-4 mr-2" /> Log Out
        </Button>
      </div>

      {/* APK Download Section */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary rounded-full">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-headline">Download Official App</h3>
              <p className="text-sm text-muted-foreground">Get the latest TAC Music APK for Android devices.</p>
            </div>
          </div>
          <Button onClick={handleDownloadAPK} className="bg-primary hover:bg-primary/90 gap-2 rounded-full">
            <Download className="h-4 w-4" /> Download APK
          </Button>
        </CardContent>
      </Card>

      <div className="flex items-center gap-6 p-6 bg-card rounded-2xl border border-border shadow-sm">
        <Avatar className="h-24 w-24 border-4 border-primary/20">
          <AvatarImage src="https://picsum.photos/seed/user/200/200" />
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-headline font-bold">User Name</h2>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-none">Verified Artist</Badge>
          </div>
          <p className="text-muted-foreground">user@example.com</p>
          <div className="flex gap-2 mt-4">
            <Button size="sm" variant="secondary">Edit Profile</Button>
            <UploadSongDialog />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="p-6 flex items-center gap-4">
            <Infinity className="h-10 w-10 text-accent" />
            <div>
              <p className="text-xs font-black uppercase text-accent tracking-tighter">Unlimited Uploads</p>
              <p className="text-sm text-muted-foreground">Publish as many tracks as you want with no file limits.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6 flex items-center gap-4">
            <Infinity className="h-10 w-10 text-primary" />
            <div>
              <p className="text-xs font-black uppercase text-primary tracking-tighter">Unlimited Viewing</p>
              <p className="text-sm text-muted-foreground">Browse through 60,000+ tracks without any restrictions.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="uploads" className="w-full">
        <TabsList className="bg-secondary/50 p-1">
          <TabsTrigger value="uploads" className="data-[state=active]:bg-background">My Official Uploads</TabsTrigger>
          <TabsTrigger value="account" className="data-[state=active]:bg-background">Account</TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-background">Notifications</TabsTrigger>
        </TabsList>
        
        <TabsContent value="uploads" className="pt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Your Published Music</CardTitle>
                <CardDescription>Manage your verified tracks and official releases with unlimited capacity.</CardDescription>
              </div>
              <UploadSongDialog />
            </CardHeader>
            <CardContent>
              {uploadedSongs.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Track</TableHead>
                      <TableHead>Artist</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {uploadedSongs.map((song) => (
                      <TableRow key={song.id}>
                        <TableCell className="font-medium flex items-center gap-2">
                          <div className="w-8 h-8 rounded overflow-hidden relative">
                            <img src={song.coverUrl} alt={song.title} className="object-cover w-full h-full" />
                          </div>
                          {song.title}
                        </TableCell>
                        <TableCell>{song.artist}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-xs text-primary">
                            <CheckCircle className="h-3 w-3" /> Published
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => window.open(song.audioUrl, '_blank')}>
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-10 text-muted-foreground">
                  No uploads yet. Use the button above to publish your first track.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="pt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" /> Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-1">
                  <p className="text-sm font-medium">Display Name</p>
                  <p className="text-muted-foreground">User Name</p>
                </div>
                <div className="grid gap-1">
                  <p className="text-sm font-medium">Email Address</p>
                  <p className="text-muted-foreground">user@example.com</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Shield className="h-5 w-5 text-accent" /> Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline">Change Password</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="pt-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Bell className="h-5 w-5 text-yellow-500" /> Notification Settings
              </CardTitle>
              <CardDescription>Manage how you want to be notified about updates and new features.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Email notifications are currently enabled for all updates.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
