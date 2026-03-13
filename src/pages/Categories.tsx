import { Link } from "wouter";
import { useCategories } from "@/hooks/use-esnaf";
import CategoryIcon from "@/components/CategoryIcon";
import { motion } from "framer-motion";

export default function Categories() {
  const { data: categories, isLoading } = useCategories();

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Tüm Kategoriler
          </h1>
          <p className="text-lg text-muted-foreground">
            A'dan Z'ye tüm hizmet sektörlerini keşfedin ve ihtiyacınıza en uygun ustayı bulun.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories?.map((cat, idx) => (
              <Link key={cat.id} href={`/esnaflar?category=${cat.id}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  className="group bg-card p-6 rounded-2xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 hover:shadow-lg transition-all duration-300 text-center cursor-pointer h-full flex flex-col items-center justify-center gap-3"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform duration-300`}>
                    <CategoryIcon name={cat.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground">{cat.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{cat.count}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
            
            {/* Suggestion block */}
            <div className="bg-muted/50 p-6 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center gap-3 text-center col-span-2 sm:col-span-1">
              <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center border border-border">
                <span className="text-xl">?</span>
              </div>
              <div>
                <h3 className="font-semibold text-sm text-foreground">Aradığınızı bulamadınız mı?</h3>
                <button className="text-xs text-primary hover:underline mt-1">Bize Bildirin</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
