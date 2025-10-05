import mongoose, { Schema } from "mongoose";
import { ICart } from "../types";

const cartItemSchema = new Schema({
  perfume: {
    type: Schema.Types.ObjectId,
    ref: "Perfume",
    required: true,
  } as any,
  size: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
});

const cartSchema = new Schema<ICart>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    } as any,
    items: [cartItemSchema],
  },
  {
    timestamps: true,
  }
);

export const Cart = mongoose.model<ICart>("Cart", cartSchema);
