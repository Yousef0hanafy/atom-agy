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
}

const aspectClasses: Record<AspectRatio, string> = {
  "21:9": "aspect-[21/9]",
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "3:2": "aspect-[3/2]",
  "1:1": "aspect-square",
};

export function InstitutionalImage({
  src,
  alt,
  aspectRatio = "16:9",
  overlay = false,
  fallback = "geometric",
  fallbackContent,
  className = "",
  unoptimized = false,
}: InstitutionalImageProps) {
  const baseClass = `relative overflow-hidden bg-primary/[0.06] ${aspectClasses[aspectRatio]} ${className}`;

  if (src) {
    return (
      <div className={baseClass}>
        {unoptimized ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 800px"
          />
        )}
        {overlay && (
          <div className="absolute inset-0 bg-primary/65" />
        )}
      </div>
    );
  }

  // Fallback: Geometric scientific pattern
  if (fallback === "geometric") {
    return (
      <div className={`${baseClass} flex items-center justify-center`}>
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id={`grid-${fallbackContent || "default"}`}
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
              fill={`url(#grid-${fallbackContent || "default"})`}
            />
          </svg>
        </div>
        {fallbackContent && (
          <span
            className="relative font-[family-name:var(--font-sans)] text-3xl font-bold text-primary/[0.07] sm:text-5xl lg:text-6xl"
            dir="ltr"
          >
            {fallbackContent}
          </span>
        )}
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

  // Fallback: Solid
  return (
    <div className={`${baseClass} bg-primary`}>
      {overlay && <div className="absolute inset-0 bg-primary/40" />}
    </div>
  );
}
