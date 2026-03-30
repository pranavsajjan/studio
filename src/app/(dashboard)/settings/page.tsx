
"use client";

import { UploadSongDialog } from '@/components/upload-song-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit2, Trash2, Shield, User, Bell, LogOut } from 'lucide-react';
import { MOCK_SONGS } from '@/lib/mock-data';

export default function SettingsPage() {
  const userUploads = MOCK_SONGS.filter(s => s.isFavorite); // Just using favorite as mock for "uploads"

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-headline font-bold">Settings</h1>
        <Button variant="outline" className="text-destructive border-destructive/50 hover:bg-destructive/10">
          <LogOut className="h-4 w-4 mr-2" /> Log Out
        </Button>
      </div>

      <div className="flex items-center gap-6 p-6 bg-card rounded-2xl border border-border shadow-sm">
        <Avatar className="h-24 w-24 border-4 border-primary/20">
          <AvatarImage src="https://picsum.photos/seed/user/200/200" />
          <AvatarFallback>UN</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="text-2xl font-headline font-bold">User Name</h2>
          <p className="text-muted-foreground">user@example.com</p>
          <div className="flex gap-2 mt-4">
            <Button size="sm" variant="secondary">Edit Profile</Button>
            <UploadSongDialog />
          </div>
        </div>
      </div>

      <Tabs defaultValue="uploads" className="w-full">
        <TabsList className="bg-secondary/50 p-1">
          <TabsTrigger value="uploads" className="data-[state=active]:bg-background">My Uploads</TabsTrigger>
          <TabsTrigger value="account" className="data-[state=active]:bg-background">Account</TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-background">Notifications</TabsTrigger>
        </TabsList>
        
        <TabsContent value="uploads" className="pt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Manage Your Music</CardTitle>
                <CardDescription>Update song metadata or remove tracks from your library.</CardDescription>
              </div>
              <UploadSongDialog />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Song</TableHead>
                    <TableHead>Artist</TableHead>
                    <TableHead>Genre</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userUploads.map((song) => (
                    <TableRow key={song.id}>
                      <TableCell className="font-medium">{song.title}</TableCell>
                      <TableCell>{song.artist}</TableCell>
                      <TableCell>{song.genre}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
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
