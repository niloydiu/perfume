export interface PerfumeSize {
  size: string;
  price: number;
  stock: number;
}

export interface FragranceNotes {
  top: string[];
  middle: string[];
  base: string[];
}

export interface Perfume {
  _id: string;
  name: string;
  brand: string;
  description: string;
  gender: "Men" | "Women" | "Unisex";
  concentration: "EDP" | "EDT" | "Parfum" | "EDC";
  category: string[];
  fragranceNotes: FragranceNotes;
  sizes: PerfumeSize[];
  images: string[];
  averageRating: number;
  totalReviews: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id: string;
  perfume: string;
  user: {
    _id: string;
    name: string;
  };
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CartItem {
  _id?: string;
  perfume: Perfume;
  size: string;
  quantity: number;
  price: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  token?: string;
}

export interface FilterOptions {
  brand?: string[];
  gender?: string;
  minPrice?: number;
  maxPrice?: number;
  concentration?: string;
  category?: string[];
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pages: number;
  total: number;
}
