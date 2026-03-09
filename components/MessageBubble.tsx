import React from "react";
import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-4 ${isUser ? "flex-row-reverse" : ""} animate-fade-in`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser
            ? "bg-blue-100 dark:bg-blue-900"
            : "bg-purple-100 dark:bg-purple-900"
        }`}
      >
        {isUser ? (
          <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        ) : (
          <Bot className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        )}
      </div>

      <div
        className={`max-w-[80%] rounded-2xl px-5 py-3 ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm"
        }`}
      >
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
