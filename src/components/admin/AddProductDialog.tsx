
'use client';

import { useState } from 'react';
import type { Game, ProductUpdate } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';
import { updateProductData } from '@/lib/actions';
import { generateOrderId } from '@/lib/utils';
import Image from 'next/image';


interface AddProductDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    game: Game;
}

export default function AddProductDialog({ isOpen, setIsOpen, game }: AddProductDialogProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [vipPrice, setVipPrice] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setName('');
    setCategory('');
    setPrice('');
    setVipPrice('');
    setImageBase64(null);
  };

  const handleAddProduct = async () => {
    if (!name || !category || !price || !imageBase64) {
        toast({ title: "Missing Fields", description: "Name, category, price, and image are required.", variant: "destructive" });
        return;
    }
    
    setIsUpdating(true);
    try {
        const parsedPrice = parseFloat(price);
        if (isNaN(parsedPrice)) {
            toast({ title: "Invalid Price", description: "Price must be a number.", variant: "destructive" });
            setIsUpdating(false);
            return;
        }

        const parsedVipPrice = vipPrice ? parseFloat(vipPrice) : undefined;
        if (vipPrice && isNaN(parsedVipPrice)) {
            toast({ title: "Invalid VIP Price", description: "VIP Price must be a number or empty.", variant: "destructive" });
            setIsUpdating(false);
            return;
        }

        const newProductId = `${game.id}-${generateOrderId().toLowerCase()}`;

        const productUpdate: ProductUpdate = { 
            id: newProductId, 
            gameId: game.id,
            name, 
            category, 
            price: parsedPrice, 
            vipPrice: parsedVipPrice, 
            image: imageBase64 
        };

        await updateProductData(productUpdate);
        
        toast({
            title: "Success!",
            description: `New product "${name}" has been added. Refresh the page to see changes.`,
        });

        resetForm();
        setIsOpen(false);

    } catch (error) {
      console.error("Failed to add product:", error);
      toast({
        title: "Add Failed",
        description: "Could not save the new product to the data file.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
      <Dialog open={isOpen} onOpenChange={(open) => {
        if (!open) resetForm();
        setIsOpen(open);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Product to {game.name}</DialogTitle>
            <DialogDescription>
              Fill in the details for the new product.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">Category</Label>
              <Input id="category" value={category} onChange={e => setCategory(e.target.value)} className="col-span-3" placeholder="e.g., diamonds, pass" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">Price (Ks)</Label>
              <Input id="price" type="number" value={price} onChange={e => setPrice(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="vipPrice" className="text-right">VIP Price (Ks)</Label>
              <Input id="vipPrice" type="number" value={vipPrice} onChange={e => setVipPrice(e.target.value)} placeholder="Optional" className="col-span-3" />
            </div>
            <div
                className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed"
                onClick={() => document.getElementById('new-image-upload')?.click()}
            >
                <Input
                    id="new-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />
                {imageBase64 ? (
                    <Image
                        src={imageBase64}
                        alt="New product preview"
                        width={150}
                        height={150}
                        className="h-full w-auto object-contain p-2"
                    />
                ) : (
                    <div className="text-center text-muted-foreground">
                        <Upload className="mx-auto h-10 w-10" />
                        <p className="mt-2 text-sm font-semibold">Click to upload an image</p>
                    </div>
                )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isUpdating}>Cancel</Button>
            <Button onClick={handleAddProduct} disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
  );
}
