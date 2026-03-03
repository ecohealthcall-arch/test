'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (cartItems.length === 0 && !isLoading) {
    // Redirect to home if cart is empty and we are not in a loading state
    if (typeof window !== 'undefined') {
      router.push('/');
    }
    return null; // Render nothing while redirecting
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/orders/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerInfo, cartItems }),
      });

      if (!response.ok) {
        throw new Error('Не вдалося створити замовлення. Будь ласка, спробуйте ще раз.');
      }

      const result = await response.json();
      
      // Order successful
      clearCart();
      // Redirect to a thank you page
      router.push(`/thank-you?orderId=${result.orderId}`);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Оформлення замовлення</h1>
      <div className="bg-muted/30 p-8 rounded-lg">
        <h2 className="text-xl font-semibold mb-6">Ваші контактні дані</h2>
        <form onSubmit={handlePlaceOrder}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Ім'я</label>
              <input type="text" name="name" id="name" required className="w-full p-2 border rounded-md" onChange={handleInputChange} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <input type="email" name="email" id="email" required className="w-full p-2 border rounded-md" onChange={handleInputChange} />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1">Телефон</label>
              <input type="tel" name="phone" id="phone" required className="w-full p-2 border rounded-md" onChange={handleInputChange} />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium mb-1">Адреса доставки</label>
              <textarea name="address" id="address" required className="w-full p-2 border rounded-md" rows={3} onChange={handleInputChange}></textarea>
            </div>
          </div>
          <div className="mt-8">
            <div className="flex justify-between font-bold text-lg mb-4">
              <span>Всього до сплати:</span>
              <span>{totalPrice} ₴</span>
            </div>
            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            <button type="submit" disabled={isLoading} className="w-full bg-primary text-primary-foreground py-3 rounded-md text-lg font-semibold hover:bg-primary/90 disabled:bg-primary/50">
              {isLoading ? 'Обробка...' : 'Підтвердити замовлення'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
