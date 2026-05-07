import { Database, FileText, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { getKnowledgeDocuments, uploadKnowledgeDocument } from "../services/knowledgeService";

const formatSize = (size = 0) => {
  if (!size) return "0 KB";
  return `${Math.max(1, Math.round(size / 1024))} KB`;
};

const KnowledgeBase = () => {
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
  const [tags, setTags] = useState("RAG, Verified Answers");
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const loadDocuments = async () => {
      setDocuments(await getKnowledgeDocuments());
      setIsLoading(false);
    };

    loadDocuments();
  }, []);

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) return;

    setIsUploading(true);
    const document = await uploadKnowledgeDocument({ file, tags });
    setDocuments((current) => [document, ...current]);
    setFile(null);
    event.target.reset();
    setIsUploading(false);
  };

  if (isLoading) {
    return <Loader label="Loading knowledge base" />;
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleUpload} className="surface p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-primary">
              <UploadCloud className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-950">Upload document</h2>
              <p className="text-sm text-slate-500">Materials are stored for RAG-based tutor answers</p>
            </div>
          </div>

          <label className="mt-6 block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Document</span>
            <input
              className="input-field"
              type="file"
              accept=".pdf,.doc,.docx,.txt,.md"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              required
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Tags</span>
            <input
              className="input-field"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="RAG, Physics, Algebra"
            />
          </label>

          <button type="submit" className="btn-primary mt-6 w-full" disabled={isUploading}>
            <UploadCloud className="h-4 w-4" aria-hidden="true" />
            {isUploading ? "Uploading..." : "Upload for RAG"}
          </button>
        </form>

        <div className="surface overflow-hidden">
          <div className="border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-violet-100 bg-violet-50 p-3 text-violet-700">
                <Database className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-950">RAG knowledge base</h2>
                <p className="text-sm text-slate-500">
                  Uploaded files are indexed in simulation and referenced by the AI tutor.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {documents.map((document) => (
              <div key={document._id} className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-950">{document.originalName}</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {formatSize(document.size)} - {document.status || "uploaded"}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{document.ragSummary}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {document.tags?.map((tag) => (
                      <span key={tag} className="badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default KnowledgeBase;
