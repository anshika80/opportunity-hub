import { Router } from "express";
import {
  createOpportunity,
  getOpportunities,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity,
} from "../controllers/opportunityController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getOpportunities);
router.post("/", protect, createOpportunity);
router.get("/:id", protect, getOpportunityById);
router.put("/:id", protect, updateOpportunity);
router.delete("/:id", protect, deleteOpportunity);

export default router;