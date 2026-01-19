import { Router } from "express";
import {
  uploadMiddleware,
  uploadDocument,
  getDocument,
  getAllDocuments   // <-- add this here
} from "../controllers/document.controller.js";

const router = Router();

router.post("/upload", uploadMiddleware, uploadDocument);
router.get("/:id", getDocument);
router.get("/", getAllDocuments);   // <-- now it will be defined

export default router;
