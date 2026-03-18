import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useFinanceData } from "../context/FinanceDataContext.jsx";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

// --- Arka Plan Dekorasyonu ---
const BackgroundOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-600 opacity-20 blur-3xl animate-pulse" />
    <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-blue-400 opacity-15 blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
  </div>
);

export default function LandingPage() {
  const navigate = useNavigate();
  const { setData } = useFinanceData();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const handleFile = useCallback(async (file) => {
    if (!file) return;
    
    const ext = file.name.split(".").pop().toLowerCase();
    if (!["csv", "xlsx", "xls"].includes(ext)) {
      setError("Please upload a CSV or Excel (.xlsx) file.");
      return;
    }

    setError("");
    setFileName(file.name);
    setIsUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      
      setData(res.data);
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.detail || "Upload failed. Please try again.";
      setError(msg);
    } finally {
      setIsUploading(false);
    }
  }, [navigate, setData]);

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);
  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="relative min-h-screen bg-slate-900 flex flex-col items-center justify-center px-4 overflow-hidden">
      <BackgroundOrbs />
      
      <div className="relative z-10 text-center mb-10">
        <h1 className="text-5xl font-extrabold text-white mb-4">
          AI Personal <span className="text-blue-400">Finance</span> Analyzer
        </h1>
        <p className="text-slate-300 max-w-lg mx-auto">
          Upload your bank statement and instantly understand where your money goes.
        </p>
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        <label
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`flex flex-col items-center justify-center gap-5 w-full rounded-xl border-2 border-dashed cursor-pointer transition-all p-12
            ${isDragging ? "border-blue-400 bg-blue-500/10 scale-[1.02]" : "border-slate-700 hover:border-blue-500/50"}`}
        >
          <div className="w-16 h-16 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 text-3xl">
            ⬆
          </div>
          <div className="text-center">
            {isUploading ? (
              <p className="text-blue-300 animate-pulse">Analyzing {fileName}...</p>
            ) : (
              <>
                <p className="text-white font-semibold text-lg">Drag & drop or click to upload</p>
                <p className="text-slate-400 text-sm mt-1">Supports CSV, XLSX</p>
              </>
            )}
          </div>
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
            disabled={isUploading}
          />
        </label>
        
        {error && (
          <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 text-red-300 text-sm rounded-lg text-center">
            ⚠️ {error}
          </div>
        )}
      </div>
    </div>
  );
}