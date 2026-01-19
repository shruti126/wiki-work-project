import mongoose from "mongoose";

const AnnotationSchema = new mongoose.Schema(
  {
    documentId: { type: mongoose.Schema.Types.ObjectId, ref: "Document", index: true },
    user: String,
    startOffset: Number,
    endOffset: Number,
    selectedText: String,
    comment: String
  },
  { timestamps: true }
);

// prevent duplicate annotations for same range and user
AnnotationSchema.index({ documentId: 1, user: 1, startOffset: 1, endOffset: 1 }, { unique: true });

const Annotation = mongoose.model("Annotation", AnnotationSchema);

export default Annotation;  // ✅ default export
