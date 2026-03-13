import { Link } from "wouter";
import { Star, MapPin, BadgeCheck } from "lucide-react";
import { Business } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link href={`/esnaf/${business.id}`}>
      <div className="group h-full bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col cursor-pointer">
        
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img 
            src={business.image} 
            alt={business.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {business.featured && (
              <Badge variant="default" className="bg-primary/90 backdrop-blur-md border-none shadow-sm">
                Öne Çıkan
              </Badge>
            )}
          </div>
          
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
            <Badge variant="secondary" className="bg-white/90 text-foreground backdrop-blur-md font-bold">
              {business.category}
            </Badge>
            <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg shadow-sm">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-sm font-bold text-foreground">{business.rating}</span>
              <span className="text-xs text-muted-foreground">({business.reviewCount})</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display font-bold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {business.name}
            </h3>
            {business.verified && (
              <BadgeCheck className="w-5 h-5 text-blue-500 shrink-0" />
            )}
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="text-sm line-clamp-1">{business.district}, {business.city}</span>
          </div>

          <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm font-semibold text-muted-foreground">Fiyat Aralığı</span>
            <span className="text-sm font-bold text-foreground tracking-widest">{business.priceRange}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
