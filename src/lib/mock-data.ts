export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
}

export interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
}

export interface Business {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  city: string;
  district: string;
  address: string;
  phone: string;
  image: string;
  coverImage: string;
  description: string;
  featured: boolean;
  priceRange: "₺" | "₺₺" | "₺₺₺";
  services: Service[];
  reviews: Review[];
  verified: boolean;
}

export const CATEGORIES: Category[] = [
  { id: "berber", name: "Berber & Kuaför", icon: "Scissors", count: 1245, color: "bg-blue-100 text-blue-600" },
  { id: "elektrik", name: "Elektrikçi", icon: "Zap", count: 850, color: "bg-yellow-100 text-yellow-600" },
  { id: "tesisat", name: "Tesisatçı", icon: "Wrench", count: 920, color: "bg-cyan-100 text-cyan-600" },
  { id: "tamir", name: "Oto Tamir", icon: "Car", count: 640, color: "bg-red-100 text-red-600" },
  { id: "firin", name: "Fırın & Pastane", icon: "Croissant", count: 1530, color: "bg-orange-100 text-orange-600" },
  { id: "kafe", name: "Kafe & Restoran", icon: "Coffee", count: 2100, color: "bg-rose-100 text-rose-600" },
  { id: "marangoz", name: "Marangoz", icon: "Hammer", count: 420, color: "bg-amber-100 text-amber-600" },
  { id: "temizlik", name: "Temizlik", icon: "Sparkles", count: 780, color: "bg-teal-100 text-teal-600" },
];

export const CITIES = [
  "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep"
];

