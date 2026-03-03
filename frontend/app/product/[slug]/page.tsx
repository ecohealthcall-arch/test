import { ProductView } from '@/components/product-view';
import { Product } from '@/lib/types';
import { notFound } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const params = new URLSearchParams();
    params.append('populate[0]', 'images');
    params.append('populate[1]', 'category');
    const res = await fetch(`${API_URL}/api/products/${slug}?${params.toString()}`, { next: { revalidate: 60 } });

    if (!res.ok) {
      return null;
    }

    const json = await res.json();
    if (!json.data) return null;

    return json.data as Product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <ProductView product={product} />
    </div>
  );
}
