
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
import { Loader2 } from 'lucide-react';
import { updateProductData } from '@/lib/actions';

interface ProductEditRowProps {
  product: Product;
}

export default function ProductEditRow({ product }: ProductEditRowProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();

  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price.toString());
  const [vipPrice, setVipPrice] = useState(product.vipPrice?.toString() ?? '');
  const [image, setImage] = useState(product.image);

  const handleSaveChanges = async () => {
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice)) {
      toast({ title: "Invalid Price", description: "Price must be a number.", variant: "destructive" });
      return;
    }

    const parsedVipPrice = vipPrice ? parseFloat(vipPrice) : undefined;
    if (vipPrice && isNaN(parsedVipPrice)) {
        toast({ title: "Invalid VIP Price", description: "VIP Price must be a number or empty.", variant: "destructive" });
        return;
    }
    
    setIsUpdating(true);
    try {
        const productUpdate: ProductUpdate = {
            id: product.id,
            name,
            price: parsedPrice,
            vipPrice: parsedVipPrice,
            image,
        };

      await updateProductData(productUpdate);
      
      toast({
        title: "Success!",
        description: `Product "${name}" has been updated. Refresh the page to see changes.`,
      });
      setIsDialogOpen(false);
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
            <img src={product.image} alt={product.name} className="h-10 w-10 rounded-md object-cover" />
            <div>
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-muted-foreground">{product.price.toLocaleString()} Ks</p>
            </div>
        </div>
        <Button size="sm" onClick={() => setIsDialogOpen(true)}>Edit</Button>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Make changes to &quot;{product.name}&quot;.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">Price (Ks)</Label>
              <Input id="price" type="number" value={price} onChange={e => setPrice(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="vipPrice" className="text-right">VIP Price (Ks)</Label>
              <Input id="vipPrice" type="number" value={vipPrice} onChange={e => setVipPrice(e.target.value)} placeholder="Optional" className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="image" className="text-right">Image URL</Label>
              <Input id="image" value={image} onChange={e => setImage(e.target.value)} className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isUpdating}>Cancel</Button>
            <Button onClick={handleSaveChanges} disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
