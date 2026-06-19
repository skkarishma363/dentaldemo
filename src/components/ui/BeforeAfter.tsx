"use client";

import React, { useState, useRef, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterProps {
  beforeImage?: string;
  afterImage?: string;
  type: "implants" | "whitening" | "smile" | "ortho" | "veneers";
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  type,
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.stopPropagation();
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  // Render SVG Vector illustrations matching each case
  const renderVector = (isAfter: boolean) => {
    const gumColor = isAfter ? "fill-rose-300" : "fill-rose-300/80";
    const teethColor = isAfter ? "fill-white stroke-slate-200" : "fill-amber-100/90 stroke-amber-200/50";
    const bgClass = isAfter ? "bg-slate-900" : "bg-slate-950";

    return (
      <div className={`w-full h-full flex flex-col items-center justify-center ${bgClass} relative select-none transition-colors duration-500`}>
        {/* Glow */}
        <div className={`absolute inset-0 opacity-10 blur-3xl rounded-full ${isAfter ? "bg-cyan-500" : "bg-amber-600"}`} />

        <svg viewBox="0 0 400 200" className="w-full max-w-[280px] sm:max-w-[340px] drop-shadow-2xl z-10">
          {/* Gums Outline */}
          <path d="M 60,100 C 60,100 130,140 200,140 C 270,140 340,100 340,100 C 340,100 270,180 200,180 C 130,180 60,100 60,100 Z" className={gumColor} />
          <path d="M 70,95 C 120,60 280,60 330,95 C 330,95 280,85 200,85 C 120,85 70,95 70,95 Z" className={gumColor} />

          {/* Teeth Row Rendering based on case type */}
          <g strokeWidth="1.5" className={teethColor}>
            {type === "implants" && (
              <>
                {/* Left (Before): Gap on front-right incisor */}
                {/* Right (After): Gap is filled with a perfect white tooth */}
                <path d="M 145,85 C 145,85 147,115 158,115 C 168,115 168,85 168,85 Z" />
                <path d="M 170,85 C 170,85 170,120 183,120 C 196,120 198,85 198,85 Z" />
                {isAfter ? (
                  <path d="M 202,85 C 202,85 204,120 217,120 C 230,120 230,85 230,85 Z" className="fill-white stroke-cyan-200" />
                ) : (
                  // Empty implants space: Draw a dark gap space in gums
                  <path d="M 202,85 L 230,85 L 222,95 L 210,95 Z" fill="#0f172a" stroke="none" />
                )}
                <path d="M 232,85 C 232,85 232,115 242,115 C 253,115 255,85 255,85 Z" />
              </>
            )}

            {type === "whitening" && (
              <>
                {/* Before: Yellow-stained teeth */}
                {/* After: Sparkling bright-white teeth */}
                <g className={isAfter ? "fill-white stroke-cyan-200" : "fill-yellow-100/90 stroke-yellow-200/50"}>
                  <path d="M 145,85 C 145,85 147,115 158,115 C 168,115 168,85 168,85 Z" />
                  <path d="M 170,85 C 170,85 170,120 183,120 C 196,120 198,85 198,85 Z" />
                  <path d="M 202,85 C 202,85 204,120 217,120 C 230,120 230,85 230,85 Z" />
                  <path d="M 232,85 C 232,85 232,115 242,115 C 253,115 255,85 255,85 Z" />
                </g>
              </>
            )}

            {type === "smile" && (
              <>
                {/* Before: Crooked, discolored teeth, chipped front tooth */}
                {/* After: Perfectly aligned, custom Emax veneers */}
                {isAfter ? (
                  <>
                    <path d="M 145,85 C 145,85 147,115 158,115 C 168,115 168,85 168,85 Z" />
                    <path d="M 170,85 C 170,85 170,120 183,120 C 196,120 198,85 198,85 Z" />
                    <path d="M 202,85 C 202,85 204,120 217,120 C 230,120 230,85 230,85 Z" />
                    <path d="M 232,85 C 232,85 232,115 242,115 C 253,115 255,85 255,85 Z" />
                  </>
                ) : (
                  <>
                    {/* Misaligned and chipped */}
                    <path d="M 145,85 C 145,85 144,110 156,110 C 168,110 167,85 167,85 Z" />
                    {/* Chipped front tooth */}
                    <path d="M 170,85 L 196,85 L 194,110 L 180,118 L 170,108 Z" className="fill-amber-100/90" />
                    {/* Crooked/overlapping tooth */}
                    <path d="M 199,87 C 199,87 205,123 218,123 C 230,123 228,87 228,87 Z" />
                    <path d="M 232,85 C 232,85 234,113 243,113 C 252,113 254,85 254,85 Z" />
                  </>
                )}
              </>
            )}

            {type === "ortho" && (
              <>
                {/* Before: Severely crowded/crooked alignment */}
                {/* After: Straight dental arc */}
                {isAfter ? (
                  <>
                    <path d="M 145,85 C 145,85 147,115 158,115 C 168,115 168,85 168,85 Z" />
                    <path d="M 170,85 C 170,85 170,120 183,120 C 196,120 198,85 198,85 Z" />
                    <path d="M 202,85 C 202,85 204,120 217,120 C 230,120 230,85 230,85 Z" />
                    <path d="M 232,85 C 232,85 232,115 242,115 C 253,115 255,85 255,85 Z" />
                  </>
                ) : (
                  <>
                    {/* Crooked, pushed back and rotated */}
                    <path d="M 145,85 C 145,85 149,112 159,112 C 169,112 168,85 168,85 Z" />
                    {/* Overlapping central incisor */}
                    <path d="M 167,83 C 167,83 175,123 189,121 C 199,119 194,83 194,83 Z" style={{ transform: "rotate(-5deg)", transformOrigin: "180px 85px" }} />
                    <path d="M 197,85 C 197,85 202,118 214,118 C 226,118 224,85 224,85 Z" />
                    <path d="M 228,88 C 228,88 234,112 243,112 C 252,112 254,88 254,88 Z" />
                  </>
                )}
              </>
            )}

            {type === "veneers" && (
              <>
                {/* Before: Gap (Diastema) between central incisors */}
                {/* After: Closed gap using E.max laminates */}
                <path d="M 145,85 C 145,85 147,115 158,115 C 168,115 168,85 168,85 Z" />
                {isAfter ? (
                  <>
                    {/* Wider teeth touching in center */}
                    <path d="M 169,85 C 169,85 169,120 184,120 C 199,120 199,85 199,85 Z" />
                    <path d="M 201,85 C 201,85 201,120 216,120 C 231,120 231,85 231,85 Z" />
                  </>
                ) : (
                  <>
                    {/* Narrower teeth leaving a dark gap space */}
                    <path d="M 170,85 C 170,85 170,118 181,118 C 192,118 194,85 194,85 Z" />
                    <path d="M 206,85 C 206,85 208,118 219,118 C 230,118 230,85 230,85 Z" />
                  </>
                )}
                <path d="M 232,85 C 232,85 232,115 242,115 C 253,115 255,85 255,85 Z" />
              </>
            )}
          </g>

          {/* Sparkles on After */}
          {isAfter && (
            <g className="fill-cyan-300 animate-pulse">
              <path d="M 155,50 L 159,57 L 166,59 L 159,61 L 155,68 L 151,61 L 144,59 L 151,57 Z" />
              <path d="M 240,65 L 243,70 L 248,71 L 243,72 L 240,77 L 237,72 L 232,71 L 237,70 Z" className="delay-100" />
            </g>
          )}
        </svg>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/11] rounded-[24px] overflow-hidden shadow-lg select-none cursor-ew-resize border border-slate-100/10 group"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={(e) => {
        e.stopPropagation();
        setIsDragging(true);
      }}
      onTouchEnd={(e) => {
        e.stopPropagation();
      }}
    >
      {/* BEFORE Layer (Left Side - visible from 0 to sliderPosition%) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        {beforeImage ? (
          <img
            src={beforeImage}
            alt="Before"
            className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-103"
          />
        ) : (
          renderVector(false)
        )}
        
        {/* BEFORE Label - dynamically centered in visible left region and fades out near edge */}
        <div
          style={{
            left: `${sliderPosition / 2}%`,
            transform: "translateX(-50%)",
            opacity: sliderPosition > 15 ? 1 : 0
          }}
          className="absolute top-4 bg-slate-950/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[9px] font-extrabold tracking-widest text-white border border-white/10 uppercase select-none z-20 shadow-xs transition-opacity duration-200 ease-out whitespace-nowrap animate-fade-in"
        >
          BEFORE
        </div>
      </div>

      {/* AFTER Layer (Right Side - visible from sliderPosition% to 100%) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
      >
        {afterImage ? (
          <img
            src={afterImage}
            alt="After"
            className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-103"
          />
        ) : (
          renderVector(true)
        )}
        
        {/* AFTER Label - dynamically centered in visible right region and fades out near edge */}
        <div
          style={{
            left: `${(100 + sliderPosition) / 2}%`,
            transform: "translateX(-50%)",
            opacity: (100 - sliderPosition) > 15 ? 1 : 0
          }}
          className="absolute top-4 bg-slate-950/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[9px] font-extrabold tracking-widest text-white border border-white/10 uppercase select-none z-20 shadow-xs transition-opacity duration-200 ease-out whitespace-nowrap animate-fade-in"
        >
          AFTER
        </div>
      </div>

      {/* Vertical Slider Separator Line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/80 backdrop-blur-xs pointer-events-none z-30 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Drag handle button */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-slate-800 border border-slate-200/50 shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200">
          <MoveHorizontal className="w-4.5 h-4.5 text-slate-800 stroke-[2.5]" />
        </div>
      </div>
    </div>
  );
}
