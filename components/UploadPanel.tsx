"use client";

import React, { useState } from "react";
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function UploadPanel() {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setStatus("idle");
    setMessage("");

    try {
      const documents = text
        .split(/\n\n+/)
        .filter((chunk) => chunk.trim())
        .map((chunk, index) => ({
          id: `doc-${Date.now()}-${index}`,
          content: chunk.trim(),
          metadata: { source: "text-input" },
        }));

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documents }),
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setStatus("success");
      setMessage(`${t("upload.success")} (${data.count})`);
      setText("");
    } catch (error) {
      console.error("Upload error:", error);
      setStatus("error");
      setMessage(t("upload.error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Upload className="w-7 h-7 text-purple-600" />
            {t("upload.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            {t("upload.subtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              <FileText className="w-4 h-4 inline mr-2" />
              {t("upload.label")}
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t("upload.placeholder")}
              rows={10}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>

          {status !== "idle" && (
            <div
              className={`flex items-center gap-2 p-4 rounded-xl ${
                status === "success"
                  ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300"
                  : "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300"
              }`}
            >
              {status === "success" ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <span>{message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!text.trim() || isLoading}
            className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {t("upload.uploading")}
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                {t("upload.btn")}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
