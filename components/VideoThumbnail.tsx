
"use client";

import { useState } from "react";

interface VideoThumbnailProps {
  youtubeId?: string;
  thumbnail?: string;
  alt: string;
  className?: string;
  shape?: "vertical" | "landscape";
  loading?: "lazy" | "eager";
  compact?: boolean;
}

/* CUSTOM PORTFOLIO THUMBNAILS */

const customThumbnails: Record<string, string> = {
  "aukrskljD6A": "/images/amazon.webp.jpeg",
  "p8YpLJrnhyo": "/images/Spotify.webp.jpeg",
  "uN-NH5z7A94": "/images/youtube-intro.webp.jpeg",
  "T_XluHKHT-4": "/images/claude-reel.webp.jpeg",
};

/* THUMBNAIL SOURCES AND FALLBACKS */

function sourcesFor(
  youtubeId: string,
  shape: "vertical" | "landscape",
  compact: boolean,
) {
  const base = `https://i.ytimg.com/vi/${youtubeId}`;

  const youtubeSources =
    shape === "landscape" && compact
      ? [
          `${base}/hqdefault.jpg`,
          `${base}/mqdefault.jpg`,
          `${base}/hq720.jpg`,
        ]
      : shape === "landscape"
      ? [
          `${base}/maxresdefault.jpg`,
          `${base}/hq720.jpg`,
          `${base}/hqdefault.jpg`,
        ]
      : [
          `${base}/oardefault.jpg`,
          `${base}/hq720.jpg`,
          `${base}/hqdefault.jpg`,
        ];

  const customThumbnail = customThumbnails[youtubeId];

  return customThumbnail
    ? [customThumbnail, ...youtubeSources]
    : youtubeSources;
}

export default function VideoThumbnail({
  youtubeId,
  thumbnail,
  alt,
  className = "",
  shape = "vertical",
  loading = "lazy",
  compact = false,
}: VideoThumbnailProps) {
  const sources = thumbnail ? [thumbnail] : sourcesFor(youtubeId ?? "", shape, compact);
  const [index, setIndex] = useState(0);

  const tryNext = () =>
    setIndex((current) =>
      Math.min(current + 1, sources.length - 1)
    );

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sources[index]}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={tryNext}
      onLoad={(event) => {
        if (event.currentTarget.naturalWidth <= 120) {
          tryNext();
        }
      }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
