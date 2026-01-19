const API_URL = process.env.REACT_APP_API_URL; // Reads from .env

// Upload a document (TXT or PDF)
export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch(`${API_URL}/documents/upload`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(errorData?.message || "Failed to upload document");
    }

    return await res.json();
  } catch (err) {
    console.error("Upload error:", err);
    throw err;
  }
};

// Fetch all documents
export const getAllDocuments = async () => {
  try {
    const res = await fetch(`${API_URL}/documents`);
    if (!res.ok) throw new Error("Failed to fetch documents");
    return await res.json();
  } catch (err) {
    console.error("Get all documents error:", err);
    throw err;
  }
};

// Fetch a single document by ID
export const getDocument = async (id) => {
  try {
    const res = await fetch(`${API_URL}/documents/${id}`);
    if (!res.ok) throw new Error("Failed to fetch document");
    return await res.json();
  } catch (err) {
    console.error("Get document error:", err);
    throw err;
  }
};

// Fetch annotations by document ID
export const getAnnotations = async (documentId) => {
  try {
    const res = await fetch(`${API_URL}/annotations?documentId=${documentId}`);
    if (!res.ok) throw new Error("Failed to fetch annotations");
    return await res.json();
  } catch (err) {
    console.error("Get annotations error:", err);
    throw err;
  }
};

// Add a new annotation
export const addAnnotation = async (annotation) => {
  try {
    const res = await fetch(`${API_URL}/annotations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(annotation),
    });
    if (!res.ok) throw new Error("Failed to add annotation");
    return await res.json();
  } catch (err) {
    console.error("Add annotation error:", err);
    throw err;
  }
};
