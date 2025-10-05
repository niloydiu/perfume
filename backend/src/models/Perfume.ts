import mongoose, { Schema } from "mongoose";
import { IPerfume } from "../types";

const perfumeSizeSchema = new Schema({
  size: {
    type: String,
    required: true,
    enum: ["3ml", "5ml", "10ml", "15ml", "30ml", "50ml", "Full Bottle"],
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
});

const fragranceNotesSchema = new Schema({
  top: [String],
  middle: [String],
  base: [String],
});

const perfumeSchema = new Schema<IPerfume>(
  {
    name: {
      type: String,
      required: [true, "Perfume name is required"],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    gender: {
      type: String,
      required: true,
      enum: ["Men", "Women", "Unisex"],
    },
    concentration: {
      type: String,
      required: true,
      enum: ["EDP", "EDT", "Parfum", "EDC"],
    },
    category: {
      type: [String],
      default: [],
    },
    fragranceNotes: {
      type: fragranceNotesSchema,
      required: true,
    },
    sizes: {
      type: [perfumeSizeSchema],
      required: true,
      validate: {
        validator: function (v: any[]) {
          return v && v.length > 0;
        },
        message: "At least one size option is required",
      },
    },
    images: {
      type: [String],
      default: [],
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
      min: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search and filtering
perfumeSchema.index({ brand: 1, gender: 1, "fragranceNotes.top": 1 });
perfumeSchema.index({ name: "text", brand: "text", description: "text" });

export const Perfume = mongoose.model<IPerfume>("Perfume", perfumeSchema);
