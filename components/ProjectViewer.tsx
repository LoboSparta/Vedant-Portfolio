
"use client";

import { useCallback, useEffect, useRef } from "react";
import type { ResolvedProject } from "@/data/projects";
import VideoThumbnail from "./VideoThumbnail";

interface ProjectViewerProps {
  project: ResolvedProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProjectViewer({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectViewerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext],
  );

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleKeyDown]);

  if (!project) return null;

  const isLandscape = project.shape === "landscape";

  const isInstagram = Boolean(project.instagramId);
  const watchUrl = project.instagramId
    ? `https://www.instagram.com/reel/${project.instagramId}/`
    : `https://www.youtube.com/watch?v=${project.youtubeId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  const watchLabel = isInstagram ? "Watch on Instagram" : "Watch on YouTube";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title}, ${project.category}`}
      className="viewer-overlay fixed inset-0 z-50 overflow-y-auto bg-black/85 px-3 py-4 backdrop-blur-sm sm:px-6 sm:py-8"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`viewer-panel mx-auto w-full rounded-[6px] border border-line bg-raise ${
          isLandscape ? "max-w-6xl" : "max-w-5xl"
        }`}
      >
        {/* TOP BAR */}

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-6">
          <p className="label">{project.category}</p>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              Prev
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              Next
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="ml-1 rounded-full border border-line px-4 py-1.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Close
            </button>
          </div>
        </div>

        {/* VIDEO AND PROJECT DETAILS */}

        <div
          className={`grid gap-0 ${
            isLandscape
              ? "lg:grid-cols-[minmax(0,1fr)_300px]"
              : "md:grid-cols-[minmax(0,1fr)_300px]"
          }`}
        >
          {/* VIDEO PLAYER */}

          <div className="flex min-w-0 items-center justify-center bg-black p-3 sm:p-6">
            <div
              className={`relative overflow-hidden rounded-[3px] bg-black ${
                isLandscape
                  ? "aspect-video w-full"
                  : "aspect-[9/16] w-full max-w-[min(360px,32.625vh)]"
              }`}
            >
              {isInstagram ? (
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${watchLabel}: ${project.title} (opens in a new tab)`}
                  className="group absolute inset-0 block"
                >
                  <VideoThumbnail
                    thumbnail={project.thumbnail}
                    alt=""
                    shape={project.shape}
                    loading="eager"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/85 to-transparent" />
                  <span className="absolute inset-x-2 bottom-3 flex min-h-[44px] items-center justify-center rounded-full bg-accent px-2 py-2 text-center text-sm font-semibold text-paper transition-colors group-hover:bg-ink">
                    {watchLabel}
                  </span>
                </a>
              ) : (
                <iframe
                  key={project.id}
                  src={embedUrl}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              )}
            </div>
          </div>

          {/* PROJECT DETAILS */}

          <div
            className={`min-w-0 break-words border-t border-line p-5 sm:p-6 ${
              isLandscape
                ? "lg:border-l lg:border-t-0"
                : "md:border-l md:border-t-0"
            }`}
          >
            <h2 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
              {project.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center text-sm text-muted underline underline-offset-4 hover:text-ink"
            >
              {watchLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            {project.brand && (
              <div className="mt-6">
                <p className="label">Published on</p>

                <p className="mt-2 text-sm text-ink">
                  {project.brand}
                </p>
              </div>
            )}

            <div className="mt-6">
              <p className="label">Role</p>

              <p className="mt-2 text-sm text-ink">
                {project.role.join(" · ")}
              </p>
            </div>

            <div className="mt-6">
              <p className="label">Skills</p>

              <ul className="mt-2 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
