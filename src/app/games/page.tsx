
'use client';

import { games } from '@/lib/data';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function GamesPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="text-white" />
        </Button>
        <h1 className="text-2xl font-bold text-white">All Games</h1>
      </div>

      <div className="grid grid-cols-3 gap-x-4 gap-y-6">
        {games.map((game) => (
          <Link href={`/games/${game.id}`} key={game.id} className="group flex flex-col items-center gap-2 text-center">
            <div className="relative w-full overflow-hidden rounded-lg aspect-square shadow-lg transition-transform duration-300 group-hover:scale-105">
              <img
                src={game.image}
                alt={game.name}
                className="h-full w-full object-contain p-2"
                loading="eager"
              />
            </div>
            <p className="w-full truncate text-sm font-semibold text-white">
              {game.name}
            </p>
            <Button size="sm" className="h-8 w-full text-xs">
              Buy Now
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
