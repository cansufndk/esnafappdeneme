import { useState } from "react";
import { useParams, Link } from "wouter";
import { Star, MapPin, Phone, ShieldCheck, Clock, CheckCircle2, ChevronLeft, MessageSquare, Calendar } from "lucide-react";
import { useBusiness } from "@/hooks/use-esnaf";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

export default function BusinessDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: business, isLoading } = useBusiness(id || "");
  const [activeTab, setActiveTab] = useState<"hakkinda" | "hizmetler" | "yorumlar">("hakkinda");

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-muted-foreground">Yükleniyor...</p>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center bg-muted/20">
        <h2 className="text-2xl font-bold mb-2">Esnaf Bulunamadı</h2>
        <p className="text-muted-foreground mb-6">Aradığınız işletme sistemimizde kayıtlı değil veya kaldırılmış olabilir.</p>
        <Link href="/esnaflar">
          <Button>Listeye Geri Dön</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background pb-20 min-h-screen">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 lg:h-96 w-full bg-muted">
        <img 
          src={business.coverImage} 
          alt={`${business.name} Cover`} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Back button */}
        <Link href="/esnaflar" className="absolute top-24 left-4 md:left-8 z-10">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </div>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-20 md:-mt-24 z-20">
          <div className="bg-card rounded-3xl p-6 md:p-8 shadow-xl border border-border/50 flex flex-col md:flex-row gap-8 items-start">
            
            {/* Profile Image & Quick Actions */}
            <div className="w-full md:w-auto flex flex-col items-center shrink-0">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-card shadow-lg bg-white">
                <img 
                  src={business.image} 
                  alt={business.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-6 flex flex-col w-full gap-3">
                <Button className="w-full rounded-xl" size="lg">
                  <Phone className="w-4 h-4 mr-2" /> Ara
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 rounded-xl">
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-xl">
                    <Calendar className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Info */}
            <div className="flex-1 w-full pt-2">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-sm px-3 py-1 bg-primary/10 text-primary">{business.category}</Badge>
                {business.verified && (
                  <Badge variant="success" className="text-sm px-3 py-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Onaylı Esnaf
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                {business.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm md:text-base text-muted-foreground mb-6">
                <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-600 px-2 py-1 rounded-lg font-semibold">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span>{business.rating}</span>
                  <span className="text-amber-600/70 font-normal">({business.reviewCount} Yorum)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {business.district}, {business.city}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-foreground bg-muted px-2 py-0.5 rounded-md">{business.priceRange}</span>
                  <span>Fiyat Aralığı</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-6 border-b border-border mb-6 overflow-x-auto custom-scrollbar">
                {(["hakkinda", "hizmetler", "yorumlar"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-base font-semibold capitalize transition-colors relative whitespace-nowrap ${
                      activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="active-tab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[200px]">
                <AnimatePresence mode="wait">
                  {activeTab === "hakkinda" && (
                    <motion.div
                      key="hakkinda"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Hakkımızda</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {business.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-muted/50 p-4 rounded-xl flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-sm">Açık Adres</p>
                            <p className="text-sm text-muted-foreground mt-1">{business.address}</p>
                          </div>
                        </div>
                        <div className="bg-muted/50 p-4 rounded-xl flex items-start gap-3">
                          <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-sm">Çalışma Saatleri</p>
                            <p className="text-sm text-muted-foreground mt-1">Pzt - Cmt: 09:00 - 19:00<br/>Pazar: Kapalı</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Fake Map placeholder */}
                      <div className="w-full h-48 bg-muted rounded-xl relative overflow-hidden flex items-center justify-center border border-border">
                        {/* A real app would put Google Maps/Leaflet here */}
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')]" />
                        <div className="relative z-10 flex flex-col items-center">
                          <MapPin className="w-8 h-8 text-primary mb-2" />
                          <span className="font-semibold text-sm text-foreground">Harita Görünümü</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "hizmetler" && (
                    <motion.div
                      key="hizmetler"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="grid gap-3">
                        {business.services.map((service) => (
                          <div key={service.id} className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/30 transition-colors">
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                              <div>
                                <h4 className="font-semibold text-foreground">{service.name}</h4>
                                <p className="text-sm text-muted-foreground mt-1">Ort. Süre: {service.duration}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg text-primary">{service.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "yorumlar" && (
                    <motion.div
                      key="yorumlar"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* Overall Rating */}
                      <div className="flex items-center gap-6 p-6 bg-amber-500/5 rounded-2xl border border-amber-500/20">
                        <div className="text-center shrink-0">
                          <div className="text-4xl font-display font-bold text-amber-600 mb-1">{business.rating}</div>
                          <div className="flex items-center justify-center gap-1 mb-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-4 h-4 ${s <= Math.round(business.rating) ? 'fill-amber-500 text-amber-500' : 'text-amber-200'}`} />
                            ))}
                          </div>
                          <div className="text-sm text-amber-700/70">{business.reviewCount} Değerlendirme</div>
                        </div>
                        <div className="hidden sm:block w-px h-16 bg-amber-500/20" />
                        <div className="hidden sm:block flex-1 text-sm text-amber-700/80">
                          Yorumlar sadece hizmet alan doğrulanmış müşteriler tarafından yapılabilir.
                        </div>
                        <Button variant="outline" className="border-amber-500/30 text-amber-700 hover:bg-amber-500/10">Yorum Yaz</Button>
                      </div>

                      {/* Review List */}
                      <div className="space-y-4">
                        {business.reviews.map((review) => (
                          <div key={review.id} className="p-5 rounded-2xl border border-border bg-card">
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex items-center gap-3">
                                <img src={review.avatar} alt={review.author} className="w-10 h-10 rounded-full bg-muted object-cover" />
                                <div>
                                  <h5 className="font-semibold text-sm">{review.author}</h5>
                                  <span className="text-xs text-muted-foreground">{review.date}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? 'fill-amber-500 text-amber-500' : 'text-muted'}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {review.comment}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
