import { Link } from "wouter";
import { Store, Facebook, Twitter, Instagram, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-2xl text-white">
                Esnaf<span className="text-primary">App</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-background/60">
              Mahallenizdeki en iyi esnafları keşfedin, yorumları okuyun ve güvenle hizmet alın. Yerel ekonomiye destek olun.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-6">Keşfet</h4>
            <ul className="space-y-4">
              <li><Link href="/esnaflar" className="hover:text-primary transition-colors">Tüm Esnaflar</Link></li>
              <li><Link href="/kategoriler" className="hover:text-primary transition-colors">Kategoriler</Link></li>
              <li><Link href="/isletme-icin" className="hover:text-primary transition-colors">Esnaf Kaydı</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-6">Kurumsal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Nasıl Çalışır?</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Gizlilik Politikası</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Kullanım Koşulları</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Maslak Mah. Söğütözü Cad. No:14 Sarıyer / İstanbul</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">0850 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">merhaba@esnafapp.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/40">
          <p>© {new Date().getFullYear()} EsnafApp. Tüm hakları saklıdır.</p>
          <p>Türkiye'de ❤️ ile geliştirildi.</p>
        </div>
      </div>
    </footer>
  );
}
