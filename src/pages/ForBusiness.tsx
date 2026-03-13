import { Link } from "wouter";
import { CheckCircle2, TrendingUp, Users, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ForBusiness() {
  return (
    <div className="bg-background min-h-screen">
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 origin-top-right pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-accent text-primary text-xs font-bold mb-6">Esnaflara Özel</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
                İşinizi Büyütmenin En Modern Yolu
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-lg">
                EsnafApp'te yerinizi alın, dijital dünyada görünür olun, yeni müşteriler kazanın ve gelirinizi artırın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="text-primary text-lg h-14 px-8 rounded-full">
                  Hemen Ücretsiz Başla
                </Button>
                <p className="text-sm text-primary-foreground/60 flex items-center mt-2 sm:mt-0 sm:ml-4">
                  <CheckCircle2 className="w-4 h-4 mr-1 text-accent" /> Kredi kartı gerekmez
                </p>
              </div>
            </div>
            
            <div className="hidden md:block">
              {/* Abstract dashboard illustration */}
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                  <div className="w-12 h-12 bg-accent rounded-xl" />
                  <div>
                    <div className="h-4 w-32 bg-white/20 rounded mb-2" />
                    <div className="h-3 w-20 bg-white/10 rounded" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <div className="h-3 w-16 bg-white/10 rounded mb-3" />
                    <div className="h-8 w-24 bg-white/20 rounded" />
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <div className="h-3 w-16 bg-white/10 rounded mb-3" />
                    <div className="h-8 w-24 bg-white/20 rounded" />
                  </div>
                </div>
                <div className="h-32 bg-white/5 rounded-xl flex items-end p-4 gap-2">
                  {[40, 70, 45, 90, 65, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-accent/80 rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Neden EsnafApp?</h2>
            <p className="text-muted-foreground text-lg">Geleneksel yöntemleri bırakın, dijitalleşmenin avantajlarını keşfedin.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-muted/30 p-8 rounded-3xl border border-border">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Daha Fazla Müşteri</h3>
              <p className="text-muted-foreground">Bölgenizde hizmet arayan binlerce kişiye doğrudan ulaşın. Profiliniz 7/24 çalışsın.</p>
            </div>
            
            <div className="bg-muted/30 p-8 rounded-3xl border border-border">
              <div className="w-14 h-14 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Güven İnşası</h3>
              <p className="text-muted-foreground">Müşteri yorumları ve puanlamalar ile dürüst ve kaliteli hizmetinizi kanıtlayın.</p>
            </div>

            <div className="bg-muted/30 p-8 rounded-3xl border border-border">
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Kolay Yönetim</h3>
              <p className="text-muted-foreground">Randevularınızı, hizmetlerinizi ve fiyatlarınızı tek ekrandan kolayca yönetin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-muted/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Her Bütçeye Uygun Planlar</h2>
            <p className="text-muted-foreground text-lg">İşletmenizin büyüklüğüne ve ihtiyaçlarına göre en uygun planı seçin.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Free Plan */}
            <div className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col">
              <h3 className="text-xl font-bold text-muted-foreground mb-2">Başlangıç</h3>
              <div className="mb-6">
                <span className="text-4xl font-display font-bold text-foreground">Ücretsiz</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm">Temel İşletme Profili</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm">Arama Sonuçlarında Listelenme</span>
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-5 h-5 flex items-center justify-center shrink-0">-</span>
                  <span className="text-sm line-through">Öne Çıkanlar Etiketi</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full">Ücretsiz Kayıt Ol</Button>
            </div>

            {/* Pro Plan */}
            <div className="bg-primary text-primary-foreground p-8 rounded-3xl border border-primary-border shadow-xl flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-primary px-4 py-1 rounded-full text-xs font-bold">
                En Çok Tercih Edilen
              </div>
              <h3 className="text-xl font-bold text-primary-foreground/80 mb-2">Profesyonel</h3>
              <div className="mb-6 flex items-end gap-1">
                <span className="text-4xl font-display font-bold text-white">299 ₺</span>
                <span className="text-primary-foreground/70 pb-1">/ay</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm">Gelişmiş Profil ve Fotoğraf Galerisi</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm">Kategori Aramalarında Üst Sıralar</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm">Öne Çıkanlar Rozeti</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm">Randevu Yönetim Modülü</span>
                </li>
              </ul>
              <Button className="w-full bg-white text-primary hover:bg-white/90">Hemen Başla</Button>
            </div>

            {/* Premium Plan */}
            <div className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col">
              <h3 className="text-xl font-bold text-muted-foreground mb-2">Kurumsal</h3>
              <div className="mb-6 flex items-end gap-1">
                <span className="text-4xl font-display font-bold text-foreground">599 ₺</span>
                <span className="text-muted-foreground pb-1">/ay</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm">Tüm Profesyonel Özellikler</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm">Birden Fazla Şube Yönetimi</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm">Özel Ana Sayfa Reklam Alanı</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full">İletişime Geç</Button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
