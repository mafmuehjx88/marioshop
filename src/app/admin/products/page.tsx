
'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { games, products } from '@/lib/data';
import type { Game, Product } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import ProductEditRow from '@/components/admin/ProductEditRow';
import { ArrowLeft, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import AddProductDialog from '@/components/admin/AddProductDialog';

export default function ProductManagementPage() {
  const { isAdmin } = useAuth();
  const router = useRouter();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedGameForAdd, setSelectedGameForAdd] = useState<Game | null>(null);

  const handleOpenAddDialog = (game: Game) => {
    setSelectedGameForAdd(game);
    setIsAddDialogOpen(true);
  };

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

  const defaultTab = games[0]?.id;

  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <h1 className="text-2xl font-bold">Product Management</h1>
      </div>

      <Tabs defaultValue={defaultTab} className="w-full">
        <ScrollArea className="w-full whitespace-nowrap">
            <TabsList className="inline-flex">
                {games.map((game) => (
                    <TabsTrigger key={game.id} value={game.id}>{game.name}</TabsTrigger>
                ))}
            </TabsList>
            <ScrollBar orientation="horizontal" />
        </ScrollArea>

        {games.map((game) => {
            const gameProducts = products.filter(p => p.gameId === game.id);
            
            return (
                <TabsContent key={game.id} value={game.id} className="mt-4">
                    <Card>
                        <CardHeader className="flex-row items-center justify-between">
                            <CardTitle>{game.name} Products</CardTitle>
                            <Button size="sm" onClick={() => handleOpenAddDialog(game)}>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add New Product
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {gameProducts.length > 0 ? (
                                <div className="space-y-3">
                                    {gameProducts.map((product) => (
                                    <ProductEditRow key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-muted-foreground">
                                    <p>No products found for this game yet.</p>
                                    <p>Click "Add New Product" to get started.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
              </TabsContent>
            )
        })}
      </Tabs>

      {selectedGameForAdd && (
        <AddProductDialog 
            isOpen={isAddDialogOpen}
            setIsOpen={setIsAddDialogOpen}
            game={selectedGameForAdd}
        />
      )}
    </div>
  );
}
