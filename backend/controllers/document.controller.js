import multer from "multer";
import Document from "../models/Document.model.js";

// Multer middleware for handling file uploads
const upload = multer();
export const uploadMiddleware = upload.single("file");

// Upload a new document (only .txt files allowed)
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Only allow TXT files
    if (req.file.mimetype !== "text/plain") {
      return res.status(400).json({
        message: "Only .txt files are supported",
      });
    }

    const content = req.file.buffer.toString("utf-8");

    const doc = await Document.create({
      title: req.file.originalname,
      content,
    });

    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single document by ID
export const getDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    res.json(doc);
  } catch (err) {
    res.status(404).json({ message: "Document not found" });
  }
};

// Get all documents
export const getAllDocuments = async (req, res) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
