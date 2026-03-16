import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useFinanceData } from "../context/FinanceDataContext.jsx";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

function LandingPage() {
  const navigate = useNavigate();
  const { setData } = useFinanceData();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = async (files) => {
    const file = files?.[0];
    if (!file) return;

    setError("");
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setData(res.data);
      navigate("/dashboard");
    } catch (e) {
      const message =
        e.response?.data?.detail || "Failed to upload file. Please try again.";
      setError(message);
    } finally {
      setIsUploading(false);
    }
  };

  const onDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      handleFiles(event.dataTransfer.files);
    }
  };

  const onBrowseChange = (event) => {
    handleFiles(event.target.files);
  };

  return (
    <div className="min-h-screen bg-fintech-gradient flex items-center justify-center px-4">
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 text-center md:text-left space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-fintech-blue-100 border border-white/20">
            Modern Fintech Dashboard
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white drop-shadow-sm">
            AI Personal Finance
            <span className="block text-fintech-blue-100">Analyzer</span>
          </h1>
          <p className="text-slate-100/80 text-sm md:text-base leading-relaxed max-w-xl">
            Upload your bank statement and instantly understand where your money
            goes. Smart categorization, beautiful charts, and AI-style insights
            designed for clarity.
          </p>
          <ul className="text-slate-100/90 text-sm space-y-1">
            <li>• Automatic income and expense detection</li>
            <li>• Smart category grouping and top merchants</li>
            <li>• Clean, glassmorphism fintech dashboard</li>
          </ul>
        </div>

        <div className="flex-1">
          <div
            className={`glass-card p-8 transition-all duration-300 border-dashed ${
              isDragging ? "border-fintech-blue-200 scale-[1.02]" : "border-white/20"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(false);
            }}
            onDrop={onDrop}
          >
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="h-16 w-16 rounded-2xl bg-fintech-blue-500/20 border border-fintech-blue-300/30 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-3xl text-fintech-blue-100">⬆</span>
              </div>
              <div>
                <p className="text-white font-medium text-lg">
                  Drag &amp; drop your bank statement here
                </p>
                <p className="text-slate-100/70 text-xs mt-1">
                  or click to upload a CSV or Excel file
                </p>
              </div>
              <label className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white text-fintech-blue-700 text-sm font-semibold shadow-lg shadow-blue-500/30 cursor-pointer hover:bg-fintech-blue-50 transition-colors">
                {isUploading ? "Uploading..." : "Click to upload"}
                <input
                  type="file"
                  accept=".csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                  className="hidden"
                  onChange={onBrowseChange}
                  disabled={isUploading}
                />
              </label>
              {error && (
                <p className="text-xs text-red-300 bg-red-950/40 border border-red-500/40 rounded-full px-3 py-1 mt-2">
                  {error}
                </p>
              )}
              <p className="text-[11px] text-slate-100/50 mt-4">
                We only process data in-memory for analysis. No data is stored.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;

import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// ─── Animated dot rings for background decoration ──────────────────────────
const BackgroundOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-600 opacity-20 blur-3xl animate-pulse-slow" />
    <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-blue-400 opacity-15 blur-3xl animate-pulse-slow" style={{ animationDelay: "1.5s" }} />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-800 opacity-10 blur-3xl" />
  </div>
);

export default function LandingPage() {
  const navigate = useNavigate();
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
      const { data } = await axios.post("http://localhost:8000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // Pass analysis data through navigation state
      navigate("/dashboard", { state: { data, fileName: file.name } });
    } catch (err) {
      const msg = err.response?.data?.detail || "Upload failed. Please try again.";
      setError(msg);
    } finally {
      setIsUploading(false);
    }
  }, [navigate]);

  // Drag-and-drop handlers
  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);
  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };
  const onFileInput = (e) => handleFile(e.target.files[0]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      <BackgroundOrbs />

      {/* Header badge */}
      <div className="relative z-10 mb-6 animate-fade-in">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-blue-200 text-sm font-medium border border-blue-400/30 bg-blue-900/40 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          AI-Powered Financial Intelligence
        </span>
      </div>

      {/* Hero heading */}
      <div className="relative z-10 text-center mb-4 animate-slide-up">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          AI Personal{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">
            Finance
          </span>{" "}
          Analyzer
        </h1>
        <p className="text-lg md:text-xl text-blue-200 max-w-xl mx-auto leading-relaxed">
          Upload your bank statement and instantly understand your spending — beautiful charts, smart insights, zero effort.
        </p>
      </div>

      {/* Feature pills */}
      <div className="relative z-10 flex flex-wrap gap-3 justify-center mb-10 animate-fade-in">
        {["📊 Visual Charts", "🤖 AI Insights", "🔒 Private & Secure", "⚡ Instant Analysis"].map((f) => (
          <span key={f} className="px-4 py-1.5 rounded-full text-sm text-blue-100 border border-blue-400/20 bg-blue-900/30 backdrop-blur-sm">
            {f}
          </span>
        ))}
      </div>

      {/* Upload card */}
      <div className="relative z-10 w-full max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <div className="glass-card p-2 glow-blue">
          <label
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`flex flex-col items-center justify-center gap-5 w-full rounded-xl border-2 border-dashed cursor-pointer transition-all duration-300 py-16 px-8
              ${isDragging
                ? "border-blue-400 bg-blue-500/20 scale-[1.02]"
                : "border-blue-500/40 hover:border-blue-400/70 hover:bg-blue-500/10"
              }`}
          >
            {/* Upload icon */}
            <div className={`relative transition-transform duration-300 ${isDragging ? "scale-110" : ""}`}>
              <div className="w-20 h-20 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-400/30">
                <svg className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
              </div>
              {isDragging && (
                <div className="absolute inset-0 rounded-full bg-blue-400/20 animate-ping" />
              )}
            </div>

            <div className="text-center">
              {isUploading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
                  <p className="text-blue-200 font-medium">Analysing <span className="text-blue-300 font-semibold">{fileName}</span>…</p>
                </div>
              ) : fileName ? (
                <>
                  <p className="text-green-400 font-semibold text-lg">✓ {fileName}</p>
                  <p className="text-blue-300 text-sm mt-1">Click or drag to replace</p>
                </>
              ) : (
                <>
                  <p className="text-white font-semibold text-xl">
                    Drag &amp; drop your bank statement here
                  </p>
                  <p className="text-blue-300 text-sm mt-2">or click to browse — CSV &amp; Excel (.xlsx) supported</p>
                </>
              )}
            </div>

            <input
              id="file-upload"
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={onFileInput}
              disabled={isUploading}
            />
          </label>
        </div>

        {/* Error message */}
        {error && (
          <div className="mt-4 p-4 rounded-xl bg-red-500/20 border border-red-400/30 text-red-300 text-sm animate-fade-in">
            ⚠️ {error}
          </div>
        )}

        <p className="text-center text-blue-400/60 text-xs mt-4">
          Your data is processed locally. Nothing is stored on any server.
        </p>
      </div>

      {/* Bottom stats */}
      <div className="relative z-10 flex gap-12 mt-16 animate-fade-in">
        {[["100%", "Private"], ["Instant", "Analysis"], ["4+", "Chart Types"]].map(([val, label]) => (
          <div key={label} className="text-center">
            <div className="text-2xl font-bold text-blue-300">{val}</div>
            <div className="text-blue-400/70 text-xs mt-1">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
