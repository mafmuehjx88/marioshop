
'use client';

import { useState } from 'react';
import type { Product, ProductUpdate } from '@/lib/types';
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
import Image from 'next/image';

interface ProductEditRowProps {
  product: Product;
}

export default function ProductEditRow({ product }: ProductEditRowProps) {
  const [isPriceDialogOpen, setIsPriceDialogOpen] = useState(false);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();

  const [name, setName] = useState(product.name);
  const [category, setCategory] = useState(product.category);
  const [price, setPrice] = useState(product.price.toString());
  const [vipPrice, setVipPrice] = useState(product.vipPrice?.toString() ?? '');
  const [imageBase64, setImageBase64] = useState(product.image);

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


  const handleSaveChanges = async (type: 'price' | 'image') => {
    setIsUpdating(true);
    try {
        let productUpdate: ProductUpdate;

        if (type === 'price') {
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
            productUpdate = { id: product.id, name, category, price: parsedPrice, vipPrice: parsedVipPrice, image: product.image };
        } else { // type === 'image'
            productUpdate = { id: product.id, name: product.name, category: product.category, price: product.price, vipPrice: product.vipPrice, image: imageBase64 };
        }

      await updateProductData(productUpdate);
      
      toast({
        title: "Success!",
        description: `Product "${product.name}" has been updated. Refresh the page to see changes.`,
      });

      if (type === 'price') {
        setIsPriceDialogOpen(false);
      } else {
        setIsImageDialogOpen(false);
      }
    } catch (error) {
      console.error("Failed to update product:", error);
      toast({
        title: "Update Failed",
        description: "Could not save changes to the product data file.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between rounded-lg border p-3">
        <div className="flex items-center gap-4">
            <Image src={product.image} alt={product.name} width={48} height={48} className="h-12 w-12 rounded-md object-cover" />
            <div>
                <p className="font-semibold text-foreground">{product.name}</p>
                <p className="text-sm text-primary">{product.price.toLocaleString()} Ks</p>
            </div>
        </div>
        <div className='flex flex-col gap-2'>
            <Button size="sm" className='h-7 text-xs' onClick={() => setIsPriceDialogOpen(true)}>စျေးတွေပြင်ရန်</Button>
            <Button size="sm" className='h-7 text-xs' variant="outline" onClick={() => setIsImageDialogOpen(true)}>အပုံတွေပြောင်းရန်</Button>
        </div>
      </div>

      {/* Price Edit Dialog */}
      <Dialog open={isPriceDialogOpen} onOpenChange={setIsPriceDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Details for {product.name}</DialogTitle>
            <DialogDescription>
              Make changes to the product's name, category, price, and VIP price.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">Category</Label>
              <Input id="category" value={category} onChange={e => setCategory(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">Price (Ks)</Label>
              <Input id="price" type="number" value={price} onChange={e => setPrice(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="vipPrice" className="text-right">VIP Price (Ks)</Label>
              <Input id="vipPrice" type="number" value={vipPrice} onChange={e => setVipPrice(e.target.value)} placeholder="Optional" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsPriceDialogOpen(false)} disabled={isUpdating}>Cancel</Button>
            <Button onClick={() => handleSaveChanges('price')} disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Image Edit Dialog */}
       <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Image for {product.name}</DialogTitle>
            <DialogDescription>
                Upload a new image for this product. The new image will be saved directly in the code.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div
                className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed"
                onClick={() => document.getElementById('image-upload')?.click()}
            >
                <Input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />
                {imageBase64 ? (
                    <Image
                        src={imageBase64}
                        alt="New preview"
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
            <Button variant="outline" onClick={() => setIsImageDialogOpen(false)} disabled={isUpdating}>Cancel</Button>
            <Button onClick={() => handleSaveChanges('image')} disabled={isUpdating || imageBase64 === product.image}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Image
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
