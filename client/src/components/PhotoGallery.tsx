import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhotoGalleryProps {
  imageFolder: string;
  title?: string;
}

// Map of actual image files per folder with mixed formats (JPG, PNG, HEIC)
const IMAGE_MANIFEST: Record<string, string[]> = {
  SmileBoxImages: [
    '15202837350974067_1765990397718.jpg',
    '15202837350974067_1766007046121.jpg',
    '2252655759419355777_1765990397719.jpg',
    '2252655759419355777_1766007046121.jpg',
    '2275836755295336199_1765990397719.jpg',
    '2275836755295336199_1766007046121.jpg',
    '3386525087870724514_1765990397719.jpg',
    '3386525087870724514_1766007046121.jpg',
    '3449134773095815203_1765990397719.jpg',
    '3449134773095815203_1766007046122.jpg',
    '5992479574776884412_1765990397720.jpg',
    '5992479574776884412_1766007046122.jpg',
    '6088401171125210167_1765990397720.jpg',
    '6088401171125210167_1766007046122.jpg',
    '7166228213220698926_1765990397720.jpg',
    '7166228213220698926_1766007046122.jpg',
    '7232066856594155559_1765990397720.jpg',
    '7232066856594155559_1766007046123.jpg',
    '7822935635634226349_1765990397721.jpg',
    '7822935635634226349_1766007046123.jpg',
    'IMG_7041_1766007046123.jpg',
    'IMG_7042_1766007046124.jpg',
    'IMG_7044_1766007046124.jpg',
    'IMG_7045_1766007046125.jpg',
    'IMG_7046_1766007046125.jpg',
    'IMG_7047_1766007046125.jpg',
    'IMG_7048_1766007046125.jpg',
    'IMG_7049_1766007046125.jpg',
    'IMG_7050_1766007046126.jpg',
  ],
  PropagatingSmilesImages: [
    'IMG_7041_1766007046123.jpg',
    'IMG_7042_1766007046124.jpg',
    'IMG_7044_1766007046124.jpg',
    'IMG_7045_1766007046125.jpg',
    'IMG_7046_1766007046125.jpg',
    'IMG_7047_1766007046125.jpg',
    'IMG_7048_1766007046125.jpg',
    'IMG_7049_1766007046125.jpg',
    'IMG_7050_1766007046126.jpg',
    'IMG_7152_1766009854705.jpg',
    'IMG_7153_1766009854706.jpg',
    'IMG_7154_1766009854706.jpg',
    'IMG_7155_1766009854706.jpg',
    'IMG_7156_1766009854706.jpg',
    'IMG_7200_1766009854706.jpg',
    'IMG_7201_1766009854706.jpg',
    'IMG_7202_1766009854707.jpg',
    'IMG_7203_1766009854707.jpg',
    'IMG_8068_1766009854707.jpg',
    'IMG_8069_1766009854707.jpg',
    'IMG_8070_1766009854707.jpg',
    'IMG_8071_1766009854707.jpg',
    'IMG_8073_1766009854708.jpg',
    'IMG_8074_1766009854708.jpg',
    'IMG_8075_1766009854708.jpg',
    'IMG_8076_1766009854708.jpg',
    'IMG_8077_1766009854709.jpg',
    'IMG_8078_1766009854709.jpg',
    'IMG_8079_1766009854709.jpg',
  ],
};

export function PhotoGallery({ imageFolder, title = "Photo Gallery" }: PhotoGalleryProps) {
  const [images, setImages] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const IMAGES_PER_PAGE = 10;
  
  useEffect(() => {
    // Get actual image files from manifest for the specified folder
    const folderImages = IMAGE_MANIFEST[imageFolder as keyof typeof IMAGE_MANIFEST] || [];
    
    // Build full paths for each image
    const imagePaths = folderImages.map(filename => 
      `/src/assets/${imageFolder}/${filename}`
    );
    
    setImages(imagePaths);
  }, [imageFolder]);

  const currentImages = images.slice(page * IMAGES_PER_PAGE, (page + 1) * IMAGES_PER_PAGE);
  const totalPages = Math.ceil(images.length / IMAGES_PER_PAGE);

  const nextPage = () => setPage(p => (p + 1) % totalPages);
  const prevPage = () => setPage(p => (p - 1 + totalPages) % totalPages);

  return (
    <div className="w-full py-12">
      <div className="flex items-center justify-between mb-8 px-4">
        <h3 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-wider uppercase">
          {title}
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={prevPage} 
            disabled={totalPages <= 1}
            className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="text-white" />
          </button>
          <button 
            onClick={nextPage} 
            disabled={totalPages <= 1}
            className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="text-white" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] px-4">
        <AnimatePresence mode="popLayout">
          {currentImages.map((src, index) => {
            // Mosaic Layout Logic
            // First image is large (2x2)
            // Others vary
            const isLarge = index === 0 || index === 5;
            const isTall = index === 2 || index === 7;
            
            return (
              <motion.div
                key={`${src}-${page}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={cn(
                  "relative group overflow-hidden rounded-xl border border-white/10 bg-white/5",
                  isLarge && "col-span-2 row-span-2",
                  isTall && "row-span-2",
                  !isLarge && !isTall && "col-span-1 row-span-1"
                )}
              >
                {/* Image Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 group-hover:scale-110 transition-transform duration-700">
                  <span className="text-white/20 font-mono text-xs p-4 text-center">
                    Upload image to:<br/>
                    {src}
                  </span>
                  {/* Actual Image Tag - will work when files exist */}
                  <img 
                    src={src} 
                    alt={`Gallery ${index}`} 
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    onError={(e) => {
                      // Hide broken image icon, show placeholder
                      (e.target as HTMLImageElement).style.opacity = "0";
                    }}
                    onLoad={(e) => {
                      (e.target as HTMLImageElement).style.opacity = "1";
                    }}
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <ZoomIn className="text-white w-8 h-8" />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                page === i ? "w-8 bg-blue-500" : "bg-white/20 hover:bg-white/40"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
