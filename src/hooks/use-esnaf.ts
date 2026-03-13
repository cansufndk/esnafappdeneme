import { useQuery } from "@tanstack/react-query";
import { BUSINESSES, CATEGORIES, CITIES, type Business, type Category } from "@/lib/mock-data";

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async (): Promise<Category[]> => {
      await delay(600);
      return CATEGORIES;
    },
  });
}

export function useCities() {
  return useQuery({
    queryKey: ["cities"],
    queryFn: async (): Promise<string[]> => {
      await delay(300);
      return CITIES;
    },
  });
}

export function useFeaturedBusinesses() {
  return useQuery({
    queryKey: ["businesses", "featured"],
    queryFn: async (): Promise<Business[]> => {
      await delay(800);
      return BUSINESSES.filter(b => b.featured);
    },
  });
}

interface SearchParams {
  query?: string;
  category?: string;
  city?: string;
}

export function useBusinesses(params?: SearchParams) {
  return useQuery({
    queryKey: ["businesses", params],
    queryFn: async (): Promise<Business[]> => {
      await delay(1000);
      let results = [...BUSINESSES];
      
      if (params?.category) {
        results = results.filter(b => b.categoryId === params.category);
      }
      
      if (params?.city) {
        results = results.filter(b => b.city === params.city);
      }
      
      if (params?.query) {
        const q = params.query.toLowerCase();
        results = results.filter(b => 
          b.name.toLowerCase().includes(q) || 
          b.description.toLowerCase().includes(q)
        );
      }
      
      return results;
    },
  });
}

export function useBusiness(id: string) {
  return useQuery({
    queryKey: ["business", id],
    queryFn: async (): Promise<Business | null> => {
      await delay(700);
      return BUSINESSES.find(b => b.id === id) || null;
    },
    enabled: !!id,
  });
}
