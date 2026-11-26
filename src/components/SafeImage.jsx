import { useState } from "react";
import { ImageOff } from "lucide-react";

export function SafeImage({ src, alt, className = "", fallbackText }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#074231] via-[#0b5d46] to-[#10b981] text-emerald-100 ${className}`}
        role="img"
        aria-label={alt || "Image placeholder"}
      >
        <ImageOff className="h-8 w-8 mb-2 opacity-70" />
        {fallbackText && (
          <span className="text-xs font-medium text-slate-300 px-3 text-center">
            {fallbackText}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
