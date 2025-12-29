
'use client';

import { useState } from 'react';
import { UserProfile } from '@/lib/types';
import { Card } from '@/components/ui/card';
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
import { doc, updateDoc, increment, writeBatch, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Loader2, Star } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface UserTopUpRowProps {
  user: UserProfile;
}

type ActionType = 'add' | 'deduct';

export default function UserTopUpRow({ user }: UserTopUpRowProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isVipUpdating, setIsVipUpdating] = useState(false);
  const [actionType, setActionType] = useState<ActionType>('add');
  const { toast } = useToast();

  const handleOpenDialog = (action: ActionType) => {
    setActionType(action);
    setIsDialogOpen(true);
  };

  const handleConfirm = async () => {
    const adjustmentAmount = parseFloat(amount);
    if (isNaN(adjustmentAmount) || adjustmentAmount <= 0) {
      toast({
        title: 'Invalid Amount',
        description: 'Please enter a valid positive number.',
        variant: 'destructive',
      });
      return;
    }

    setIsUpdating(true);
    
    const batch = writeBatch(db);
    const userDocRef = doc(db, 'users', user.uid);
    const notificationRef = doc(collection(db, `users/${user.uid}/notifications`));
    
    const fieldToUpdate = 'walletBalance';
    const finalAmount = actionType === 'add' ? adjustmentAmount : -adjustmentAmount;

    try {
      // 1. Update wallet balance
      batch.update(userDocRef, {
        [fieldToUpdate]: increment(finalAmount),
      });

      // 2. Create notification if it's a top-up
      if (actionType === 'add') {
          batch.set(notificationRef, {
            title: 'Wallet Top-up Successful',
            message: `မင်္ဂလာပါ ${user.username}, သင်ဝယ်ယူထားသော ငွေဖြည့်ပမာဏ ${adjustmentAmount.toLocaleString()} အား ဖြည့်သွင်းပေးပြီးပါပြီ...`,
            createdAt: serverTimestamp(),
            isRead: false,
            type: 'TopUp',
            amount: adjustmentAmount,
        });
      }

      // 3. Commit the batch
      await batch.commit();

      toast({
        title: 'Success!',
        description: `${actionType === 'add' ? 'Added' : 'Deducted'} ${adjustmentAmount.toLocaleString()} Ks ${actionType === 'add' ? 'to' : 'from'} ${user.username}'s balance.`,
      });
      
      setIsDialogOpen(false);
      setAmount('');

    } catch (error: any) {
      console.error('Error updating wallet balance:', error);
      toast({
        title: 'Error',
        description: 'Failed to update wallet balance. Please try again.',
        variant: 'destructive',
      });
      
      const permissionError = new FirestorePermissionError({
        path: userDocRef.path,
        operation: 'update',
        requestResourceData: { [fieldToUpdate]: `increment(${finalAmount})` },
      });
      errorEmitter.emit('permission-error', permissionError);

    } finally {
      setIsUpdating(false);
    }
  };

  const handleToggleVip = async () => {
    setIsVipUpdating(true);
    const userDocRef = doc(db, 'users', user.uid);
    const newVipStatus = !user.isVip;

    try {
        await updateDoc(userDocRef, { isVip: newVipStatus });
        toast({
            title: `VIP Status Updated`,
            description: `${user.username} is now ${newVipStatus ? 'a VIP' : 'no longer a VIP'}.`
        });
    } catch (error) {
        console.error('Error updating VIP status:', error);
        toast({
            title: 'Error',
            description: 'Failed to update VIP status.',
            variant: 'destructive',
        });
    } finally {
        setIsVipUpdating(false);
    }
  };

  const currentBalance = user.walletBalance;
  
  const getDialogTitle = () => {
    const actionText = actionType === 'add' ? 'Top Up' : 'Deduct from';
    return `${actionText} Wallet for ${user.username}`;
  };

  const getDialogDescription = () => {
    const actionText = actionType === 'add' ? 'Add funds to' : 'Deduct funds from';
    return `${actionText} this user's main wallet. The change is immediate.`;
  }
  
  const getLabelText = () => `Amount to ${actionType === 'add' ? 'Add' : 'Deduct'}`;

  return (
    <>
      <Card className="p-3">
         <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-primary">{user.username}</p>
                {user.isVip && (
                    <Badge className="bg-yellow-400 text-black hover:bg-yellow-500">
                        <Star className="mr-1 h-3 w-3" />
                        VIP
                    </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
             <div className="text-right">
                <p className="text-sm font-medium text-primary">
                  {user.walletBalance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} Ks
                </p>
            </div>
         </div>
         <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="space-y-1">
                <p className="text-xs font-bold text-center text-muted-foreground">Main Wallet</p>
                <div className="grid grid-cols-2 gap-1">
                    <Button size="sm" className="h-8" onClick={() => handleOpenDialog('add')}>Top Up</Button>
                    <Button size="sm" className="h-8" variant="destructive" onClick={() => handleOpenDialog('deduct')}>Deduct</Button>
                </div>
            </div>
             <div className="space-y-1">
                <p className="text-xs font-bold text-center text-muted-foreground">VIP Status</p>
                <Button 
                    size="sm" 
                    variant={user.isVip ? "secondary" : "default"} 
                    className={cn("h-8 w-full", user.isVip ? "" : "bg-yellow-500 hover:bg-yellow-600")}
                    onClick={handleToggleVip}
                    disabled={isVipUpdating}
                >
                    {isVipUpdating ? <Loader2 className="animate-spin" /> : (
                        <>
                            <Star className="mr-2 h-4 w-4" />
                            {user.isVip ? 'Remove VIP' : 'Make VIP'}
                        </>
                    )}
                </Button>
            </div>
         </div>
      </Card>
      
      {/* Main Action Dialog (Top Up / Deduct) */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{getDialogTitle()}</DialogTitle>
            <DialogDescription>
              {getDialogDescription()}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Current Balance</p>
              <p className="text-2xl font-bold">{currentBalance.toLocaleString()} Ks</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">{getLabelText()}</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g., 10000"
                disabled={isUpdating}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={isUpdating}
            >
              Cancel
            </Button>
            <Button 
                onClick={handleConfirm} 
                disabled={isUpdating || !amount}
                variant={actionType === 'deduct' ? 'destructive' : 'default'}
            >
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
