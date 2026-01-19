import { Router } from "express";
import { addAnnotation, getAnnotations } from "../controllers/annotation.controller.js";

const router = Router();

router.post("/", addAnnotation);
router.get("/", getAnnotations);

export default router;
