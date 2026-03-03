'use client';

import Link from 'next/link';
import { ShoppingCart, Search, Leaf } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { useEffect, useState } from 'react';

export function Header() {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-white/10 dark:border-white/5 shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="container flex items-center justify-between px-4 md:px-6 mx-auto">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-105 group-hover:rotate-3">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            EcoHealth
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 px-6 py-2 rounded-full glass">
          <Link href="/catalog" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Каталог
          </Link>
          <Link href="/about" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Про нас
          </Link>
          <Link href="/delivery" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Доставка і оплата
          </Link>
          <Link href="/contacts" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Контакти
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-muted transition-colors text-foreground/80 hover:text-foreground">
            <Search className="h-5 w-5" />
            <span className="sr-only">Пошук</span>
          </button>

          <button
            onClick={openCart}
            className="group relative flex items-center gap-2 bg-primary/10 hover:bg-primary transition-colors hover:text-primary-foreground text-primary rounded-full px-4 py-2 font-medium"
          >
            <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
            <span className="hidden sm:inline">Кошик</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-black text-accent-foreground shadow-sm ring-2 ring-background animate-pulse-slow">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
