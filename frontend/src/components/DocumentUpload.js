import React, { useState } from "react";
import { uploadDocument } from "../api";

const styles = {
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: "2rem",
    position: "relative",
  },
  header: { color: "#2563eb", marginBottom: "1rem" },
  button: {
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "#fff",
    border: "none",
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "1rem",
    display: "block",
  },
  greenButton: {
    position: "absolute",
    top: "1rem",
    right: "1rem",
    background: "linear-gradient(135deg, #16a34a, #15803d)",
    color: "#fff",
    border: "none",
    padding: "0.4rem 0.8rem",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

const DocumentUpload = ({ onUpload, goToViewer }) => {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    // Frontend validation for TXT/PDF
    if (!["text/plain", "application/pdf"].includes(file.type)) {
      return alert("Only TXT and PDF files are allowed");
    }

    try {
      const result = await uploadDocument(file);
      onUpload(result._id);
      alert(`Uploaded successfully: ${result.title}`);
    } catch (err) {
      alert(err.message || "Upload failed");
    }
  };

  return (
    <div style={styles.card}>
      <button style={styles.greenButton} onClick={goToViewer}>
        📑 Go to Document List
      </button>

      <h2 style={styles.header}>📤 Upload Document</h2>

      <input
        type="file"
        accept=".txt,.pdf" // ✅ accept TXT and PDF
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button style={styles.button} onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
};

export default DocumentUpload;
