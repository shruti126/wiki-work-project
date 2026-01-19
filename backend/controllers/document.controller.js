import multer from "multer";
import pdfParse from "pdf-parse";
import Document from "../models/Document.model.js";

// Multer middleware for handling file uploads
const upload = multer();
export const uploadMiddleware = upload.single("file");

// Upload a new document (supports .txt and .pdf files)
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const { mimetype, originalname, buffer } = req.file;

    let content = "";

    // Handle TXT files
    if (mimetype === "text/plain") {
      content = buffer.toString("utf-8");
    }
    // Handle PDF files
    else if (mimetype === "application/pdf") {
      const pdfData = await pdfParse(buffer);
      content = pdfData.text;
    }
    // Unsupported file type
    else {
      return res.status(400).json({
        message: "Only .txt and .pdf files are supported",
      });
    }

    // Save document to MongoDB
    const doc = await Document.create({
      title: originalname,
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
