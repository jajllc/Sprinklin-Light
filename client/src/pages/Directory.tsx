import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, User, Building2, Send, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type FormType = "personal" | "company";

export default function Directory() {
  const [formType, setFormType] = useState<FormType>("personal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const data: any = {
        type: formType,
      };

      formData.forEach((value, key) => {
        data[key] = value;
      });

      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSubmitting(false);
      window.scrollTo(0, 0);
      toast({
        title: "Success!",
        description: "Information has been added to the directory.",
        variant: "default",
      });
      
      formRef.current?.reset();
    } catch (error) {
      setIsSubmitting(false);
      toast({
        title: "Error",
        description: "Failed to submit registration. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#050510] text-white font-montserrat overflow-x-hidden relative">
      {/* Background Particles/Glows (Same as SmileBox) */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-400/5 rounded-full blur-[120px]" />
      </div>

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

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 pt-24 pb-20 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 drop-shadow-[0_0_10px_rgba(0,100,255,0.5)] mb-4">
            DIRECTORY REGISTRATION
          </h1>
          <p className="text-gray-400 tracking-widest uppercase">
            Join our worldwide community of Globe Changers
          </p>
        </motion.div>

        {/* Type Switcher */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/5 p-1 rounded-full border border-white/10 flex relative">
            <button
              onClick={() => setFormType("personal")}
              className={cn(
                "flex items-center gap-2 px-8 py-3 rounded-full transition-all duration-300 font-semibold tracking-wide z-10",
                formType === "personal" 
                  ? "text-black bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]" 
                  : "text-gray-400 hover:text-white"
              )}
            >
              <User size={18} />
              Personal
            </button>
            <button
              onClick={() => setFormType("company")}
              className={cn(
                "flex items-center gap-2 px-8 py-3 rounded-full transition-all duration-300 font-semibold tracking-wide z-10",
                formType === "company" 
                  ? "text-black bg-gradient-to-r from-purple-400 to-pink-500 shadow-[0_0_20px_rgba(192,38,211,0.5)]" 
                  : "text-gray-400 hover:text-white"
              )}
            >
              <Building2 size={18} />
              Company
            </button>
          </div>
        </div>

        {/* Form Container */}
        <motion.div
          key={formType}
          initial={{ opacity: 0, x: formType === "personal" ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          {/* Decorative Borders */}
          <div className={cn(
            "absolute top-0 left-0 w-full h-1 bg-gradient-to-r",
            formType === "personal" ? "from-cyan-500 to-blue-500" : "from-purple-500 to-pink-500"
          )} />
          
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            
            {formType === "personal" ? (
              // Personal Form
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-cyan-300 tracking-wider font-semibold ml-1">FIRST NAME</label>
                    <input 
                      required
                      name="firstName"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-cyan-300 tracking-wider font-semibold ml-1">LAST NAME</label>
                    <input 
                      required
                      name="lastName"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-cyan-300 tracking-wider font-semibold ml-1">PREFERRED EMAIL</label>
                  <input 
                    required
                    name="email"
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                    placeholder="name@example.com"
                  />
                </div>
              </div>
            ) : (
              // Company Form
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">COMPANY NAME</label>
                  <input 
                    required
                    name="companyName"
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                    placeholder="Enter company name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">STREET ADDRESS 1</label>
                  <input 
                    required
                    name="streetAddress1"
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                    placeholder="123 Business Rd"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">STREET ADDRESS 2</label>
                  <input 
                    name="streetAddress2"
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                    placeholder="Suite, Unit, Floor (Optional)"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">CITY</label>
                    <input 
                      required
                      name="city"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      placeholder="City"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">STATE</label>
                    <input 
                      required
                      name="state"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      placeholder="State"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">ZIP CODE</label>
                    <input 
                      required
                      name="zipCode"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                      placeholder="Zip Code"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-purple-300 tracking-wider font-semibold ml-1">BUSINESS SUMMARY</label>
                  <textarea 
                    required
                    name="description"
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder:text-white/20 resize-none"
                    placeholder="What do you offer? Any special instructions?"
                  />
                </div>
              </div>
            )}

            <div className="pt-6 flex justify-end">
              <button
                disabled={isSubmitting}
                className={cn(
                  "flex items-center gap-2 px-8 py-4 rounded-xl font-bold tracking-wider transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed",
                  formType === "personal"
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-cyan-500/25"
                    : "bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:shadow-purple-500/25"
                )}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">Processing...</span>
                ) : (
                  <>
                    SUBMIT REGISTRATION
                    <Send size={18} />
                  </>
                )}
              </button>
            </div>

          </form>
        </motion.div>
      </main>
    </div>
  );
}
