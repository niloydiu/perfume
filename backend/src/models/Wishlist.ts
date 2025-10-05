import mongoose, { Schema } from "mongoose";
import { IWishlist } from "../types";

const wishlistSchema = new Schema<IWishlist>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    } as any,
    perfumes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Perfume",
      } as any,
    ],
  },
  {
    timestamps: true,
  }
);

export const Wishlist = mongoose.model<IWishlist>("Wishlist", wishlistSchema);
