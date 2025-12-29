
'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Order } from "@/lib/types";
import { cn } from "@/lib/utils";
import { format } from 'date-fns';

interface OrderDetailDialogProps {
  order: Order | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function OrderDetailDialog({ order, isOpen, onOpenChange }: OrderDetailDialogProps) {
  if (!order) return null;

  const statusColors: Record<Order["status"], string> = {
    Success: 'bg-green-500/20 text-green-400 border-green-500/30',
    Pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Failed: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  const formattedDate = order.createdAt ? format(order.createdAt.toDate(), 'dd MMM yyyy hh:mm a') : 'N/A';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[380px]">
        <DialogHeader>
          <DialogTitle>Order Detail – #{order.id.substring(0, 6).toUpperCase()}</DialogTitle>
          <DialogDescription>Details for your selected order.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-2">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-muted-foreground">GameID</p>
            <p className="text-sm font-semibold">{order.gameUserId} {order.gameServerId && `(${order.gameServerId})`}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-muted-foreground">Item</p>
            <p className="text-sm font-semibold">{order.itemName}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-muted-foreground">Price</p>
            <p className="text-sm font-semibold">{order.price.toLocaleString()} ကျပ်</p>
          </div>
           <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-muted-foreground">Date</p>
            <p className="text-sm font-semibold">{formattedDate}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-muted-foreground">အခြေအနေ</p>
             <Badge 
                variant="outline"
                className={cn("text-xs font-semibold", statusColors[order.status])}
            >
              {order.status === 'Success' ? 'အောင်မြင်သည်' : order.status}
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