export const BUSINESSES: Business[] = [
  {
    id: "1",
    name: "Ahmet Usta Sıhhi Tesisat",
    category: "Tesisatçı",
    categoryId: "tesisat",
    rating: 4.8,
    reviewCount: 124,
    city: "İstanbul",
    district: "Kadıköy",
    address: "Osmanağa Mah. Söğütlüçeşme Cad. No:45",
    phone: "0532 123 45 67",
    // Unsplash plumber/tools
    image: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?w=1200&h=400&fit=crop",
    description: "20 yıllık tecrübemizle Kadıköy ve çevresinde 7/24 sıhhi tesisat, su kaçağı tespiti ve tıkanıklık açma hizmetleri veriyoruz. Garantili işçilik ve uygun fiyat avantajıyla yanınızdayız.",
    featured: true,
    priceRange: "₺₺",
    verified: true,
    services: [
      { id: "s1", name: "Su Kaçağı Tespiti", price: "450 ₺", duration: "1 Saat" },
      { id: "s2", name: "Kombi Montajı", price: "800 ₺", duration: "2 Saat" },
      { id: "s3", name: "Petek Temizliği", price: "600 ₺", duration: "1.5 Saat" },
    ],
    reviews: [
      { id: "r1", author: "Mehmet Y.", rating: 5, date: "12 Ekim 2024", comment: "Gece yarısı su borusu patladı, Ahmet Usta yarım saatte geldi ve sorunu çözdü. Çok teşekkürler.", avatar: "https://i.pravatar.cc/150?u=mehmet" },
      { id: "r2", author: "Ayşe K.", rating: 4, date: "05 Eylül 2024", comment: "İşini temiz yapan bir usta, fiyatları da makul.", avatar: "https://i.pravatar.cc/150?u=ayse" },
    ]
  },
  {
    id: "2",
    name: "Elit Erkek Kuaförü",
    category: "Berber & Kuaför",
    categoryId: "berber",
    rating: 4.9,
    reviewCount: 342,
    city: "Ankara",
    district: "Çankaya",
    address: "Tunalı Hilmi Cad. No:82/A",
    phone: "0312 456 78 90",
    // Unsplash barber
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=400&fit=crop",
    description: "Modern saç kesimi, cilt bakımı ve damat tıraşı hizmetlerimizle Çankaya'nın en çok tercih edilen erkek kuaförüyüz. Randevu ile çalışmaktayız.",
    featured: true,
    priceRange: "₺₺₺",
    verified: true,
    services: [
      { id: "s1", name: "Saç Kesimi", price: "250 ₺", duration: "45 Dk" },
      { id: "s2", name: "Sakal Tıraşı", price: "150 ₺", duration: "30 Dk" },
      { id: "s3", name: "Cilt Bakımı", price: "350 ₺", duration: "1 Saat" },
      { id: "s4", name: "Damat Paketi", price: "1500 ₺", duration: "3 Saat" },
    ],
    reviews: [
      { id: "r1", author: "Caner T.", rating: 5, date: "20 Kasım 2024", comment: "Yıllardır tek adresim. Ortam çok nezih ve çalışanlar çok ilgili.", avatar: "https://i.pravatar.cc/150?u=caner" },
      { id: "r2", author: "Burak S.", rating: 5, date: "02 Kasım 2024", comment: "Saç kesimi harika, randevu saatlerine tam uyuluyor.", avatar: "https://i.pravatar.cc/150?u=burak" },
    ]
  },
  {
    id: "3",
    name: "Kardeşler Odun Fırını",
    category: "Fırın & Pastane",
    categoryId: "firin",
    rating: 4.7,
    reviewCount: 520,
    city: "Bursa",
    district: "Osmangazi",
    address: "Aktarhüssam Mah. Fırın Sok. No:12",
    phone: "0224 234 56 78",
    // Unsplash bakery
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200&h=400&fit=crop",
    description: "1985'ten beri hakiki odun ateşinde pişen ekmeklerimiz, simit ve poğaçalarımızla hizmetinizdeyiz. Pazar günleri özel tahinli pide çıkmaktadır.",
    featured: true,
    priceRange: "₺",
    verified: false,
    services: [
      { id: "s1", name: "Odun Ekmeği", price: "10 ₺", duration: "Hemen" },
      { id: "s2", name: "Tahinli Pide", price: "35 ₺", duration: "Hemen" },
      { id: "s3", name: "Su Böreği", price: "20 ₺", duration: "Hemen" },
    ],
    reviews: [
      { id: "r1", author: "Zeynep D.", rating: 5, date: "15 Aralık 2024", comment: "Tahinli pidesi Bursa'nın en iyisi net.", avatar: "https://i.pravatar.cc/150?u=zeynep" },
    ]
  },
  {
    id: "4",
    name: "Şimşek Oto Elektrik",
    category: "Oto Tamir",
    categoryId: "tamir",
    rating: 4.6,
    reviewCount: 89,
    city: "İzmir",
    district: "Bornova",
    address: "3. Sanayi Sitesi 401. Sokak No:22",
    phone: "0544 987 65 43",
    // Unsplash auto repair
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=1200&h=400&fit=crop",
    description: "Her marka aracın elektrik, elektronik ve beyin arızaları bilgisayarlı sistemlerle tespit edilip garantili olarak onarılır.",
    featured: false,
    priceRange: "₺₺",
    verified: true,
    services: [
      { id: "s1", name: "Akü Değişimi", price: "Sorunuz", duration: "30 Dk" },
      { id: "s2", name: "Bilgisayarlı Arıza Tespiti", price: "300 ₺", duration: "45 Dk" },
    ],
    reviews: [
      { id: "r1", author: "Hakan M.", rating: 4, date: "28 Kasım 2024", comment: "Hızlı tespit ve dürüst esnaf.", avatar: "https://i.pravatar.cc/150?u=hakan" },
    ]
  },
  {
    id: "5",
    name: "Güleryüz Temizlik Şirketi",
    category: "Temizlik",
    categoryId: "temizlik",
    rating: 4.9,
    reviewCount: 215,
    city: "Antalya",
    district: "Muratpaşa",
    address: "Şirinyalı Mah. İsmet Gökşen Cad. No:110",
    phone: "0533 444 55 66",
    // Unsplash cleaning
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=1200&h=400&fit=crop",
    description: "Ev, ofis ve inşaat sonrası profesyonel temizlik hizmetleri. Güvenilir ve deneyimli kadromuzla Antalya'nın her yerine hizmet veriyoruz.",
    featured: true,
    priceRange: "₺₺",
    verified: true,
    services: [
      { id: "s1", name: "Standart Ev Temizliği", price: "1200 ₺", duration: "1 Gün" },
      { id: "s2", name: "İnşaat Sonrası Temizlik", price: "2500 ₺", duration: "1 Gün" },
      { id: "s3", name: "Koltuk Yıkama", price: "600 ₺", duration: "2 Saat" },
    ],
    reviews: [
      { id: "r1", author: "Selin B.", rating: 5, date: "10 Ocak 2025", comment: "Evim pırıl pırıl oldu. Ekipleri çok saygılı ve işlerini severek yapıyorlar.", avatar: "https://i.pravatar.cc/150?u=selin" },
    ]
  }
];
