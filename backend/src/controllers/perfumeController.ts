import { Request, Response } from "express";
import { Perfume } from "../models/Perfume";

export const getAllPerfumes = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      brand,
      gender,
      minPrice,
      maxPrice,
      concentration,
      category,
      search,
      sort = "-createdAt",
      page = "1",
      limit = "12",
    } = req.query;

    // Build filter object
    const filter: any = {};

    if (brand) {
      filter.brand = { $in: Array.isArray(brand) ? brand : [brand] };
    }

    if (gender) {
      filter.gender = gender;
    }

    if (concentration) {
      filter.concentration = concentration;
    }

    if (category) {
      filter.category = {
        $in: Array.isArray(category) ? category : [category],
      };
    }

    // Price filter - check all sizes
    if (minPrice || maxPrice) {
      const priceFilter: any = {};
      if (minPrice) priceFilter.$gte = Number(minPrice);
      if (maxPrice) priceFilter.$lte = Number(maxPrice);
      filter["sizes.price"] = priceFilter;
    }

    // Text search
    if (search) {
      filter.$text = { $search: search as string };
    }

    // Pagination
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const perfumes = await Perfume.find(filter)
      .sort(sort as string)
      .skip(skip)
      .limit(limitNum);

    const total = await Perfume.countDocuments(filter);

    res.json({
      perfumes,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      total,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPerfumeById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const perfume = await Perfume.findById(req.params.id);

    if (!perfume) {
      res.status(404).json({ message: "Perfume not found" });
      return;
    }

    res.json(perfume);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createPerfume = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const perfume = await Perfume.create(req.body);
    res.status(201).json(perfume);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const updatePerfume = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const perfume = await Perfume.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!perfume) {
      res.status(404).json({ message: "Perfume not found" });
      return;
    }

    res.json(perfume);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const deletePerfume = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const perfume = await Perfume.findByIdAndDelete(req.params.id);

    if (!perfume) {
      res.status(404).json({ message: "Perfume not found" });
      return;
    }

    res.json({ message: "Perfume deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFeaturedPerfumes = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const perfumes = await Perfume.find({ featured: true }).limit(8);
    res.json(perfumes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
