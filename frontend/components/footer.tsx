import Link from 'next/link';
import { Leaf, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card border-t border-border/50 pt-16 pb-8">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Leaf className="w-6 h-6 text-primary" />
              <span className="text-2xl font-extrabold tracking-tight">EcoHealth</span>
            </Link>
            <p className="text-foreground/60 leading-relaxed max-w-xs">
              Ваше надійне джерело природної енергії та довголіття. Створено з любов'ю до природи та вашого здоров'я.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Каталог</h3>
            <ul className="space-y-4">
              <li><Link href="/catalog?category=vitamins" className="text-foreground/70 hover:text-primary transition-colors">Вітаміни</Link></li>
              <li><Link href="/catalog?category=minerals" className="text-foreground/70 hover:text-primary transition-colors">Мінерали</Link></li>
              <li><Link href="/catalog?category=superfoods" className="text-foreground/70 hover:text-primary transition-colors">Суперфуди</Link></li>
              <li><Link href="/catalog?category=collagen" className="text-foreground/70 hover:text-primary transition-colors">Колаген</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Інформація</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-foreground/70 hover:text-primary transition-colors">Про компанію</Link></li>
              <li><Link href="/delivery" className="text-foreground/70 hover:text-primary transition-colors">Доставка і оплата</Link></li>
              <li><Link href="/returns" className="text-foreground/70 hover:text-primary transition-colors">Повернення товару</Link></li>
              <li><Link href="/faq" className="text-foreground/70 hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Social / Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Наші контакти</h3>
            <ul className="space-y-4 mb-6">
              <li className="text-foreground/70">тел: +38 (050) 123 45 67</li>
              <li className="text-foreground/70">email: info@ecohealth.ua</li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors group">
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors group">
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 text-center md:flex md:items-center md:justify-between">
          <p className="text-sm text-foreground/50">
            © {currentYear} EcoHealth. Всі права захищено.
          </p>
          <div className="mt-4 md:mt-0 flex items-center justify-center gap-6 text-sm text-foreground/50">
            <Link href="/privacy" className="hover:text-primary transition-colors">Політика конфіденційності</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Умови використання</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
