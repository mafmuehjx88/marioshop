
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { staticImages } from '@/lib/data';

const POPUP_SEEN_KEY = 'welcomePopupSeen';

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // This effect runs only on the client-side
    const hasSeenPopup = sessionStorage.getItem(POPUP_SEEN_KEY);
    if (!hasSeenPopup) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem(POPUP_SEEN_KEY, 'true');
    setIsOpen(false);
  };

  const eventImage = staticImages['event-popup'];

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-[340px] w-[90vw] bg-card text-card-foreground p-0 rounded-lg overflow-hidden">
        <DialogHeader className="sr-only">
            <DialogTitle>Event Announcement</DialogTitle>
            <DialogDescription>Details about Event Phase 2.</DialogDescription>
        </DialogHeader>
        <button
            onClick={handleClose}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/10 hover:bg-black/20 transition-colors z-10"
        >
            <X className="h-5 w-5 text-gray-300" />
            <span className="sr-only">Close</span>
        </button>
        <div className="p-6 space-y-4 text-center">
            <h2 className="text-xl font-bold text-foreground">
                Event Phase 2
            </h2>
            <p className="text-sm text-foreground leading-relaxed">
                Event နေ့ငွေသွင်းတာမစောင့်ချင်ရင် Event နေ့မ ရောက်ခင်ထဲကကြိုထည့်ထားပါ ။ Event လာမှထ ည့်ရင်တော့စောင့်ရမှာပါ ( ငွေကြိုသွင်းထားရင်စောင့်စရာမလိုဘဲ ဘယ်ချိန်ဖြစ်ဖြစ်ထည့်လို့ရပါတယ် )
            </p>
        </div>
        {eventImage && (
            <div className="px-6 pb-6">
                <Image
                    src={eventImage.imageUrl}
                    alt={eventImage.description}
                    width={400}
                    height={500}
                    className="w-full h-auto object-cover rounded-md aspect-[4/5]"
                    data-ai-hint={eventImage.imageHint}
                />
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
