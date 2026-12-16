import { Router } from "express";
import {
  getIncidents,
  getStats,
  createIncident,
  updateIncident,
  deleteIncident,
} from "../controllers/incidentController.js";

const router = Router();

router.get("/", getIncidents);
router.get("/stats", getStats);
router.post("/", createIncident);
router.patch("/:id", updateIncident);
router.delete("/:id", deleteIncident);

export default router;