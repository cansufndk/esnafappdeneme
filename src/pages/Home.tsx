import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, MapPin, ArrowRight, ShieldCheck, Users, TrendingUp, Store } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCategories, useFeaturedBusinesses } from "@/hooks/use-esnaf";
import BusinessCard from "@/components/BusinessCard";
import CategoryIcon from "@/components/CategoryIcon";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: categories, isLoading: isLoadingCategories } = useCategories();
  const { data: featured, isLoading: isLoadingFeatured } = useFeaturedBusinesses();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/esnaflar?q=${encodeURIComponent(searchQuery)}`);
    } else {
      setLocation('/esnaflar');
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.03]">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-pattern.png`} 
            alt="Background pattern" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Gradient blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
              Türkiye'nin En Büyük Esnaf Ağı
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground tracking-tight mb-6">
              Yerel Esnafınızı <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Hemen Keşfedin</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
              Mahallenizdeki en iyi ustaları, tamircileri ve işletmeleri bulun. Gerçek müşteri yorumlarını okuyun, güvenle hizmet alın.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-3xl mx-auto bg-card p-2 md:p-3 rounded-2xl md:rounded-full shadow-2xl shadow-primary/10 border border-border/50 flex flex-col md:flex-row items-center gap-2"
          >
            <form onSubmit={handleSearch} className="flex-1 flex flex-col md:flex-row w-full items-center gap-2">
              <div className="relative flex-1 w-full flex items-center bg-muted/50 rounded-xl md:rounded-l-full md:rounded-r-none px-4 py-3 h-14">
                <Search className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
                <input 
                  type="text" 
                  placeholder="Usta, kategori veya işletme adı arayın..."
                  className="bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="hidden md:block w-px h-8 bg-border shrink-0" />
              <div className="relative flex-1 w-full flex items-center bg-muted/50 rounded-xl md:rounded-none px-4 py-3 h-14">
                <MapPin className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
                <select className="bg-transparent border-none outline-none w-full text-foreground appearance-none cursor-pointer">
                  <option value="">Tüm Şehirler</option>
                  <option value="istanbul">İstanbul</option>
                  <option value="ankara">Ankara</option>
                  <option value="izmir">İzmir</option>
                </select>
              </div>
              <Button type="submit" size="lg" className="w-full md:w-auto h-14 md:rounded-r-full rounded-xl shrink-0 px-8">
                Bul
              </Button>
            </form>
          </motion.div>
          
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
            <span>Popüler aramalar:</span>
            {["Su Tesisatçısı", "Elektrikçi", "Kombi Tamiri", "Ev Temizliği"].map(term => (
              <button 
                key={term}
                onClick={() => setLocation(`/esnaflar?q=${term}`)}
                className="hover:text-primary transition-colors underline decoration-border underline-offset-4 hover:decoration-primary"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground">Hizmet Kategorileri</h2>
              <p className="mt-2 text-muted-foreground">İhtiyacınız olan hizmeti seçin</p>
            </div>
            <Link href="/kategoriler">
              <Button variant="ghost" className="hidden sm:flex group">
                Tümünü Gör <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {isLoadingCategories ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="h-32 bg-muted animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories?.slice(0, 8).map((cat, index) => (
                <Link key={cat.id} href={`/esnaflar?category=${cat.id}`}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="group bg-card p-6 rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center cursor-pointer h-full flex flex-col items-center justify-center gap-4"
                  >
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform duration-300`}>
                      <CategoryIcon name={cat.icon} className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{cat.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{cat.count}+ Esnaf</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
          
          <Button variant="outline" className="w-full mt-6 sm:hidden" onClick={() => setLocation('/kategoriler')}>
            Tüm Kategorileri Gör
          </Button>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Öne Çıkan Esnaflar</h2>
            <p className="text-muted-foreground text-lg">Müşterilerden en yüksek puanı alan, güvenilir ve onaylı yerel işletmeler.</p>
          </div>

          {isLoadingFeatured ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="h-[400px] bg-muted animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured?.slice(0, 3).map((biz, idx) => (
                <motion.div
                  key={biz.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <BusinessCard business={biz} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Button size="lg" onClick={() => setLocation('/esnaflar')} className="px-8 h-14 rounded-full text-base">
              Tüm Esnafları Keşfet
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background Decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Sistem Nasıl Çalışır?</h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">İhtiyacınız olan hizmete ulaşmak sadece 3 adım uzağınızda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary-foreground/0 via-primary-foreground/20 to-primary-foreground/0" />

            <div className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                <Search className="w-10 h-10 text-accent" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-primary font-bold flex items-center justify-center">1</div>
              </div>
              <h3 className="text-xl font-bold mb-3">İhtiyacını Ara</h3>
              <p className="text-primary-foreground/70">Aradığın hizmeti, ustayı veya sektörü yaz. Konumuna en yakın seçenekleri listele.</p>
            </div>

            <div className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                <ShieldCheck className="w-10 h-10 text-accent" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-primary font-bold flex items-center justify-center">2</div>
              </div>
              <h3 className="text-xl font-bold mb-3">Karşılaştır ve Seç</h3>
              <p className="text-primary-foreground/70">Esnafların profillerini incele, müşteri yorumlarını oku, fiyat aralıklarını karşılaştır.</p>
            </div>

            <div className="relative text-center">
              <div className="w-24 h-24 mx-auto bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                <Store className="w-10 h-10 text-accent" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-primary font-bold flex items-center justify-center">3</div>
              </div>
              <h3 className="text-xl font-bold mb-3">İletişime Geç</h3>
              <p className="text-primary-foreground/70">Seçtiğin esnafı doğrudan ara, mesaj gönder veya online randevu oluştur.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-border">
            <div className="text-center py-6 sm:py-0">
              <div className="w-12 h-12 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <Store className="w-6 h-6" />
              </div>
              <div className="text-4xl font-display font-bold text-foreground mb-2">10.000+</div>
              <div className="text-muted-foreground font-medium">Kayıtlı Esnaf</div>
            </div>
            <div className="text-center py-6 sm:py-0">
              <div className="w-12 h-12 mx-auto bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-4xl font-display font-bold text-foreground mb-2">500.000+</div>
              <div className="text-muted-foreground font-medium">Mutlu Müşteri</div>
            </div>
            <div className="text-center py-6 sm:py-0">
              <div className="w-12 h-12 mx-auto bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-4xl font-display font-bold text-foreground mb-2">81</div>
              <div className="text-muted-foreground font-medium">Şehirde Hizmet</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / For Business */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
            {/* Pattern */}
            <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            
            <div className="relative z-10 text-center md:text-left flex-1">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Esnaf mısınız?</h2>
              <p className="text-white/80 text-lg mb-8 max-w-lg">
                İşletmenizi EsnafApp'e ekleyin, dijital dünyada görünürlüğünüzü artırın ve binlerce yeni müşteriye anında ulaşın. Üstelik temel üyelik ücretsiz!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" variant="secondary" className="px-8 h-14 rounded-full text-primary" onClick={() => setLocation('/isletme-icin')}>
                  İşletmeni Ekle
                </Button>
                <Button size="lg" variant="outline" className="px-8 h-14 rounded-full text-white border-white/30 hover:bg-white/10 hover:text-white" onClick={() => setLocation('/isletme-icin')}>
                  Detaylı Bilgi
                </Button>
              </div>
            </div>
            
            <div className="relative z-10 w-full md:w-1/3 flex justify-center">
              {/* placeholder illustration block */}
              <div className="w-48 h-48 bg-white/10 backdrop-blur-md rounded-full border-8 border-white/20 flex items-center justify-center shadow-2xl">
                <Store className="w-20 h-20 text-accent" />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
