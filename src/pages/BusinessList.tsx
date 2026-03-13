import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Filter, SlidersHorizontal, Search, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useBusinesses, useCategories, useCities } from "@/hooks/use-esnaf";
import BusinessCard from "@/components/BusinessCard";
import { Button } from "@/components/ui/button";

export default function BusinessList() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCity, setSelectedCity] = useState("");

  const { data: businesses, isLoading } = useBusinesses({ 
    query, 
    category: selectedCategory, 
    city: selectedCity 
  });
  
  const { data: categories } = useCategories();
  const { data: cities } = useCities();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, update URL parameters here
  };

  return (
    <div className="pt-24 pb-20 bg-muted/20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground">
            Esnafları Keşfet
          </h1>
          <p className="text-muted-foreground mt-2">
            İhtiyacınıza uygun en iyi işletmeleri bulun ve karşılaştırın.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 shrink-0 space-y-6">
            
            {/* Search Box */}
            <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Search className="w-4 h-4 text-primary" /> Arama
              </h3>
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ne aramıştınız?" 
                    className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary outline-none"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3" />
                </div>
              </form>
            </div>

            {/* City Filter */}
            <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> Şehir
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="city" 
                    className="w-4 h-4 text-primary focus:ring-primary"
                    checked={selectedCity === ""}
                    onChange={() => setSelectedCity("")}
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">Tüm Şehirler</span>
                </label>
                {cities?.map(city => (
                  <label key={city} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="city" 
                      className="w-4 h-4 text-primary focus:ring-primary"
                      checked={selectedCity === city}
                      onChange={() => setSelectedCity(city)}
                    />
                    <span className="text-sm group-hover:text-primary transition-colors">{city}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" /> Kategoriler
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="category" 
                    className="w-4 h-4 text-primary focus:ring-primary"
                    checked={selectedCategory === ""}
                    onChange={() => setSelectedCategory("")}
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">Tüm Kategoriler</span>
                </label>
                {categories?.map(cat => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category" 
                      className="w-4 h-4 text-primary focus:ring-primary"
                      checked={selectedCategory === cat.id}
                      onChange={() => setSelectedCategory(cat.id)}
                    />
                    <span className="text-sm group-hover:text-primary transition-colors">{cat.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md">{cat.count}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">{businesses?.length || 0}</strong> sonuç bulundu
              </p>
              <Button variant="outline" size="sm" className="hidden lg:flex gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Sırala
              </Button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : businesses?.length === 0 ? (
              <div className="bg-card border border-border rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Sonuç Bulunamadı</h3>
                <p className="text-muted-foreground mb-6">Arama kriterlerinize uygun esnaf bulunamadı. Lütfen filtreleri değiştirerek tekrar deneyin.</p>
                <Button onClick={() => { setQuery(""); setSelectedCategory(""); setSelectedCity(""); }}>
                  Filtreleri Temizle
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {businesses?.map((biz, idx) => (
                  <motion.div
                    key={biz.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <BusinessCard business={biz} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
