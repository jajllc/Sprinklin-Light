import { useState } from "react";
import { Upload, X, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedImage {
  id: string;
  name: string;
  folder: string;
  size: number;
  uploadedAt: string;
}

export function AdminImageUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState("SmileBoxImages");
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const folders = ["SmileBoxImages", "PropagateImages"];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    processFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  };

  const processFiles = async (files: File[]) => {
    setIsUploading(true);
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const progress = Math.round(((i + 1) / files.length) * 100);
      setUploadProgress(progress);

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const newImage: UploadedImage = {
        id: `${Date.now()}-${i}`,
        name: file.name,
        folder: selectedFolder,
        size: Math.round(file.size / 1024),
        uploadedAt: new Date().toLocaleString(),
      };

      setUploadedImages(prev => [newImage, ...prev]);
    }

    setIsUploading(false);
    setUploadProgress(0);
  };

  const removeImage = (id: string) => {
    setUploadedImages(prev => prev.filter(img => img.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Image Upload</h1>
          <p className="text-slate-400">Upload images to SmileBoxImages and PropagateImages folders</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Folder Selector */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <label className="block text-sm font-semibold mb-3 text-slate-300">Destination Folder</label>
              <div className="grid grid-cols-2 gap-3">
                {folders.map(folder => (
                  <button
                    key={folder}
                    onClick={() => setSelectedFolder(folder)}
                    className={cn(
                      "px-4 py-3 rounded-lg font-medium transition-all",
                      selectedFolder === folder
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    )}
                  >
                    {folder}
                  </button>
                ))}
              </div>
            </div>

            {/* Drag & Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "border-2 border-dashed rounded-xl p-12 text-center transition-all",
                isDragging
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-600 bg-slate-800/50 hover:border-slate-500"
              )}
            >
              <Upload className="w-12 h-12 mx-auto mb-4 text-slate-400" />
              <h3 className="text-lg font-semibold mb-2">Drag & Drop Images Here</h3>
              <p className="text-slate-400 mb-6">or click to browse</p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                disabled={isUploading}
                className="hidden"
                id="file-input"
              />
              <label
                htmlFor="file-input"
                className={cn(
                  "inline-block px-6 py-3 rounded-lg font-semibold cursor-pointer transition-all",
                  isUploading
                    ? "bg-slate-600 text-slate-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                )}
              >
                Select Files
              </label>
            </div>

            {/* Progress Bar */}
            {isUploading && (
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                  <span className="font-medium">Uploading...</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-sm text-slate-400 mt-3">{uploadProgress}% complete</p>
              </div>
            )}
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Upload Statistics</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-slate-400 text-sm">Total Uploaded</p>
                  <p className="text-3xl font-bold text-blue-400">{uploadedImages.length}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Total Size</p>
                  <p className="text-2xl font-bold text-green-400">
                    {(uploadedImages.reduce((sum, img) => sum + img.size, 0) / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3">Current Folder</h3>
              <p className="text-blue-400 font-mono text-sm">client/src/assets/{selectedFolder}</p>
            </div>
          </div>
        </div>

        {/* Uploaded Images List */}
        {uploadedImages.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Uploaded Images</h2>
            <div className="grid gap-4">
              {uploadedImages.map((image) => (
                <div
                  key={image.id}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{image.name}</p>
                      <div className="flex gap-4 text-xs text-slate-400">
                        <span>{image.folder}</span>
                        <span>{image.size} KB</span>
                        <span>{image.uploadedAt}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeImage(image.id)}
                    className="ml-4 p-2 hover:bg-slate-600 rounded-lg transition-colors flex-shrink-0"
                  >
                    <X className="w-5 h-5 text-slate-400 hover:text-red-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
