import ChatInterface from "@/components/ChatInterface";
import Navbar from "@/components/Navbar";

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      <ChatInterface />
    </div>
  );
}
