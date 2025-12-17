import { QuoteMonitor } from "@/components/QuoteMonitor";
import { GlobeMenu } from "@/components/GlobeMenu";
import bannerImage from "@/assets/HomeBanner.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-montserrat overflow-x-hidden">
      {/* Top Banner Area (40% height - approx 40vh) */}
      <div className="relative h-[40vh] w-full bg-black overflow-hidden border-b border-white/10">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${bannerImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />

        {/* Banner Text Content */}
        <div className="absolute top-[10%] left-0 right-0 flex flex-col items-center z-10 w-full px-4 sm:px-6">
          <h2 className="tracking-[0.2em] text-white drop-shadow-lg text-center mb-3 w-full font-medium leading-tight max-w-5xl mx-auto" style={{ fontSize: "clamp(1.5rem, 6vw, 4rem)" }}>
            SPRINKLIN' LIGHT
          </h2>
          <h2 className="font-light tracking-[0.5em] text-blue-100/80 drop-shadow-md text-center leading-tight w-full max-w-5xl mx-auto" style={{ fontSize: "clamp(0.875rem, 3.5vw, 2.5rem)" }}>
            WORLDWIDE
          </h2>
        </div>

        {/* 75% Down Text */}
        <div className="absolute top-[65%] left-0 right-0 text-center z-20 w-full px-4 sm:px-6">
          <p className="font-playfair italic text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-relaxed max-w-4xl mx-auto" style={{ fontSize: "clamp(1rem, 3.5vw, 2.5rem)" }}>
            Spread Kindness
          </p>
          <p className="font-montserrat font-light tracking-widest text-blue-200 mt-2 uppercase leading-relaxed max-w-4xl mx-auto" style={{ fontSize: "clamp(0.625rem, 1.5vw, 1.25rem)" }}>
            Everywhere
          </p>
        </div>
      </div>
      {/* Main Content Area */}
      <div className="relative w-full max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Side: Manifesto Text */}
        <div className="space-y-8 mt-8 lg:mt-12 animate-in slide-in-from-left duration-1000">
          <div className="text-lg md:text-xl leading-relaxed text-gray-200 font-light max-w-xl">
            <p className="mb-6">
              "Within everyone is a desire to <span className="font-bold text-white">GO BE CHANGE</span> within the world around them. 
              They just don't have the time, money, or know how...
            </p>
            
            <div className="pl-6 border-l-2 border-blue-500/50 space-y-2 py-2">
              <p className="text-white font-semibold tracking-wide">We are GlOBE CHANGERS ONE community.</p>
              <p className="text-blue-200 tracking-wider">STANDING TOGETHER</p>
              <p className="text-white font-bold text-xl">SPRINKLIN LIGHT & JESUS</p>
              <p className="text-gray-300 italic">within the hurting world around us."</p>
            </div>
          </div>
        </div>

        {/* Right Side: Curved Monitor (Overlapping effect handled by negative margin on large screens) */}
        <div className="relative z-30 lg:-mt-24 w-full flex justify-center lg:justify-end animate-in slide-in-from-right duration-1000 delay-300">
          <QuoteMonitor />
        </div>
      </div>
      {/* Bottom Area: Globe & Buttons */}
      <div className="relative w-full min-h-[800px] mt-12 bg-radial-gradient from-gray-900 to-black overflow-hidden">
        {/* Background glow for the globe area */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
        
        <GlobeMenu />
        
        <div className="absolute bottom-8 w-full text-center text-gray-500 text-xs tracking-widest uppercase">
          Sprinklin' Light Worldwide © 2025
        </div>
      </div>
    </div>
  );
}
