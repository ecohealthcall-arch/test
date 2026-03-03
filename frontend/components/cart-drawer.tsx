'use client';

import { useCart } from '@/context/cart-context';
import { X, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

export function CartDrawer() {
  const { isCartOpen, closeCart, cartItems, removeItem, totalPrice, totalItems } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      />
      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-background z-50 shadow-lg transform transition-transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-muted">
            <h2 className="text-lg font-semibold">Кошик ({totalItems})</h2>
            <button onClick={closeCart} className="p-1 rounded-full hover:bg-muted">
              <X className="h-5 w-5" />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center">
              <p className="text-muted-foreground">Ваш кошик порожній</p>
              <Link href="/catalog" onClick={closeCart} className="mt-4 inline-block bg-primary text-primary-foreground px-6 py-2 rounded-md">
                До каталогу
              </Link>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-4">
              {cartItems.map(item => {
                const imageUrl = item.product.images?.[0]?.url
                  ? `${API_URL}${item.product.images[0].url}`
                  : '/placeholder.svg';

                return (
                  <div key={item.product.id} className="flex items-start gap-4 mb-4">
                    <Image src={imageUrl} alt={item.product.name} width={80} height={80} className="rounded-md object-cover" />
                    <div className="flex-grow">
                      <h3 className="font-medium">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground">Кількість: {item.quantity}</p>
                      <p className="font-semibold">{item.product.price * item.quantity} ₴</p>
                    </div>
                    <button onClick={() => removeItem(item.product.id)} className="p-1 text-muted-foreground hover:text-foreground">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="p-4 border-t border-muted">
              <div className="flex justify-between items-center font-semibold mb-4">
                <span>Всього:</span>
                <span>{totalPrice} ₴</span>
              </div>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full inline-block bg-primary text-primary-foreground py-3 rounded-md hover:bg-primary/90 text-center transition-colors"
              >
                Оформити замовлення
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
