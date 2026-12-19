import { Router } from "express";
import {
  getClients,
  getClient,
  createClient,
  updateClient,
  deleteClient,
} from "./clients.controller.js";
import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyToken);

router.get("/", getClients);
router.get("/:id", getClient);
router.post("/", createClient);
router.put("/:id", updateClient);
router.delete("/:id", deleteClient);

export default router;
