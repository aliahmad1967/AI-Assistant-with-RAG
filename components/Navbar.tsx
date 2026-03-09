"use client";

import Link from "next/link";
import { MessageSquare, Upload, Home, Globe } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-white">
          <MessageSquare className="w-6 h-6 text-blue-600" />
          <span>Local AI</span>
        </Link>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
            title={language === "en" ? "العربية" : "English"}
          >
            <Globe className="w-5 h-5" />
            <span className="text-sm font-medium">{language === "en" ? "عربي" : "EN"}</span>
          </button>
          <Link
            href="/"
            className="p-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            title={t("nav.home")}
          >
            <Home className="w-5 h-5" />
          </Link>
          <Link
            href="/chat"
            className="flex items-center gap-2 px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            <span>{t("nav.chat")}</span>
          </Link>
          <Link
            href="/upload"
            className="flex items-center gap-2 px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span>{t("nav.upload")}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
