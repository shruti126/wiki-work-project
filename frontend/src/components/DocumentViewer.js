import React, { useEffect, useState, useCallback } from "react";
import {
  getDocument,
  getAnnotations,
  addAnnotation,
  getAllDocuments,
} from "../api";
import AnnotationPanel from "./AnnotationPanel";
import { socket } from "../socket";

const styles = {
  layout: {
    display: "flex",
    gap: "2rem",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2rem",
  },
  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    flex: 1,
  },
  header: {
    color: "#16a34a",
    marginBottom: "1rem",
  },
  documentText: {
    background: "#f9fafb",
    padding: "1rem",
    borderRadius: "8px",
    minHeight: "150px",
    textAlign: "left",
    marginBottom: "1rem",
    whiteSpace: "pre-wrap",
  },
  button: {
    background: "linear-gradient(135deg, #16a34a, #15803d)",
    color: "#fff",
    border: "none",
    padding: "0.6rem 1.2rem",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  listCard: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginTop: "1rem",
  },
  listHeader: {
    color: "#2563eb",
    marginBottom: "1rem",
  },
  listItem: {
    padding: "0.8rem",
    borderBottom: "1px solid #e5e7eb",
    cursor: "pointer",
  },
};

const DocumentViewer = ({ documentId, onSelectDocument }) => {
  const [document, setDocument] = useState(null);
  const [annotations, setAnnotations] = useState([]);
  const [selectedText, setSelectedText] = useState("");
  const [offsets, setOffsets] = useState({ startOffset: 0, endOffset: 0 });
  const [documents, setDocuments] = useState([]);

  /* ---------- FETCH FUNCTIONS ---------- */

  const fetchDocuments = useCallback(async () => {
    const docs = await getAllDocuments();
    setDocuments(docs);
  }, []);

  const fetchDocumentAndAnnotations = useCallback(async () => {
    if (!documentId) return;

    const doc = await getDocument(documentId);
    const annos = await getAnnotations(documentId);

    setDocument(doc);
    setAnnotations(annos);
  }, [documentId]);

  /* ---------- EFFECTS ---------- */

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  useEffect(() => {
    fetchDocumentAndAnnotations();
  }, [fetchDocumentAndAnnotations]);

  useEffect(() => {
    if (!documentId) return;

    socket.emit("join-document", documentId);

    socket.on("annotation-added", (annotation) => {
      setAnnotations((prev) => {
        const exists = prev.some((a) => a._id === annotation._id);
        return exists ? prev : [...prev, annotation];
      });
    });

    return () => socket.off("annotation-added");
  }, [documentId]);

  /* ---------- ANNOTATIONS ---------- */

  const handleMouseUp = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const text = selection.toString();
    const range = selection.getRangeAt(0);

    const preRange = range.cloneRange();
    preRange.selectNodeContents(range.startContainer.ownerDocument.body);
    preRange.setEnd(range.startContainer, range.startOffset);

    const startOffset = preRange.toString().length;
    const endOffset = startOffset + text.length;

    setSelectedText(text);
    setOffsets({ startOffset, endOffset });
  };

  const handleAddAnnotation = async () => {
    if (!documentId || !selectedText) return;

    const comment = prompt("Enter annotation comment");
    if (!comment) return;

    const newAnno = {
      _id: Date.now().toString(),
      documentId,
      user: "User1",
      startOffset: offsets.startOffset,
      endOffset: offsets.endOffset,
      selectedText,
      comment,
    };

    await addAnnotation(newAnno);
    // ✅ DO NOT add locally – socket will handle it
    setSelectedText("");
  };

  /* ---------- UI ---------- */

  return (
    <div style={styles.layout}>
      <div style={styles.card}>
        <h2 style={styles.header}>📄 Document Viewer</h2>

        {!documentId ? (
          <p>Select a document from the list</p>
        ) : !document ? (
          <p>Loading document...</p>
        ) : (
          <>
            <div style={styles.documentText} onMouseUp={handleMouseUp}>
              {document.content}
            </div>

            <button style={styles.button} onClick={handleAddAnnotation}>
              ➕ Add Annotation
            </button>
          </>
        )}

        <div style={styles.listCard}>
          <h2 style={styles.listHeader}>📑 Document List</h2>
          {documents.length === 0 ? (
            <p>No documents uploaded yet</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {documents.map((doc) => (
                <li
                  key={doc._id}
                  style={styles.listItem}
                  onClick={() => onSelectDocument(doc._id)}
                >
                  {doc.title || `Document ${doc._id}`}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <AnnotationPanel annotations={annotations} />
    </div>
  );
};

export default DocumentViewer;
