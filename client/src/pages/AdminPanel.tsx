import { AdminImageUpload } from "@/components/AdminImageUpload";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function AdminPanel() {
  return (
    <div className="relative">
      {/* Navigation Back */}
      <div className="absolute top-8 left-8 z-50">
        <Link href="/">
          <button className="flex items-center gap-2 text-white/70 hover:text-white hover:scale-105 transition-all group">
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20">
              <ArrowLeft size={20} />
            </div>
            <span className="font-semibold tracking-wider">BACK TO HOME</span>
          </button>
        </Link>
      </div>

      <AdminImageUpload />
    </div>
  );
}
