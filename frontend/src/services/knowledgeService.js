import api, { unwrap } from "./api";
import { demoDocuments } from "../data/demoData";

export const getKnowledgeDocuments = async () => {
  try {
    const data = unwrap(await api.get("/knowledge/documents"));
    return data.documents || demoDocuments;
  } catch {
    return demoDocuments;
  }
};

export const uploadKnowledgeDocument = async ({ file, tags }) => {
  try {
    const formData = new FormData();
    formData.append("document", file);
    formData.append("tags", tags || "");

    const data = unwrap(
      await api.post("/knowledge/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
    );

    return data.document;
  } catch {
    return {
      _id: `doc-local-${Date.now()}`,
      originalName: file?.name || "Uploaded document",
      fileName: file?.name || "uploaded-document",
      mimeType: file?.type || "application/octet-stream",
      size: file?.size || 0,
      status: "indexed",
      tags: tags ? tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
      ragSummary:
        "Demo RAG summary generated locally. Backend upload can be connected when the API is running.",
      createdAt: new Date().toISOString()
    };
  }
};
