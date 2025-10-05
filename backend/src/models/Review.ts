import mongoose, { Schema } from "mongoose";
import { IReview } from "../types";

const reviewSchema = new Schema<IReview>(
  {
    perfume: {
      type: Schema.Types.ObjectId,
      ref: "Perfume",
      required: true,
    } as any,
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    } as any,
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: [true, "Comment is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate reviews - one user can review a perfume only once
reviewSchema.index({ perfume: 1, user: 1 }, { unique: true });

export const Review = mongoose.model<IReview>("Review", reviewSchema);
