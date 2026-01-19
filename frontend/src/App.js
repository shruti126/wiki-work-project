import React, { useState, useEffect } from "react";
import DocumentUpload from "./components/DocumentUpload";
import DocumentViewer from "./components/DocumentViewer";

function App() {
  const [documentId, setDocumentId] = useState(null);
  const [currentPage, setCurrentPage] = useState("upload");

  // Load from localStorage
  useEffect(() => {
    const savedId = localStorage.getItem("currentDocumentId");
    const savedPage = localStorage.getItem("currentPage");

    if (savedId) setDocumentId(savedId);
    if (savedPage) setCurrentPage(savedPage);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (documentId) {
      localStorage.setItem("currentDocumentId", documentId);
    }
    localStorage.setItem("currentPage", currentPage);
  }, [documentId, currentPage]);

  // After upload
  const handleUpload = (id) => {
    setDocumentId(id);
    setCurrentPage("viewer");
  };

  // Just navigate
  const goToViewer = () => {
    setCurrentPage("viewer");
  };

  // ✅ THIS WAS MISSING
  const handleSelectDocument = (id) => {
    setDocumentId(id);
    setCurrentPage("viewer");
  };

  const handleReset = () => {
    setDocumentId(null);
    setCurrentPage("upload");
    localStorage.removeItem("currentDocumentId");
    localStorage.setItem("currentPage", "upload");
  };

  return (
    <div className="app">
      <h1 className="app-title">📚 Document Annotation Tool</h1>

      {currentPage === "upload" ? (
        <DocumentUpload onUpload={handleUpload} goToViewer={goToViewer} />
      ) : (
        <>
          <DocumentViewer
            documentId={documentId}
            onSelectDocument={handleSelectDocument}
          />

<button
      style={{
        position: "fixed",       // Fixes at top
        top: "3rem",
        right: "3rem",           // Adjust position as needed
        zIndex: 500,            // Always on top
        background: "linear-gradient(135deg, #16a34a, #15803d)",
        color: "#fff",
        border: "none",
        padding: "0.6rem 1.2rem",
        borderRadius: "8px",
        fontWeight: "600",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
      onClick={handleReset}
    >
      🔄 Upload New Document
    </button>
        </>
      )}
    </div>
  );
}

export default App;
