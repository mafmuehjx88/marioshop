
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Loader2, Upload } from 'lucide-react';
import Image from 'next/image';
import { games, staticImages } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { updateStaticImageData } from '@/lib/actions';
import type { StaticImageUpdate } from '@/lib/types';


interface ImageEditProps {
    imageKey: string;
    currentImageUrl: string;
    description: string;
}

function ImageEditRow({ imageKey, currentImageUrl, description }: ImageEditProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [newImageBase64, setNewImageBase64] = useState<string | null>(null);
    const { toast } = useToast();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewImageBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveChanges = async () => {
        if (!newImageBase64) {
            toast({ title: "No Image Selected", description: "Please upload a new image.", variant: "destructive" });
            return;
        }

        setIsUpdating(true);
        try {
            const imageUpdate: StaticImageUpdate = { key: imageKey, imageUrl: newImageBase64 };
            await updateStaticImageData(imageUpdate);
            toast({
                title: "Success!",
                description: `Image for "${description}" has been updated. Refresh the page to see changes.`,
            });
            setIsDialogOpen(false);
            setNewImageBase64(null);
        } catch (error) {
            console.error("Failed to update static image:", error);
            toast({
                title: "Update Failed",
                description: "Could not save the new image to the data file.",
                variant: "destructive",
            });
        } finally {
            setIsUpdating(false);
        }
    };

    return (
         <>
            <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex flex-1 items-center gap-4 overflow-hidden">
                    <div className='relative h-14 w-14 flex-shrink-0 rounded-md bg-secondary'>
                         <Image src={currentImageUrl} alt={description} layout="fill" className="object-contain p-1" />
                    </div>
                    <div className='flex-1 overflow-hidden'>
                        <p className="font-semibold text-foreground truncate">{description}</p>
                        <p className="text-xs text-muted-foreground truncate">{imageKey}</p>
                    </div>
                </div>
                <Button size="sm" className='h-8 text-xs' onClick={() => setIsDialogOpen(true)}>Change</Button>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                <DialogHeader>
                    <DialogTitle>Change Image for {description}</DialogTitle>
                    <DialogDescription>
                        Upload a new image. The new image will be saved directly in the code.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-center text-muted-foreground">Current</p>
                             <div className="relative mx-auto h-32 w-32 rounded-md bg-secondary">
                                <Image src={currentImageUrl} alt="Current" layout="fill" className="object-contain p-1" />
                            </div>
                        </div>
                         <div className="space-y-2">
                             <p className="text-sm font-medium text-center text-muted-foreground">New</p>
                            <div
                                className="flex h-32 w-32 mx-auto cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed"
                                onClick={() => document.getElementById(`image-upload-${imageKey}`)?.click()}
                            >
                                <Input
                                    id={`image-upload-${imageKey}`}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                                {newImageBase64 ? (
                                    <Image
                                        src={newImageBase64}
                                        alt="New preview"
                                        width={128}
                                        height={128}
                                        className="h-full w-auto object-contain p-2"
                                    />
                                ) : (
                                    <div className="text-center text-muted-foreground">
                                        <Upload className="mx-auto h-8 w-8" />
                                        <p className="mt-2 text-xs font-semibold">Click to upload</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isUpdating}>Cancel</Button>
                    <Button onClick={handleSaveChanges} disabled={isUpdating || !newImageBase64}>
                    {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Image
                    </Button>
                </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}


export default function ImageManagementPage() {
    const { isAdmin } = useAuth();
    const router = useRouter();

    if (!isAdmin) {
        return (
            <Alert variant="destructive">
                <AlertTitle>Access Denied</AlertTitle>
                <AlertDescription>
                    You do not have permission to view this page.
                </AlertDescription>
            </Alert>
        );
    }
    
    const gameImages = games.map(g => ({ key: g.id, ...g }));

    // Group static images
    const homeScreenImages = Object.entries(staticImages).filter(([key]) => key.startsWith('carousel-') || key.startsWith('category-') || key === 'banner');
    const miscImages = Object.entries(staticImages).filter(([key]) => !homeScreenImages.some(([hKey]) => hKey === key) && !gameImages.some(g => g.id === key));


    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft />
                </Button>
                <h1 className="text-2xl font-bold">Image Management</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Home Screen Images</CardTitle>
                    <CardDescription>Images used on the main home page.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    {homeScreenImages.map(([key, image]) => (
                        <ImageEditRow key={key} imageKey={key} currentImageUrl={image.imageUrl} description={image.description} />
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Game Images</CardTitle>
                    <CardDescription>Main images and banners for each game.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                     {games.map(game => (
                        <ImageEditRow key={game.id} imageKey={game.id} currentImageUrl={game.image} description={`${game.name} Icon`} />
                     ))}
                     {games.filter(g => g.bannerImage).map(game => (
                        <ImageEditRow key={`${game.id}-banner`} imageKey={`${game.id}-banner`} currentImageUrl={game.bannerImage!} description={`${game.name} Banner`} />
                     ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Miscellaneous Images</CardTitle>
                    <CardDescription>Other images like logos and guide images.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    {miscImages.map(([key, image]) => (
                        <ImageEditRow key={key} imageKey={key} currentImageUrl={image.imageUrl} description={image.description} />
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
