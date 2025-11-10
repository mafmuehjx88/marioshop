import { games, products } from '@/lib/data';
import type { Game, Product } from '@/lib/types';
import GameClientPage from '@/components/game/GameClientPage';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return games.map((game) => ({
    gameId: game.id,
  }));
}

interface GamePageProps {
  params: {
    gameId: string;
  }
}

export default function GamePage({ params }: GamePageProps) {
  const { gameId } = params;
  
  const game = games.find((g) => g.id === gameId);
  const gameProducts = products.filter((p) => p.gameId === gameId);

  if (!game) {
    notFound();
  }

  return <GameClientPage game={game} products={gameProducts} />;
}
