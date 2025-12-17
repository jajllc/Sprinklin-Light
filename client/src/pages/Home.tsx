import { QuoteMonitor } from "@/components/QuoteMonitor";
import { GlobeMenu } from "@/components/GlobeMenu";
import bannerImage from "@/assets/HomeBanner.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-montserrat overflow-x-hidden">
      {/* Top Banner Area (60% height - approx 60vh) */}
      <div className="relative h-[60vh] w-full bg-black overflow-hidden border-b border-white/10">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${bannerImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />

        {/* Banner Text Content */}
        <div className="absolute top-[5%] left-0 right-0 flex flex-col items-center z-10 w-full px-4 sm:px-6">
          <h2 className="tracking-[0.2em] text-white drop-shadow-lg text-center mb-2 w-full font-medium leading-tight max-w-5xl mx-auto" style={{ fontSize: "clamp(1.25rem, 5vw, 3rem)" }}>
            SPRINKLIN' LIGHT
          </h2>
          <h2 className="font-light tracking-[0.5em] text-blue-100/80 drop-shadow-md text-center leading-tight w-full max-w-5xl mx-auto" style={{ fontSize: "clamp(0.75rem, 2.5vw, 1.75rem)" }}>
            WORLDWIDE
          </h2>
        </div>

        {/* Bottom Banner Text */}
        <div className="absolute bottom-[8%] left-0 right-0 text-center z-20 w-full px-4 sm:px-6">
          <p className="font-playfair italic text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-relaxed max-w-4xl mx-auto" style={{ fontSize: "clamp(0.875rem, 3vw, 1.75rem)" }}>
            Spread Kindness
          </p>
          <p className="font-montserrat font-light tracking-widest text-blue-200 mt-1 uppercase leading-relaxed max-w-4xl mx-auto" style={{ fontSize: "clamp(0.5rem, 1.25vw, 0.9rem)" }}>
            Everywhere
          </p>
        </div>
      </div>
      {/* Main Content Area - Two Column Layout */}
      <div className="relative w-full max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Side: Manifesto Text */}
        <div className="space-y-8 mt-8 lg:mt-12 animate-in slide-in-from-left duration-1000">
          <div className="text-lg md:text-xl leading-relaxed text-gray-200 font-light max-w-xl">
            <p className="mb-6">
              Within everyone is a desire to <span className="font-bold text-white">GO BE CHANGE</span> within the world around them. 
              Most just don't have the time, money, or know how...
            </p>
            
            <div className="pl-6 border-l-2 border-blue-500/50 space-y-2 py-2">
              <p>We are GlO<span className="font-bold text-white">BE CHANGE</span>RS</p>
              <p><span className="font-bold text-white">ONE</span> comm<span className="font-bold text-white">UNITY</span></p>
              <p><span className="font-bold text-white">UNITED</span></p>
              <p><span className="font-bold text-white">Standing Together</span></p>
              <p><span className="font-bold text-white">SPRINKLIN LIGHT & JESUS</span></p>
              <p>Within the hurting world around us.</p>
            </div>

          </div>
        </div>

        {/* Right Side: Quote Monitor */}
        <div className="relative z-30 w-full flex justify-center lg:justify-end animate-in slide-in-from-right duration-1000 delay-300">
          <QuoteMonitor />
        </div>
      </div>
      {/* Bottom Area: Globe & Buttons */}
      <div className="relative w-full min-h-[800px] mt-12 bg-radial-gradient from-gray-900 to-black overflow-hidden">
        {/* Background glow for the globe area */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
        
        <GlobeMenu />
        
        <div className="absolute bottom-8 w-full text-center">
          <button 
            onClick={() => window.location.href = '/api/login'}
            className="text-gray-500 text-xs tracking-widest uppercase hover:text-gray-300 transition-colors cursor-pointer"
            data-testid="footer-admin-link"
          >
            Sprinklin' Light Worldwide © 2025
          </button>
        </div>
      </div>
    </div>
  );
}
