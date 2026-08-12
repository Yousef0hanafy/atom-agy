import Image from "next/image";

type AspectRatio = "21:9" | "16:9" | "4:3" | "3:2" | "1:1";

type FallbackType = "geometric" | "typographic" | "solid";

interface InstitutionalImageProps {
  src?: string;
  alt: string;
  aspectRatio?: AspectRatio;
  overlay?: boolean;
  fallback?: FallbackType;
  fallbackContent?: string;
  className?: string;
  /** If true, use <img> instead of next/image (for external URLs) */
  unoptimized?: boolean;
  /** Object position for responsive art direction (e.g., 'object-top' to prioritize signage) */
  objectPosition?: string;
}

const aspectClasses: Record<AspectRatio, string> = {
  "21:9": "aspect-[21/9]",
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "3:2": "aspect-[3/2]",
  "1:1": "aspect-square",
};

// Simple deterministic hash for SVG pattern IDs (no runtime random)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash).toString(36);
}

export function InstitutionalImage({
  src,
  alt,
  aspectRatio = "16:9",
  overlay = false,
  fallback = "geometric",
  fallbackContent,
  className = "",
  unoptimized = false,
  objectPosition,
}: InstitutionalImageProps) {
  const baseClass = `relative overflow-hidden bg-primary/[0.04] ${aspectClasses[aspectRatio]} ${className}`;
  const patternId = `ig-${simpleHash(fallbackContent || "default")}`;

  if (src) {
    return (
      <div className={baseClass}>
        {unoptimized ? (
          <img
            src={src}
            alt={alt}
            className={`h-full w-full object-cover${objectPosition ? ` ${objectPosition}` : ''}`}
            loading="lazy"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            className={`object-cover${objectPosition ? ` ${objectPosition}` : ''}`}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 800px"
          />
        )}
        {overlay && (
          <div className="absolute inset-0 bg-primary/65" />
        )}
      </div>
    );
  }

  // Fallback: Solid institutional surface
  if (fallback === "solid") {
    return (
      <div className={`${baseClass} bg-primary/[0.08]`}>
        {overlay && <div className="absolute inset-0 bg-primary/65" />}
      </div>
    );
  }

  // Fallback: Geometric scientific pattern
  if (fallback === "geometric") {
    return (
      <div className={`${baseClass} bg-primary/[0.04]`}>
        <div className="absolute inset-0 opacity-[0.025]">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id={patternId}
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-primary"
                />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill={`url(#${patternId})`}
            />
          </svg>
        </div>
        {overlay && <div className="absolute inset-0 bg-primary/65" />}
      </div>
    );
  }

  // Fallback: Typographic
  if (fallback === "typographic") {
    return (
      <div
        className={`${baseClass} flex items-center justify-center bg-section-alt`}
      >
        {fallbackContent && (
          <span
            className="font-[family-name:var(--font-sans)] text-5xl font-bold text-primary/[0.06] sm:text-7xl lg:text-8xl"
            dir="ltr"
          >
            {fallbackContent}
          </span>
        )}
        {overlay && <div className="absolute inset-0 bg-primary/65" />}
      </div>
    );
  }

  return (
    <div className={`${baseClass} bg-primary`}>
      {overlay && <div className="absolute inset-0 bg-primary/40" />}
    </div>
  );
}
