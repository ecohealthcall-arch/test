'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { name, slug, price, images, category } = product;
  const imageUrl = images?.[0]?.url
    ? `${API_URL}${images[0].url}`
    : '/placeholder.svg';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <div className="group relative flex flex-col bg-card rounded-2xl border border-border/40 shadow-sm overflow-hidden hover:shadow-2xl hover:border-primary/30 transition-all duration-500">
      <Link href={`/product/${slug}`} className="flex-grow flex flex-col">
        <div className="relative aspect-square w-full overflow-hidden bg-muted/30">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          />
          {category && (
            <div className="absolute top-4 left-4 z-10 hidden md:block">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-background/80 backdrop-blur-md rounded-full border border-border/50 shadow-sm text-foreground/80">
                {category.name}
              </span>
            </div>
          )}
          {/* Overlay gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-foreground leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>
          <div className="mt-auto pt-4 flex items-center justify-between">
            <p className="text-xl font-bold text-foreground">
              {price.toLocaleString('uk-UA')} <span className="text-sm font-normal text-foreground/60">₴</span>
            </p>
          </div>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary/10 text-primary px-4 py-3 text-sm font-semibold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:-translate-y-1 active:scale-95"
        >
          <ShoppingBag className="w-4 h-4" />
          Додати в кошик
        </button>
      </div>
    </div>
  );
}
