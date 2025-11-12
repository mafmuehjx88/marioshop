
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

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {games.map((game) => (
          <Link href={`/games/${game.id}`} key={game.id} className="group">
            <Card className="overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:shadow-lg">
              <CardContent className="p-0">
                <div className="relative aspect-[4/5] w-full">
                  <img
                    src={game.image}
                    alt={game.name}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-3">
                    <h3 className="font-bold text-white shadow-black text-shadow-lg">
                      {game.name}
                    </h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
