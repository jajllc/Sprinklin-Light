import { motion } from "framer-motion";
import spinningWorldGif from "@/assets/spinningworld.gif";
import smileBoxImage from "@/assets/SmileBoxImage.png";
import plantButtonImage from "@/assets/PlantButton.jpeg";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

export function GlobeMenu() {
  const buttons = Array.from({ length: 8 }, (_, i) => i + 1);

  // Calculate positions for buttons in an arc from 10 o'clock to 2 o'clock (counter-clockwise on clock face)
  // CSS Angles (0 = Right/3pm, 90 = Down/6pm):
  // 10 o'clock = 210 degrees (Top Left)
  // 2 o'clock = -30 degrees (Top Right)
  // Path: 210 -> 180 (9pm) -> 90 (6pm) -> 0 (3pm) -> -30 (2pm)
  // This traces the bottom arc.

  const getPosition = (index: number) => {
    const startAngle = 210; // 10 o'clock
    const endAngle = -30;   // 2 o'clock
    const step = (endAngle - startAngle) / (buttons.length - 1);
    const angle = startAngle + (index * step);
    
    // Convert to radians
    const rad = (angle * Math.PI) / 180;
    
    // Radius of the orbit
    const radius = 320; // Increased radius for better spacing
    
    // Center is 0,0
    // CSS Coordinates: X is Right, Y is Down.
    // Math: x = cos(theta), y = sin(theta) matches CSS direction if 0 is Right and 90 is Down.
    // (Because sin(90) = 1, which is Down in CSS).
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius; 
    
    return { x, y };
  };

  return (
    <div className="relative w-full h-[800px] flex items-center justify-center overflow-hidden">
      {/* Globe Container */}
      <div className="relative z-10 w-[350px] h-[350px] md:w-[450px] md:h-[450px] rounded-full shadow-[0_0_100px_rgba(50,100,255,0.2)]">
        <img 
          src={spinningWorldGif} 
          alt="Spinning World" 
          className="w-full h-full object-contain rounded-full opacity-90 hover:opacity-100 transition-opacity duration-500"
        />
      </div>

      {/* Orbit Rings (Decorative) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[650px] h-[650px] rounded-full border border-blue-500/10 animate-[spin_60s_linear_infinite]" />
        <div className="w-[800px] h-[800px] rounded-full border border-purple-500/10 animate-[spin_40s_linear_infinite_reverse]" />
      </div>

      {/* Buttons */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {buttons.map((btnNum, index) => {
          const { x, y } = getPosition(index);
          const isButton8 = btnNum === 8;
          
          return (
            <motion.div
              key={btnNum}
              className="absolute pointer-events-auto"
              style={{ x, y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, type: "spring" }}
            >
              <div className="relative group">
                {/* Button 1 Label */}
                {btnNum === 1 && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 text-center pointer-events-none z-30">
                    <span className="text-cyan-300 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] uppercase whitespace-nowrap">
                      LIGHT RAVE MUSIC
                    </span>
                    <div className="w-[1px] h-4 bg-cyan-500/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 2 Label */}
                {btnNum === 2 && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-56 text-center pointer-events-none z-30">
                    <span className="text-red-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(248,113,113,0.8)] uppercase block">
                      PARENTAL
                    </span>
                    <span className="text-red-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(248,113,113,0.8)] uppercase block">
                      JUSTICE REFORM
                    </span>
                    <div className="w-[1px] h-4 bg-red-500/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 3 Label */}
                {btnNum === 3 && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-56 text-center pointer-events-none z-50">
                    <span className="text-yellow-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] uppercase block">
                      SPRINKLIN' LIGHT
                    </span>
                    <span className="text-yellow-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] uppercase block">
                      EKKLASIA
                    </span>
                    <div className="w-[1px] h-4 bg-yellow-500/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 4 Label */}
                {btnNum === 4 && (
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-64 text-center pointer-events-none z-50">
                    <span className="text-purple-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(192,132,252,0.8)] uppercase block mb-1">
                      EDUCATION
                    </span>
                    <span className="text-white/80 font-light text-[8px] md:text-[10px] tracking-[0.1em] drop-shadow-[0_0_4px_rgba(255,255,255,0.5)] uppercase block">
                      "CELEBRATING LEARNING DIFFERENCES"
                    </span>
                    <div className="w-[1px] h-4 bg-purple-500/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 5 Label */}
                {btnNum === 5 && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 text-center pointer-events-none z-50">
                    <span className="text-lime-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(163,230,53,0.8)] uppercase block">
                      Real Estate
                    </span>
                    <div className="w-[1px] h-4 bg-lime-400/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 6 Label */}
                {btnNum === 6 && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-56 text-center pointer-events-none z-50">
                    <span className="text-yellow-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] uppercase block">
                      OPERATION
                    </span>
                    <span className="text-yellow-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] uppercase block">
                      SMILE BOX
                    </span>
                    <div className="w-[1px] h-4 bg-yellow-500/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 7 Label */}
                {btnNum === 7 && (
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 text-center pointer-events-none z-30">
                    <span className="text-lime-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(163,230,53,0.8)] uppercase block">
                      OPERATION
                    </span>
                    <span className="text-lime-400 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(163,230,53,0.8)] uppercase block">
                      PROPAGATING SMILES
                    </span>
                    <div className="w-[1px] h-4 bg-lime-400/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 8 Label - Top */}
                {btnNum === 8 && (
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 text-center pointer-events-none z-30">
                    <span className="text-blue-300 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(147,197,253,0.8)] uppercase whitespace-nowrap block mb-1">
                      Businesses, Non Profits,
                    </span>
                    <span className="text-blue-300 font-bold text-[10px] md:text-xs tracking-[0.2em] drop-shadow-[0_0_8px_rgba(147,197,253,0.8)] uppercase whitespace-nowrap">
                      Individuals
                    </span>
                    <div className="w-[1px] h-4 bg-blue-400/50 mx-auto mt-1" />
                  </div>
                )}

                {/* Button 8 Label - Right Side */}
                {btnNum === 8 && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-6 w-64 text-left pointer-events-none z-30">
                    <span className="text-white font-black text-sm md:text-base tracking-[0.15em] drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] uppercase whitespace-nowrap block">
                      Stand with us
                    </span>
                    <span className="text-cyan-300 font-black text-sm md:text-base tracking-[0.15em] drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] uppercase whitespace-nowrap block">
                      Be a globe changer
                    </span>
                  </div>
                )}

                {btnNum === 6 ? (
                  <Link href="/smile-box">
                    <button
                      className={cn(
                        "rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-yellow-200 shadow-[0_0_15px_rgba(250,204,21,0.4)] hover:shadow-[0_0_30px_rgba(250,204,21,0.7)] hover:border-white transition-all duration-300 flex items-center justify-center z-20 cursor-pointer",
                        isButton8 ? "w-28 h-28" : "w-[60px] h-[60px] md:w-[72px] md:h-[72px]"
                      )}
                    >
                      {/* Text removed */}
                    </button>
                  </Link>
                ) : btnNum === 7 ? (
                  <Link href="/propagating-smiles">
                   <button
                    className={cn(
                      "rounded-full bg-gradient-to-br from-lime-400 to-lime-500 border-2 border-lime-300 shadow-[0_0_20px_rgba(163,230,53,0.6)] hover:shadow-[0_0_40px_rgba(163,230,53,0.8)] hover:border-white transition-all duration-300 flex items-center justify-center z-20 cursor-pointer",
                      isButton8 ? "w-28 h-28" : "w-[60px] h-[60px] md:w-[72px] md:h-[72px]"
                    )}
                  >
                    {/* Text removed */}
                  </button>
                  </Link>
                ) : btnNum === 8 ? (
                  <Link href="/directory">
                    <button
                      className={cn(
                        "rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 border-2 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] hover:shadow-[0_0_40px_rgba(6,182,212,0.8)] hover:border-white transition-all duration-300 flex items-center justify-center z-20 cursor-pointer",
                        isButton8 ? "w-28 h-28" : "w-[60px] h-[60px] md:w-[72px] md:h-[72px]"
                      )}
                    >
                      {/* Text removed */}
                    </button>
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "rounded-full bg-gradient-to-br from-gray-800 to-black border-2 border-gray-600 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(50,150,255,0.5)] hover:border-blue-400 transition-all duration-300 flex items-center justify-center text-white font-montserrat font-bold tracking-wider z-20",
                      isButton8 ? "w-28 h-28 text-base" : "w-[60px] h-[60px] md:w-[72px] md:h-[72px] text-xs md:text-sm",
                      btnNum <= 5 && "text-[8px] md:text-[10px] leading-tight text-center px-1"
                    )}
                  >
                    {btnNum <= 5 ? "Coming Soon" : `Button ${btnNum.toString().padStart(2, '0')}`}
                  </button>
                )}

                {/* Connectors to globe (optional visual flair) */}
                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] -z-10 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity">
                  <line x1="200" y1="200" x2={200 - x} y2={200 - y} stroke="cyan" strokeWidth="1" />
                </svg>

                {/* Button 06 Decoration: SmileBox */}
                {btnNum === 6 && (
                  <div className="absolute -bottom-16 -right-16 w-20 h-20 animate-bounce-slow z-30">
                     <img src={smileBoxImage} alt="Smile Box" className="w-full h-full object-contain drop-shadow-lg" />
                  </div>
                )}

                {/* Button 07 Decoration: Plant */}
                {btnNum === 7 && (
                  <div className="absolute -bottom-20 -right-20 w-24 h-24 hover:scale-110 transition-transform origin-top-left z-30">
                     <img src={plantButtonImage} alt="Plant" className="w-full h-full object-contain drop-shadow-lg" />
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
