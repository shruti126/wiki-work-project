import React from "react";

const styles = {
  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.2s ease",
  },
  header: {
    color: "#9333ea",
    marginBottom: "1rem",
  },
  muted: {
    color: "#6b7280",
    fontSize: "0.9rem",
  },
  item: {
    background: "#f3f4f6",
    padding: "0.8rem",
    marginBottom: "0.6rem",
    borderRadius: "8px",
    borderLeft: "4px solid #9333ea",
  },
  strong: {
    color: "#111827",
  },
  selectedText: {
    fontStyle: "italic",
    color: "#2563eb",
    margin: "0.3rem 0",
  },
};

const AnnotationPanel = ({ annotations }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.header}>📝 Annotations</h3>

      {annotations.length === 0 && (
        <p style={styles.muted}>No annotations yet</p>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {annotations.map((anno) => (
          <li key={anno._id} style={styles.item}>
            <strong style={styles.strong}>{anno.user}</strong>
            <div style={styles.selectedText}>"{anno.selectedText}"</div>
            <div>{anno.comment}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AnnotationPanel;
