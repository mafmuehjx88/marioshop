
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { staticImages } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/contexts/AuthContext';
import { Bell, FileText, ShoppingBag, Wallet } from 'lucide-react';
import ImageCarousel from '@/components/ImageCarousel';

const categoryCards = [
    {
        id: 'games',
        title: 'Game',
        description: 'ဂိမ်းပေါင်းများစွာကို ဝယ်ယူနိုင်ပါပြီ',
        image: staticImages['category-game']?.imageUrl,
        href: '/games', // Updated link to the new games page
    },
    {
        id: 'other',
        title: 'Other',
        description: 'Application နှင့် အခြားအရာများ',
        image: staticImages['category-other']?.imageUrl,
        href: '/digital-product',
    },
    {
        id: 'news',
        title: 'ဂိမ်းသတင်း',
        description: 'နောက်ဆုံးရ ဂိမ်းလောကသတင်းများ',
        image: staticImages['category-news']?.imageUrl,
        href: '#', // Will be updated later
    }
]

export default function Home() {
  const { userProfile, loading } = useAuth();

  return (
    <div className="space-y-6">
        {/* Wallet Balance Card */}
        <Card className="bg-card">
            <CardContent className="p-4">
                <div className='flex items-center justify-between'>
                    <div className='space-y-1'>
                        <p className="text-sm text-muted-foreground">လက်ကျန်ငွေ</p>
                        {loading ? (
                            <Skeleton className="h-8 w-32" />
                        ) : (
                            <p className="text-2xl font-bold text-primary">
                                {userProfile?.walletBalance.toLocaleString() ?? 0} Ks
                            </p>
                        )}
                    </div>
                    <Button asChild>
                        <Link href="/wallet">
                            <Wallet className="mr-2 h-4 w-4"/>
                            ငွေဖြည့်မည်
                        </Link>
                    </Button>
                </div>
            </CardContent>
        </Card>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
             <Button variant="secondary" className="h-14 flex-col gap-1" asChild>
                <Link href="/notifications">
                    <Bell />
                    <span>မက်ဆေ့များ</span>
                </Link>
             </Button>
             <Button variant="secondary" className="h-14 flex-col gap-1" asChild>
                <Link href="/orders">
                    <FileText />
                    <span>အော်ဒါများ</span>
                </Link>
             </Button>
        </div>
        
        {/* Info Card */}
        <Card className="bg-gradient-to-r from-primary to-blue-600">
            <CardContent className="p-4 text-center text-primary-foreground">
                <h3 className="text-lg font-bold">AT Game Store</h3>
                <p className="text-sm">ယုံကြည်စိတ်ချစွာဖြင့် 24/7 ဝန်ဆောင်မှု</p>
            </CardContent>
        </Card>

        {/* Image Carousel */}
        <ImageCarousel />
        
        {/* Category Cards */}
        <div className="grid grid-cols-3 gap-3">
            {categoryCards.map((card) => (
                 <Link href={card.href} key={card.id}>
                    <Card className="overflow-hidden border-border transition-transform hover:scale-105">
                        <div className="relative w-full aspect-square">
                           {card.image ? (
                                <img 
                                    src={card.image}
                                    alt={card.title}
                                    className="w-full h-full object-cover"
                                />
                           ) : <Skeleton className="w-full h-full" />}
                            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-2">
                                <h3 className="text-white text-sm font-bold">{card.title}</h3>
                                <p className="text-white/80 text-[10px] leading-tight">{card.description}</p>
                            </div>
                        </div>
                    </Card>
                </Link>
            ))}
        </div>
    </div>
  );
}
