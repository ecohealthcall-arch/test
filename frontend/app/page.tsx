import { ProductGrid } from "@/components/product-grid";
import { Product } from '@/lib/types';
import { Award, Leaf, Truck, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

async function getPopularProducts() {
  try {
    const res = await fetch(`${API_URL}/api/products?populate[0]=images&populate[1]=category&pagination[limit]=4`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch products');
    const json = await res.json();
    if (json.data && json.data.length > 0) return json.data as Product[];
  } catch (error) {
    console.error('Error fetching products from Strapi:', error);
  }

  // Fallback so the premium design still looks good even without a database
  return [
    {
      id: 1,
      name: 'Вітамін D3 + K2 Преміум',
      slug: 'vitamin-d3-k2-premium',
      description: 'Природний комплекс для зміцнення імунітету та кісток.',
      price: 850,
      stock: 50,
      sku: 'VIT-D3K2-001',
      images: [],
      category: { id: 1, name: 'Вітаміни', slug: 'vitamins' }
    },
    {
      id: 2,
      name: 'Морський Колаген з Гіалуроновою Кислотою',
      slug: 'marine-collagen-hyaluronic',
      description: 'Підтримує молодість шкіри та здоров\'я суглобів.',
      price: 1200,
      stock: 30,
      sku: 'COL-MAR-002',
      images: [],
      category: { id: 2, name: 'Колаген', slug: 'collagen' }
    },
    {
      id: 3,
      name: 'Органічна Мака Перуанська',
      slug: 'organic-maca-powder',
      description: 'Суперфуд для енергії та гормонального балансу.',
      price: 650,
      stock: 120,
      sku: 'SUP-MAC-003',
      images: [],
      category: { id: 3, name: 'Суперфуди', slug: 'superfoods' }
    },
    {
      id: 4,
      name: 'Магній Хелат 100% Засвоєння',
      slug: 'magnesium-chelate',
      description: 'Для здорової нервової системи та гарного сну.',
      price: 540,
      stock: 200,
      sku: 'MIN-MAG-004',
      images: [],
      category: { id: 4, name: 'Мінерали', slug: 'minerals' }
    }
  ] as Product[];
}

export default async function Home() {
  const products = await getPopularProducts();

  return (
    <div className="flex flex-col gap-24 pb-20 overflow-x-hidden">
      {/* Premium Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 bg-background overflow-hidden">
          <div className="absolute -top-[30%] -right-[10%] w-[70vw] h-[70vw] rounded-full bg-primary/10 blur-[120px] mix-blend-multiply opacity-70 animate-pulse-slow" />
          <div className="absolute top-[20%] -left-[20%] w-[60vw] h-[60vw] rounded-full bg-secondary/20 blur-[100px] mix-blend-multiply opacity-60 animate-pulse-slow max-md:animate-none" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container relative z-10 px-4 md:px-6 mx-auto flex flex-col items-center text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-semibold mb-8 text-primary shadow-sm hover:bg-primary/10 transition-colors cursor-default">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Нова лінійка преміум-вітамінів вже в наявності</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-slate-900 drop-shadow-sm max-w-4xl hover:scale-[1.01] transition-transform duration-500 leading-tight">
            Ваше джерело <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-emerald-500">природної енергії</span>
          </h1>

          <p className="mt-6 md:mt-8 max-w-2xl mx-auto text-xl md:text-2xl text-slate-700 leading-relaxed font-medium">
            Відкрийте для себе силу природи з нашими якісними, екологічно чистими біодобавками для здоров'я та краси.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md">
            <Link
              href="/catalog"
              className="group relative inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-lg font-semibold text-primary-foreground bg-primary rounded-xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(34,197,94,0.5)] transition-all hover:scale-105 hover:shadow-[0_15px_50px_-10px_rgba(34,197,94,0.6)]"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              До каталогу
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border/50 pb-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Вибір наших клієнтів
            </h2>
            <p className="mt-3 text-foreground/60 text-lg">Найкращі продукти за відгуками 2024 року.</p>
          </div>
          <Link href="/catalog" className="hidden md:flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
            Всі товари <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={products} />
        <div className="mt-8 md:hidden flex justify-center">
          <Link href="/catalog" className="flex items-center text-primary font-medium border border-primary/20 px-6 py-3 rounded-xl hover:bg-primary/5 transition-colors">
            Переглянути всі товари <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Premium Advantages Section */}
      <section className="relative py-24 bg-card/50">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Безкомпромісна якість
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Ми створюємо продукти, яким можна довіряти своє здоров'я.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-card p-10 rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/20">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">100% Органіка</h3>
              <p className="text-foreground/60 leading-relaxed">Сировина вирощується без використання пестицидів у найчистіших регіонах планети.</p>
            </div>

            <div className="group bg-card p-10 rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-secondary/20">
                <ShieldCheck className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">GMP Сертифікація</h3>
              <p className="text-foreground/60 leading-relaxed">Виробництво відповідає найсуворішим міжнародним стандартам якості та безпеки.</p>
            </div>

            <div className="group bg-card p-10 rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-accent/20">
                <Truck className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Швидка доставка</h3>
              <p className="text-foreground/60 leading-relaxed">Дбайлива та оперативна доставка у спеціальній термостійкій упаковці по всій Україні.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-16">
          Відгуки покупців
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Олена П.", text: "Чудова якість та швидка доставка! Дуже задоволена вітамінами, ефект відчутний вже за тиждень.", rating: 5 },
            { name: "Максим К.", text: "Найкращий магазин добавок. Завжди знаходжу те, що потрібно, а консультанти допомагають з вибором.", rating: 5 },
            { name: "Ірина В.", text: "Беру колаген вже третій раз. Дуже подобається дизайн упаковки та сам продукт. Шкіра сяє!", rating: 4 }
          ].map((review, i) => (
            <div key={i} className="glass p-8 rounded-2xl flex flex-col justify-between hover:shadow-2xl transition-all duration-500">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className={`w-5 h-5 ${j < review.rating ? 'text-accent' : 'text-border'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-foreground/80 italic text-lg leading-relaxed mb-6">"{review.text}"</p>
              </div>
              <p className="font-semibold text-primary">{review.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
