import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

const DEFAULT_QUOTES = [
  "Be the change you wish to see in the world.",
  "Kindness is a language which the deaf can hear and the blind can see.",
  "No act of kindness, no matter how small, is ever wasted.",
  "Throw kindness around like confetti!",
  "Light up the darkness."
];

export function QuoteMonitor() {
  const [quotes, setQuotes] = useState<string[]>(DEFAULT_QUOTES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [newQuote, setNewQuote] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  const handleAddQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (newQuote.trim()) {
      setQuotes([...quotes, newQuote.trim()]);
      setNewQuote("");
      setIsAdding(false);
    }
  };

  return (
    <div className="relative w-full max-w-lg mx-auto perspective-1000 group">
      {/* Monitor Frame */}
      <div 
        className="relative bg-gradient-to-b from-gray-700 to-gray-900 p-4 rounded-[2rem] shadow-2xl border-4 border-gray-600"
        style={{
          transform: "rotateX(5deg) curve(10px)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 0 20px rgba(0,0,0,0.8)"
        }}
      >
        {/* Screen */}
        <div className="relative h-64 bg-black rounded-xl overflow-hidden border-2 border-gray-800 shadow-inner">
          {/* Screen Glare/Reflection */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-10 rounded-t-xl" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(4px)" }}
                transition={{ duration: 0.8 }}
                className="font-playfair text-white text-xl md:text-2xl leading-relaxed drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              >
                "{quotes[currentIndex]}"
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Scanlines Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_4px,6px_100%] pointer-events-none opacity-20" />
        </div>

        {/* Stand */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-8 bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-xl" />
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-4 bg-gray-800 rounded-full shadow-xl" />
      </div>

      {/* Add Quote Controls - Appears on hover */}
      <div className="absolute -bottom-16 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        {!isAdding ? (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-colors text-sm"
          >
            <Plus size={16} /> Add Quote
          </button>
        ) : (
          <form onSubmit={handleAddQuote} className="flex gap-2 bg-black/80 p-2 rounded-lg border border-white/10">
            <input
              type="text"
              value={newQuote}
              onChange={(e) => setNewQuote(e.target.value)}
              placeholder="Enter quote..."
              className="bg-transparent border-none outline-none text-white text-sm px-2 w-48"
              autoFocus
            />
            <button type="submit" className="text-green-400 hover:text-green-300 text-sm font-bold px-2">Add</button>
            <button type="button" onClick={() => setIsAdding(false)} className="text-red-400 hover:text-red-300"><X size={16} /></button>
          </form>
        )}
      </div>
    </div>
  );
}
