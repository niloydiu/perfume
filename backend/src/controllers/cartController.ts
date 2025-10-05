import { Response } from "express";
import { Cart } from "../models/Cart";
import { Perfume } from "../models/Perfume";
import { AuthRequest } from "../middleware/auth";

export const getCart = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    let cart = await Cart.findOne({ user: req.user?.id }).populate(
      "items.perfume"
    );

    if (!cart) {
      cart = await Cart.create({ user: req.user?.id, items: [] });
    }

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const addToCart = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { perfumeId, size, quantity = 1 } = req.body;

    // Validate perfume and size
    const perfume = await Perfume.findById(perfumeId);
    if (!perfume) {
      res.status(404).json({ message: "Perfume not found" });
      return;
    }

    const sizeOption = perfume.sizes.find((s) => s.size === size);
    if (!sizeOption) {
      res.status(400).json({ message: "Invalid size selected" });
      return;
    }

    if (sizeOption.stock < quantity) {
      res.status(400).json({ message: "Insufficient stock" });
      return;
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: req.user?.id });
    if (!cart) {
      cart = await Cart.create({ user: req.user?.id, items: [] });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.perfume.toString() === perfumeId && item.size === size
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        perfume: perfumeId,
        size,
        quantity,
        price: sizeOption.price,
      });
    }

    await cart.save();
    await cart.populate("items.perfume");

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCartItem = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { itemId, quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user?.id });
    if (!cart) {
      res.status(404).json({ message: "Cart not found" });
      return;
    }

    const itemIndex = cart.items.findIndex(
      (item: any) => item._id.toString() === itemId
    );
    if (itemIndex === -1) {
      res.status(404).json({ message: "Item not found in cart" });
      return;
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    await cart.populate("items.perfume");

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromCart = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user?.id });
    if (!cart) {
      res.status(404).json({ message: "Cart not found" });
      return;
    }

    cart.items = cart.items.filter(
      (item: any) => item._id.toString() !== itemId
    );
    await cart.save();
    await cart.populate("items.perfume");

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const clearCart = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const cart = await Cart.findOne({ user: req.user?.id });
    if (!cart) {
      res.status(404).json({ message: "Cart not found" });
      return;
    }

    cart.items = [];
    await cart.save();

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
