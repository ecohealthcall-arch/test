'use client';

import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import { Product } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { ShoppingCart, Check, ShieldCheck, Leaf, ArrowLeft, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

interface ProductViewProps {
  product: Product;
}

/** Компонент для красивого рендеринга Markdown-текста */
function MarkdownContent({ content, className = '' }: { content: string; className?: string }) {
  return (
    <div className={`product-markdown ${className}`}>
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h3 className="text-lg font-bold text-foreground mt-4 mb-2 first:mt-0">{children}</h3>
          ),
          h2: ({ children }) => (
            <h4 className="text-base font-semibold text-foreground mt-3 mb-1.5 first:mt-0">{children}</h4>
          ),
          h3: ({ children }) => (
            <h5 className="text-sm font-semibold text-foreground/80 mt-2 mb-1 first:mt-0">{children}</h5>
          ),
          p: ({ children }) => (
            <p className="text-foreground/80 leading-relaxed mb-3 last:mb-0">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="space-y-1.5 mb-3 last:mb-0">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="space-y-1.5 mb-3 last:mb-0 list-decimal list-inside">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="flex items-start gap-2.5 text-foreground/80 leading-relaxed">
              <span className="mt-[7px] w-2 h-2 rounded-full bg-primary flex-shrink-0 opacity-80" />
              <span className="flex-1">{children}</span>
            </li>
          ),
          br: () => <br />,
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-foreground/70">{children}</em>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

/** Парсим текст с дефис-списками в красивый список (для полей composition/usage/contraindications) */
function PlainTextContent({ content, className = '' }: { content: string; className?: string }) {
  // Проверяем — если есть markdown-паттерны, используем MarkdownContent
  if (content.includes('- ') || content.includes('# ') || content.includes('**')) {
    return <MarkdownContent content={content} className={className} />;
  }
  return (
    <p className={`text-foreground/80 leading-relaxed ${className}`}>{content}</p>
  );
}

export function ProductView({ product }: ProductViewProps) {
  const { addItem } = useCart();
  const { name, price, description, composition, usage, contraindications, images, category } = product;
  const imageUrl = images?.[0]?.url
    ? `${API_URL}${images[0].url}`
    : '/placeholder.svg';

  const handleAddToCart = () => {
    addItem(product);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <Link href="/catalog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="mr-2 w-4 h-4" /> Повернутися до каталогу
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Sticky Image Section */}
        <div className="lg:sticky lg:top-24 rounded-3xl overflow-hidden bg-card border border-border/50 shadow-xl shadow-primary/5 group">
          <div className="relative aspect-square w-full">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            {category && (
              <div className="absolute top-6 left-6 z-10">
                <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest bg-background/90 backdrop-blur-md rounded-full border border-border/50 shadow-sm text-foreground/80">
                  {category.name}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">{name}</h1>

          <div className="mt-6 flex items-end gap-3 border-b border-border/50 pb-6">
            <p className="text-4xl font-black text-primary">{price.toLocaleString('uk-UA')}</p>
            <p className="text-xl font-medium text-foreground/60 mb-1">₴</p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-foreground/80 bg-accent/10 px-4 py-3 rounded-lg border border-accent/20">
              <Check className="w-5 h-5 text-accent" />
              <span className="font-medium">В наявності - Відправка сьогодні</span>
            </div>

            <button
              onClick={handleAddToCart}
              className="group relative w-full flex items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-5 text-lg font-bold text-primary-foreground overflow-hidden shadow-lg shadow-primary/30 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/40 active:scale-[0.98]"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              <ShoppingCart className="w-6 h-6" />
              Додати в кошик
            </button>
          </div>

          {/* Key details inline */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="flex flex-col justify-center p-4 rounded-xl bg-card border border-border/50 shadow-sm">
              <Leaf className="w-6 h-6 text-primary mb-2" />
              <p className="font-semibold text-sm">100% Натурально</p>
              <p className="text-xs text-foreground/60 mt-1">Органічні інгредієнти</p>
            </div>
            <div className="flex flex-col justify-center p-4 rounded-xl bg-card border border-border/50 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-secondary mb-2" />
              <p className="font-semibold text-sm">Гарантія якості</p>
              <p className="text-xs text-foreground/60 mt-1">Сертифікований продукт</p>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="mt-12 space-y-6">

            {/* Опис */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold border-b border-border/50 pb-2">Опис</h2>
              <MarkdownContent content={description} />
            </div>

            {/* Склад */}
            {composition && (
              <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
                <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                  <Leaf className="w-5 h-5 text-primary" /> Склад
                </h2>
                <PlainTextContent content={composition} />
              </div>
            )}

            {/* Інструкція */}
            {usage && (
              <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
                <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                  <Check className="w-5 h-5 text-primary" /> Інструкція по застосуванню
                </h2>
                <PlainTextContent content={usage} />
              </div>
            )}

            {/* Протипоказання */}
            {contraindications && (
              <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/20 shadow-sm">
                <h2 className="text-xl font-bold text-destructive flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5" /> Протипоказання
                </h2>
                <PlainTextContent content={contraindications} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
