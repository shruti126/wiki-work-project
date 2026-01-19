import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema(
  {
    title: String,
    content: String
  },
  { timestamps: true }
);

const Document = mongoose.model("Document", DocumentSchema);

export default Document;  // ✅ default export for ES6
