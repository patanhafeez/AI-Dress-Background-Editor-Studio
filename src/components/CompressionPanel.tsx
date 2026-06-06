import React, { useState, useEffect } from "react";
import { Download, Sliders, Image, FileImage, ShieldCheck, RefreshCw } from "lucide-react";

interface CompressionPanelProps {
  imageSrc: string | null;
  onCompressedImage?: (dataUrl: string) => void;
}

export default function CompressionPanel({ imageSrc, onCompressedImage }: CompressionPanelProps) {
  const [quality, setQuality] = useState<number>(0.75);
  const [format, setFormat] = useState<"image/jpeg" | "image/webp" | "image/png">("image/jpeg");
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [originalDim, setOriginalDim] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [compressedDim, setCompressedDim] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [compressedSrc, setCompressedSrc] = useState<string | null>(null);
  const [dimensionsScale, setDimensionsScale] = useState<number>(1.0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Load metrics for original source
  useEffect(() => {
    if (!imageSrc) return;

    // Calculate original base64 size roughly
    const base64Content = imageSrc.split(",")[1] || "";
    const decodedLength = base64Content ? window.atob(base64Content).length : 0;
    setOriginalSize(decodedLength);

    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      setOriginalDim({ w: img.width, h: img.height });
      compressImage(img, quality, format, dimensionsScale);
    };
  }, [imageSrc]);

  // Compress whenever parameters change
  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      compressImage(img, quality, format, dimensionsScale);
    };
  }, [quality, format, dimensionsScale, imageSrc]);

  const compressImage = (
    img: HTMLImageElement,
    qValue: number,
    imgFormat: string,
    scale: number
  ) => {
    setIsProcessing(true);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const targetWidth = Math.round(img.width * scale);
    const targetHeight = Math.round(img.height * scale);
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    if (ctx) {
      // Draw white background in case of transparent sources converted to JPEG
      if (imgFormat === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetWidth, targetHeight);
      }
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const compressedDataUrl = canvas.toDataURL(imgFormat, qValue);
      setCompressedSrc(compressedDataUrl);
      setCompressedDim({ w: targetWidth, h: targetHeight });

      // Calculate compressed size
      const compBase64 = compressedDataUrl.split(",")[1] || "";
      const compLength = compBase64 ? window.atob(compBase64).length : 0;
      setCompressedSize(compLength);

      if (onCompressedImage) {
        onCompressedImage(compressedDataUrl);
      }
    }
    setIsProcessing(false);
  };

  const handleDownload = () => {
    if (!compressedSrc) return;
    const link = document.createElement("a");
    const extension = format.split("/")[1] || "jpg";
    link.download = `optimized-photo.${extension}`;
    link.href = compressedSrc;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 KB";
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(2)} MB`;
  };

  const compressionRatio = originalSize > 0 ? ((1 - compressedSize / originalSize) * 100).toFixed(0) : "0";

  return (
    <div id="compression-panel-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-slate-100 text-base">Photo Compressor Tool</h3>
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-950/50 border border-emerald-800 text-emerald-400 text-xs px-2.5 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Local Compress</span>
        </div>
      </div>

      {!imageSrc ? (
        <div className="text-center py-6 border border-dashed border-slate-800 rounded-xl bg-slate-950/30">
          <Image className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-medium px-4">
            Upload or select a portrait layer above to engage the real-time compressor.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Slider Controls */}
          <div className="space-y-3 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300">Target Quality Limit</span>
                <span className="text-amber-400 font-mono">{(quality * 100).toFixed(0)}%</span>
              </div>
              <input
                id="compress-quality-slider"
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={quality}
                onChange={(e) => setQuality(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer text-slate-400 bg-slate-800 rounded-lg appearance-none h-1.5"
                disabled={format === "image/png"} // PNG compressor doesn't natively support easy canvas-level quality parameter values in the same way JPEG does
              />
              {format === "image/png" && (
                <p className="text-[10px] text-slate-500 mt-1">PNG uses lossless compression (slider disabled).</p>
              )}
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-300">Dimensions Scaling</span>
                <span className="text-amber-400 font-mono">{(dimensionsScale * 100).toFixed(0)}%</span>
              </div>
              <input
                id="compress-scale-slider"
                type="range"
                min="0.2"
                max="1.0"
                step="0.1"
                value={dimensionsScale}
                onChange={(e) => setDimensionsScale(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer text-slate-400 bg-slate-800 rounded-lg appearance-none h-1.5"
              />
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-300 block mb-1.5">Target File Format</span>
              <div className="grid grid-cols-3 gap-2">
                {(["image/jpeg", "image/png", "image/webp"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    id={`format-btn-${fmt.split("/")[1]}`}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`text-xs py-1.5 px-2 rounded-lg font-medium transition-all ${
                      format === fmt
                        ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`}
                  >
                    {fmt === "image/jpeg" ? "JPEG" : fmt === "image/png" ? "PNG" : "WEBP"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Dashboard */}
          <div className="grid grid-cols-2 gap-3.5 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <div className="space-y-1">
              <span className="text-[10px] tracking-wider uppercase font-bold text-slate-400 block">Original Photo</span>
              <span className="text-sm font-bold text-slate-100 font-mono block">
                {formatSize(originalSize)}
              </span>
              <span className="text-[11px] text-slate-500 block">
                {originalDim.w} x {originalDim.h} px
              </span>
            </div>

            <div className="space-y-1 relative border-l border-slate-800 pl-4">
              <span className="text-[10px] tracking-wider uppercase font-bold text-emerald-400 block">Optimized Photo</span>
              {isProcessing ? (
                <div className="flex items-center gap-1.5 text-sm text-slate-400 animate-pulse font-mono">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                  <span>Loading</span>
                </div>
              ) : (
                <>
                  <span className="text-sm font-bold text-emerald-400 font-mono block">
                    {formatSize(compressedSize)}
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {compressedDim.w} x {compressedDim.h} px
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Savings Highlight */}
          {originalSize > 0 && compressedSize > 0 && (
            <div className="bg-emerald-900/10 border border-emerald-500/20 text-emerald-300 rounded-xl px-3 py-2 text-xs flex justify-between items-center font-medium">
              <span>Bandwidth Storage saved:</span>
              <span className="font-mono bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded-md font-bold">
                {parseInt(compressionRatio) > 0 ? `${compressionRatio}% Reduced` : "Optimized"}
              </span>
            </div>
          )}

          {/* Compress Download */}
          <button
            id="download-optimized-btn"
            type="button"
            onClick={handleDownload}
            disabled={!compressedSrc}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download Compressed Photo</span>
          </button>
        </div>
      )}
    </div>
  );
}
