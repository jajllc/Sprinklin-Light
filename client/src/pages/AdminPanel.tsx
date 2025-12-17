import { useState, useEffect } from "react";
import { AdminImageUpload } from "@/components/AdminImageUpload";
import { Link } from "wouter";
import { ArrowLeft, Image, Users, User, Building2, Mail, MapPin, FileText, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Registration {
  id: string;
  type: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  companyName: string | null;
  streetAddress1: string | null;
  streetAddress2: string | null;
  city: string | null;
  state: string | null;
  zipCode: string | null;
  description: string | null;
  createdAt: string;
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"registrations" | "images">("registrations");
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "personal" | "company">("all");

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await fetch("/api/registrations");
      const data = await response.json();
      setRegistrations(data);
    } catch (error) {
      console.error("Failed to fetch registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRegistrations = registrations.filter((reg) => {
    if (filter === "all") return true;
    return reg.type === filter;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-[#050510] text-white font-montserrat overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-[100px]" />
      </div>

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

      <main className="max-w-6xl mx-auto px-4 pt-24 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-500 drop-shadow-[0_0_10px_rgba(0,200,150,0.5)] mb-4">
            ADMIN DASHBOARD
          </h1>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="bg-white/5 p-1 rounded-full border border-white/10 flex">
            <button
              onClick={() => setActiveTab("registrations")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-semibold tracking-wide",
                activeTab === "registrations"
                  ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-black"
                  : "text-gray-400 hover:text-white"
              )}
              data-testid="tab-registrations"
            >
              <Users size={18} />
              Directory Data
            </button>
            <button
              onClick={() => setActiveTab("images")}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-semibold tracking-wide",
                activeTab === "images"
                  ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-black"
                  : "text-gray-400 hover:text-white"
              )}
              data-testid="tab-images"
            >
              <Image size={18} />
              Image Upload
            </button>
          </div>
        </div>

        {activeTab === "registrations" ? (
          <div>
            <div className="flex justify-center mb-6">
              <div className="bg-white/5 p-1 rounded-full border border-white/10 flex">
                {["all", "personal", "company"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type as any)}
                    className={cn(
                      "px-5 py-2 rounded-full transition-all duration-300 font-medium tracking-wide capitalize text-sm",
                      filter === type
                        ? "bg-white/20 text-white"
                        : "text-gray-400 hover:text-white"
                    )}
                    data-testid={`filter-${type}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center mb-6 text-gray-400">
              {filteredRegistrations.length} registration{filteredRegistrations.length !== 1 ? "s" : ""} found
            </div>

            {loading ? (
              <div className="text-center py-20 text-gray-400">Loading...</div>
            ) : filteredRegistrations.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">📋</div>
                <p className="text-gray-400 text-lg">No registrations yet</p>
                <p className="text-gray-500 text-sm mt-2">
                  Registrations will appear here when users submit the form
                </p>
              </motion.div>
            ) : (
              <div className="grid gap-6">
                {filteredRegistrations.map((reg, index) => (
                  <motion.div
                    key={reg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "bg-black/40 backdrop-blur-xl border rounded-2xl p-6 relative overflow-hidden",
                      reg.type === "personal"
                        ? "border-cyan-500/30"
                        : "border-purple-500/30"
                    )}
                    data-testid={`registration-card-${reg.id}`}
                  >
                    <div
                      className={cn(
                        "absolute top-0 left-0 w-full h-1 bg-gradient-to-r",
                        reg.type === "personal"
                          ? "from-cyan-500 to-blue-500"
                          : "from-purple-500 to-pink-500"
                      )}
                    />

                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "p-3 rounded-xl",
                            reg.type === "personal"
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "bg-purple-500/20 text-purple-400"
                          )}
                        >
                          {reg.type === "personal" ? (
                            <User size={24} />
                          ) : (
                            <Building2 size={24} />
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">
                            {reg.type === "personal"
                              ? `${reg.firstName} ${reg.lastName}`
                              : reg.companyName}
                          </h3>
                          <span
                            className={cn(
                              "text-xs uppercase tracking-wider font-semibold",
                              reg.type === "personal"
                                ? "text-cyan-400"
                                : "text-purple-400"
                            )}
                          >
                            {reg.type}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Calendar size={14} />
                        {formatDate(reg.createdAt)}
                      </div>
                    </div>

                    <div className="mt-4 grid md:grid-cols-2 gap-4">
                      {reg.email && (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Mail size={16} className="text-gray-500" />
                          <span>{reg.email}</span>
                        </div>
                      )}

                      {reg.type === "company" && reg.city && (
                        <div className="flex items-center gap-2 text-gray-300">
                          <MapPin size={16} className="text-gray-500" />
                          <span>
                            {[reg.streetAddress1, reg.city, reg.state, reg.zipCode]
                              .filter(Boolean)
                              .join(", ")}
                          </span>
                        </div>
                      )}

                      {reg.description && (
                        <div className="md:col-span-2 flex items-start gap-2 text-gray-300">
                          <FileText size={16} className="text-gray-500 mt-1" />
                          <span>{reg.description}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <AdminImageUpload />
        )}
      </main>
    </div>
  );
}
