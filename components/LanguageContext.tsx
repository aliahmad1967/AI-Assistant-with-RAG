"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.chat": "Chat",
    "nav.upload": "Upload",
    "home.title": "Local AI Assistant",
    "home.subtitle": "Your private AI chatbot powered by RAG. Upload documents and chat with your knowledge base - 100% offline.",
    "home.chatDesc": "Start a conversation with your AI assistant. Ask questions and get answers from your uploaded documents.",
    "home.uploadDesc": "Upload documents to build your knowledge base. Supports text files for RAG retrieval.",
    "home.powered": "Powered by Ollama",
    "chat.placeholder": "Ask a question...",
    "chat.welcome": "Welcome to Local AI Chat",
    "chat.welcomeDesc": "Upload documents first, then start asking questions about your knowledge base.",
    "chat.thinking": "Thinking...",
    "chat.error": "Sorry, I encountered an error. Please try again.",
    "upload.title": "Upload Documents",
    "upload.subtitle": "Add text content to your knowledge base. Each paragraph will be stored as a separate document.",
    "upload.label": "Document Content",
    "upload.placeholder": "Paste your document text here...",
    "upload.btn": "Upload Documents",
    "upload.uploading": "Uploading...",
    "upload.success": "Successfully uploaded",
    "upload.error": "Failed to upload documents",
    "user.you": "You",
    "user.ai": "AI",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.chat": "المحادثة",
    "nav.upload": "رفع الملفات",
    "home.title": "مساعد الذكاء الاصطناعي المحلي",
    "home.subtitle": "محادثتك الخاصة مدعومة بـ RAG. ارفع المستندات وتحدث مع قاعدة معرفتك - 100% بدون إنترنت.",
    "home.chatBtn": "افتح المحادثة",
    "home.uploadBtn": "ارفع المستندات",
    "home.chatDesc": "ابدأ محادثة مع مساعدك الذكي. اطرح الأسئلة واحصل على إجابات من مستنداتك المرفوعة.",
    "home.uploadDesc": "ارفع المستندات لبناء قاعدة معرفتك. يدعم الملفات النصية لاسترجاع RAG.",
    "home.powered": "مدعوم بـ Ollama",
    "chat.placeholder": "اسأل سؤالاً...",
    "chat.welcome": "مرحباً بك في محادثة الذكاء الاصطناعي",
    "chat.welcomeDesc": "ارفع المستندات أولاً، ثم ابدأ بسؤالك حول قاعدة معرفتك.",
    "chat.thinking": "جاري التفكير...",
    "chat.error": "عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.",
    "upload.title": "رفع المستندات",
    "upload.subtitle": "أضف محتوى نصي لقاعدة معرفتك. سيتم تخزين كل فقرة كمستند منفصل.",
    "upload.label": "محتوى المستند",
    "upload.placeholder": "الصق نص المستند هنا...",
    "upload.btn": "رفع المستندات",
    "upload.uploading": "جاري الرفع...",
    "upload.success": "تم الرفع بنجاح",
    "upload.successCount": "تم الرفع بنجاح",
    "upload.error": "فشل في رفع المستندات",
    "user.you": "أنت",
    "user.ai": "الذكاء الاصطناعي",
  },
};

const defaultContext: LanguageContextType = {
  language: "en",
  setLanguage: () => {},
  t: (key: string) => translations.en[key] || key,
};

const LanguageContext = createContext<LanguageContextType>(defaultContext);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language;
    if (saved) setLanguage(saved);
    setMounted(true);
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const contextValue = { language, setLanguage: handleSetLanguage, t };

  if (!mounted) {
    return (
      <LanguageContext.Provider value={contextValue}>
        <div dir="ltr">{children}</div>
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={contextValue}>
      <div dir={language === "ar" ? "rtl" : "ltr"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
