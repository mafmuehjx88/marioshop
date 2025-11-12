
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
          <ArrowLeft />
        </Button>
        <h1 className="text-2xl font-bold">All Games</h1>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {games.map((game) => (
          <Link href={`/games/${game.id}`} key={game.id} className="group">
            <Card className="overflow-hidden bg-card p-2 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-lg">
              <div className="flex flex-col gap-2">
                <div className="relative aspect-square w-full">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="h-full w-full rounded-md object-cover"
                    loading="eager"
                  />
                </div>
                <div className="flex flex-col items-center gap-1.5">
                   <p className="w-full truncate text-center text-xs font-semibold text-foreground">
                    {game.name}
                  </p>
                  <Button size="sm" className="h-7 w-full text-xs">
                    BUY NOW
                  </Button>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
