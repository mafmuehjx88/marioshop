
import type { Product } from '@/lib/types';

interface ProductGridProps {
  title?: string;
  titleNumber?: number;
  products: Product[];
  onProductClick: (product: Product) => void;
  gridCols?: string;
}

export default function ProductGrid({
  title,
  titleNumber,
  products,
  onProductClick,
  gridCols = 'grid-cols-3',
}: ProductGridProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {title && (
        <div className="flex items-center gap-2">
          {titleNumber && (
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {titleNumber}
             </div>
          )}
          <h2 className="text-lg font-bold text-white">{title}</h2>
        </div>
      )}
      <div className={`grid ${gridCols} gap-3`}>
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onProductClick(product)}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-lg bg-card p-3 text-center shadow-sm transition-all hover:bg-card/80 active:scale-95"
          >
             {product.tag && (
                <div className="self-start rounded-md bg-green-600 px-1.5 py-0.5 text-xs font-semibold text-white">
                    {product.tag}
                </div>
            )}
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                width={96}
                height={96}
                className="h-24 w-24 object-contain"
              />
            )}
            <div className="flex flex-col mt-auto">
              <p className="text-sm font-semibold text-white leading-tight">
                {product.name}
              </p>
              <p className="mt-1 text-base font-bold text-white">
                {product.price.toLocaleString()} Ks
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
