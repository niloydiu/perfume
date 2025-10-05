import express from "express";
import {
  getAllPerfumes,
  getPerfumeById,
  createPerfume,
  updatePerfume,
  deletePerfume,
  getFeaturedPerfumes,
} from "../controllers/perfumeController";
import { authenticate, authorize } from "../middleware/auth";

const router = express.Router();

router.get("/", getAllPerfumes);
router.get("/featured", getFeaturedPerfumes);
router.get("/:id", getPerfumeById);
router.post("/", authenticate, authorize("admin"), createPerfume);
router.put("/:id", authenticate, authorize("admin"), updatePerfume);
router.delete("/:id", authenticate, authorize("admin"), deletePerfume);

export default router;
