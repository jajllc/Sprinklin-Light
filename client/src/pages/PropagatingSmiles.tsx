import { motion } from "framer-motion";
import { Link } from "wouter";
import plantButtonImage from "@assets/PlantButton_1765770008734.jpeg"; // Reusing placeholder for now
import { cn } from "@/lib/utils";
import { ArrowLeft, Sprout, Heart, Users } from "lucide-react";
import { PhotoGallery } from "@/components/PhotoGallery";
import { useEffect } from "react";

export default function PropagatingSmiles() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#051005] text-white font-montserrat overflow-x-hidden relative">
      {/* Background Particles/Glows (Green Theme) */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-lime-400/5 rounded-full blur-[120px]" />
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

      {/* Header Section */}
      <header className="relative pt-20 pb-12 text-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center gap-4"
        >
          {/* Logo Placeholder */}
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-black shadow-[0_0_40px_rgba(0,255,100,0.2)] p-1 mb-4 border border-green-400/30 overflow-hidden">
             <img src={plantButtonImage} alt="Propagating Smiles Logo" className="w-full h-full object-cover" />
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-lime-500 drop-shadow-[0_0_10px_rgba(0,255,0,0.3)]">
            OPERATION PROPAGATING SMILES
          </h1>
          <p className="text-sm md:text-base text-green-200/70 tracking-[0.2em] uppercase max-w-2xl px-4">
            Growing kindness in our communities like a garden of hope.
          </p>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-black/40 backdrop-blur-md border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-500/50 transition-colors">
            <Sprout className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Planting Seeds</h3>
            <p className="text-gray-400 text-sm">Small acts of kindness that grow into lasting change.</p>
          </div>
          <div className="bg-black/40 backdrop-blur-md border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-500/50 transition-colors">
            <Heart className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Nurturing Love</h3>
            <p className="text-gray-400 text-sm">Caring for our neighbors with the love of Jesus.</p>
          </div>
          <div className="bg-black/40 backdrop-blur-md border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-500/50 transition-colors">
            <Users className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Growing Together</h3>
            <p className="text-gray-400 text-sm">A community united in purpose and joy.</p>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mt-12 border-t border-green-500/20 pt-12">
          <PhotoGallery imageFolder="PropagateImages" title="Community Garden Gallery" />
        </div>
      </main>
    </div>
  );
}
