import UploadPanel from "@/components/UploadPanel";
import Navbar from "@/components/Navbar";

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      <UploadPanel />
    </div>
  );
}
