'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function ThankYouPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-primary mb-4">Дякуємо за ваше замовлення!</h1>
      <p className="text-lg text-foreground/80">
        Ваше замовлення було успішно оформлено.
      </p>
      {orderId && (
        <p className="mt-2 text-foreground/80">
          Номер вашого замовлення: <span className="font-semibold">{orderId}</span>
        </p>
      )}
      <div className="mt-8">
        <Link href="/catalog" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold">
          Продовжити покупки
        </Link>
      </div>
    </div>
  );
}
