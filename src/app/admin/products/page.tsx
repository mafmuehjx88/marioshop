
'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { games, products } from '@/lib/data';
import type { Game, Product } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import ProductEditRow from '@/components/admin/ProductEditRow';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ProductManagementPage() {
  const { isAdmin } = useAuth();
  const router = useRouter();

  if (!isAdmin) {
    return (
        <Alert variant="destructive">
            <AlertTitle>Access Denied</AlertTitle>
            <AlertDescription>
            You do not have permission to view this page.
            </AlertDescription>
        </Alert>
    );
  }

  // Find the first game that has products to set as default tab
  const defaultTab = games.find(game => products.some(p => p.gameId === game.id))?.id || games[0]?.id;

  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-2xl font-bold">Product Management</h1>
      </div>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
            {games.map((game) => {
                 const hasProducts = products.some(p => p.gameId === game.id);
                 if (!hasProducts) return null;
                 return (
                    <TabsTrigger key={game.id} value={game.id}>{game.name}</TabsTrigger>
                 )
            })}
        </TabsList>

        {games.map((game) => {
            const gameProducts = products.filter(p => p.gameId === game.id);
            if (gameProducts.length === 0) return null;

            return (
                <TabsContent key={game.id} value={game.id}>
                    <Card>
                        <CardHeader>
                            <CardTitle>{game.name} Products</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <div className="space-y-3">
                            {gameProducts.map((product) => (
                            <ProductEditRow key={product.id} product={product} />
                            ))}
                        </div>
                        </CardContent>
                    </Card>
              </TabsContent>
            )
        })}
      </Tabs>
    </div>
  );
}
