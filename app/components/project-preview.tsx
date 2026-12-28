"use client";

import { useState } from "react";
import Image from "next/image";

type ProjectPreviewProps = {
  image?: string;
  url?: string;
  title: string;
  accent: string;
  className?: string;
  sizes?: string;
  /** Wider frame, so large screenshots keep their edges. */
  wide?: boolean;
};

function getHostname(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectPreview({
  image,
  url,
  title,
  accent,
  className = "",
  sizes = "(max-width: 640px) 100vw, 240px",
  wide = false,
}: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false);
  const hostname = getHostname(url);
  const favicon = hostname
    ? `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`
    : null;
  const showImage = Boolean(image) && !failed;

  return (
    <div
      className={`relative overflow-hidden rounded-md border border-line bg-[#111] shadow-sm ${className}`}
    >
      <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-white/10 bg-[#1a1a1a]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate text-[9px] text-white/45 font-mono">
          {hostname || title}
        </span>
      </div>

      <div className={`relative w-full overflow-hidden bg-[#0a0a0a] ${
          wide ? "aspect-video" : "aspect-[16/10]"
        }`}>
        {showImage ? (
          <Image
            src={image!}
            alt={`${title} website preview`}
            fill
            sizes={sizes}
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3"
            style={{
              background: `linear-gradient(145deg, ${accent} 0%, color-mix(in srgb, ${accent} 40%, #0f172a) 100%)`,
            }}
          >
            {favicon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={favicon}
                alt=""
                width={28}
                height={28}
                className="rounded-sm bg-white/90 p-0.5"
              />
            )}
            <span className="font-display text-white text-xs sm:text-sm font-semibold text-center leading-tight">
              {title}
            </span>
            {hostname && (
              <span className="text-[10px] text-white/70 font-mono truncate max-w-full">
                {hostname}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
