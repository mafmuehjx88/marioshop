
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

  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-2xl font-bold">Product Management</h1>
      </div>

      {games.map((game) => {
        const gameProducts = products.filter(p => p.gameId === game.id);
        if (gameProducts.length === 0) return null;

        return (
          <Card key={game.id}>
            <CardHeader>
              <CardTitle>{game.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {gameProducts.map((product) => (
                  <ProductEditRow key={product.id} product={product} />
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  );
}
