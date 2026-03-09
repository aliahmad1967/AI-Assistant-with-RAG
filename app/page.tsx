"use client";

import Link from "next/link";
import { MessageSquare, Upload, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("home.title")}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {t("home.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link
            href="/chat"
            className="group p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
                <MessageSquare className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-2xl font-semibold">{t("nav.chat")}</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {t("home.chatDesc")}
            </p>
            <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium">
              {t("home.chatBtn")} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/upload"
            className="group p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl">
                <Upload className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="text-2xl font-semibold">{t("nav.upload")}</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {t("home.uploadDesc")}
            </p>
            <div className="flex items-center text-purple-600 dark:text-purple-400 font-medium">
              {t("home.uploadBtn")} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>{t("home.powered")}</p>
        </div>
      </div>
    </div>
  );
}
