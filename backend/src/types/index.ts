import { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

export interface IPerfumeSize {
  size: string; // '3ml', '5ml', '10ml', '15ml', '30ml', '50ml', 'Full Bottle'
  price: number;
  stock: number;
}

export interface IFragranceNotes {
  top: string[];
  middle: string[];
  base: string[];
}

export interface IPerfume extends Document {
  name: string;
  brand: string;
  description: string;
  gender: "Men" | "Women" | "Unisex";
  concentration: "EDP" | "EDT" | "Parfum" | "EDC";
  category: string[]; // ['Summer', 'Winter', 'Casual', 'Formal']
  fragranceNotes: IFragranceNotes;
  sizes: IPerfumeSize[];
  images: string[];
  averageRating: number;
  totalReviews: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReview extends Document {
  perfume: string;
  user: string;
  rating: number; // 1-5
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICartItem {
  perfume: string;
  size: string;
  quantity: number;
  price: number;
}

export interface ICart extends Document {
  user: string;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IWishlist extends Document {
  user: string;
  perfumes: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrder extends Document {
  user: string;
  items: ICartItem[];
  totalAmount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  stripeSessionId: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  createdAt: Date;
  updatedAt: Date;
}
