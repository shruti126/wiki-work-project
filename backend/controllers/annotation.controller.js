import Annotation from "../models/Annotation.model.js";
import { io } from "../server.js";

// ➕ Add new annotation (REAL-TIME)
export const addAnnotation = async (req, res) => {
  try {
    const {
      documentId,
      user,
      startOffset,
      endOffset,
      selectedText,
      comment
    } = req.body;

    if (!documentId || !user || startOffset == null || endOffset == null) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const annotation = await Annotation.create({
      documentId,
      user,
      startOffset,
      endOffset,
      selectedText,
      comment
    });

    // 🔥 Emit real-time event to document room
    io.to(documentId.toString()).emit("annotation-added", annotation);

    res.status(201).json(annotation);

  } catch (err) {
    // Duplicate annotation error (MongoDB unique index)
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Annotation already exists for this range by this user"
      });
    }

    res.status(500).json({ error: err.message });
  }
};

// 📥 Get annotations for a document
export const getAnnotations = async (req, res) => {
  try {
    const { documentId } = req.query;

    if (!documentId) {
      return res.status(400).json({ message: "documentId is required" });
    }

    const annotations = await Annotation.find({ documentId })
      .sort({ createdAt: 1 });

    res.json(annotations);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
