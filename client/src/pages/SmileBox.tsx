import { motion } from "framer-motion";
import { Link } from "wouter";
import smileBoxImage from "@assets/SmileBoxImage_1765770008734.png";
import { cn } from "@/lib/utils";
import { Gift, Heart, Calendar, HelpCircle, ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { PhotoGallery } from "@/components/PhotoGallery";

export default function SmileBox() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#050510] text-white font-montserrat overflow-x-hidden relative">
      {/* Background Particles/Glows */}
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

      {/* Header Section */}
      <header className="relative pt-20 pb-12 text-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center gap-4"
        >
          {/* Logo Placeholder - using the image provided */}
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-black shadow-[0_0_40px_rgba(255,255,0,0.3)] p-4 mb-4 border border-yellow-400/30">
             <img src={smileBoxImage} alt="Smile Box Logo" className="w-full h-full object-contain" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 drop-shadow-[0_0_10px_rgba(0,100,255,0.5)]">
            SMILE BOX
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-yellow-400 tracking-widest uppercase mt-2 drop-shadow-[0_0_5px_rgba(255,255,0,0.5)]">
            Operation Smile Box
          </h2>
          <p className="text-sm md:text-base text-gray-400 tracking-[0.2em] uppercase">
            A Project of Globe Changers Kidz
          </p>
        </motion.div>
      </header>

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto px-4 pb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          
          {/* Card 1: Our Story - Cyan/Pink/Red Glow */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="relative h-full bg-black/80 backdrop-blur-xl border border-pink-500/50 rounded-2xl p-8 shadow-[0_0_20px_rgba(236,72,153,0.15)] group-hover:shadow-[0_0_40px_rgba(236,72,153,0.3)] transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <Gift className="text-pink-400 w-8 h-8" />
                <h3 className="text-2xl font-bold text-white tracking-wide">OUR STORY</h3>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base font-light">
                <p>
                  <strong className="text-pink-300">Founded February 2025 by 8-year-old Zoei.</strong> It all began when the GLOBE CHANGERS KIDZ delivered cookies & goodies to local community heroes and nursing homes in Fishers, Indiana.
                </p>
                <p>
                  During that time, Zoei Richter had a big idea — what if we could create <span className="text-white font-medium italic">SMILE’S-in-a-Box experiences</span>, and give them out <strong className="text-cyan-300">JUST BECAUSE!</strong> Not for a birthday or holiday but for no reason whatsoever!
                </p>
                <p>
                  Sparking SMILES, JUST BECAUSE! Just like we can SMILE everyday because of JESUS! That simple truth inspired the birth of Operation SMILE BOX.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Our Mission - Yellow/Blue Glow */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="relative h-full bg-black/80 backdrop-blur-xl border border-yellow-400/50 rounded-2xl p-8 shadow-[0_0_20px_rgba(250,204,21,0.15)] group-hover:shadow-[0_0_40px_rgba(250,204,21,0.3)] transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="text-yellow-400 w-8 h-8" />
                <h3 className="text-2xl font-bold text-white tracking-wide">OUR MISSION</h3>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base font-light">
                <p className="text-lg italic text-white/90">
                  "To spread joy, kindness, and hope — one box at a time — by delivering “Random Smiles” to people of all ages and walks of life, just like Jesus did."
                </p>
                <div className="pt-4 border-t border-white/10 mt-4">
                  <h4 className="text-yellow-300 font-bold mb-2">WHAT'S A SMILE BOX?</h4>
                  <p>
                    A carefully curated gift box filled with thoughtful treasures, uplifting messages, and items meant to bring joy. Each box reminds the receiver that they are <span className="text-blue-300">loved, seen, and never forgotten.</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400">★</span> 
                      <span><strong className="text-white">Adult SMILE BOX:</strong> Small fun gifts & gift cards.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400">★</span> 
                      <span><strong className="text-white">Kidz SMILE BOX:</strong> Toys, clothes, books & art supplies packed in a BIG MOVING BOX.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Timeline Overview - Yellow/Gold Glow */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-orange-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="relative h-full bg-black/80 backdrop-blur-xl border border-yellow-600/50 rounded-2xl p-8 shadow-[0_0_20px_rgba(234,179,8,0.15)] group-hover:shadow-[0_0_40px_rgba(234,179,8,0.3)] transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="text-yellow-500 w-8 h-8" />
                <h3 className="text-2xl font-bold text-white tracking-wide">TIMELINE OVERVIEW</h3>
              </div>
              
              <div className="relative border-l-2 border-yellow-500/30 pl-6 space-y-6 py-2 ml-2">
                {/* Timeline Item 1 */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
                  <h4 className="text-yellow-400 font-bold">Dec 2024 - The Spark</h4>
                  <p className="text-sm text-gray-400">Zoei dreamed of spreading "Random Smiles". The idea for Operation SMILE BOX was born.</p>
                </div>
                
                {/* Timeline Item 2 */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
                  <h4 className="text-yellow-400 font-bold">Feb 2025 - Official Launch</h4>
                  <p className="text-sm text-gray-400">First "BIG KID (adult) SMILE BOXES" launched.</p>
                </div>

                {/* Timeline Item 3 */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
                  <h4 className="text-yellow-400 font-bold">May 2025 - Pre-Launch KIDZ</h4>
                  <p className="text-sm text-gray-400">5 kids in need surprised with BIG BOXES full of toys and clothes.</p>
                </div>

                {/* Timeline Item 4 */}
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
                  <h4 className="text-yellow-400 font-bold">Aug-Nov 2025 - Expansion</h4>
                  <p className="text-sm text-gray-400">Goal exceeded! 36+ SMILE BOXES delivered to Foster care ministry and kids facing challenges.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Q&A - Purple/Yellow Glow */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-yellow-400 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="relative h-full bg-black/80 backdrop-blur-xl border border-purple-500/50 rounded-2xl p-8 shadow-[0_0_20px_rgba(168,85,247,0.15)] group-hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="text-purple-400 w-8 h-8" />
                <h3 className="text-2xl font-bold text-white tracking-wide">Q & A</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-yellow-300 font-bold text-sm mb-1">Q: What is a SMILE BOX?</h4>
                  <p className="text-gray-300 text-sm">
                    A: Things that make you smile, stuffed in a box. When opened, JESUS & SMILES jump out! <span className="italic text-purple-300">~ Dare you not to SMILE!</span>
                  </p>
                </div>

                <div>
                  <h4 className="text-yellow-300 font-bold text-sm mb-1">Q: What are the contents?</h4>
                  <p className="text-gray-300 text-sm">
                    A: New and gently used items boxed AGE APPROPRIATE & THEMED (e.g., 5yr Girl - Disney Princesses).
                  </p>
                </div>

                <div>
                  <h4 className="text-yellow-300 font-bold text-sm mb-1">Q: Why "Just Because"?</h4>
                  <p className="text-gray-300 text-sm">
                    A: It was important to Zoei that every SMILE EXPERIENCE is crafted with the same LOVE JESUS gives that we can SMILE about everyday.
                  </p>
                </div>

                <div className="bg-white/5 p-4 rounded-lg border border-white/10 mt-4">
                  <p className="text-xs text-gray-400 italic text-center">
                    "On the outside of the box, kids write scripture and messages to the child, making the box itself a memento of the SMILE EXPERIENCE."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Gallery Section */}
        <div className="mt-12 border-t border-blue-500/20 pt-12">
          <PhotoGallery imageFolder="SmileBoxImages" title="Smile Box Moments" />
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="relative z-10 py-12 text-center">
        <div className="text-white/20 text-xs tracking-[0.5em] uppercase">
          Sprinklin' Light Worldwide © 2025
        </div>
      </footer>
    </div>
  );
}
