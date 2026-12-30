
"use client";

import VideoThumbnail from "./VideoThumbnail";
import type { ResolvedProject } from "@/data/projects";

interface ProjectCardProps {
  project: ResolvedProject;
  onOpen: (project: ResolvedProject) => void;
  variant?: "featured" | "compact";
}

export default function ProjectCard({
  project,
  onOpen,
  variant = "compact",
}: ProjectCardProps) {
  const isFeatured = variant === "featured";
  const isLandscape = project.shape === "landscape";

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Play ${project.title} — ${project.category}`}
      className="group block w-full min-w-0 text-left"
    >
      <div
        className={`relative overflow-hidden rounded-[4px] border border-line bg-card transition-colors duration-500 ease-editorial group-hover:border-accent/70 group-focus-visible:border-accent/70 ${
          isLandscape ? "aspect-video" : "aspect-[9/16]"
        }`}
      >
        <VideoThumbnail
          youtubeId={project.youtubeId}
          thumbnail={project.thumbnail}
          alt=""
          shape={project.shape}
          className="transition-transform duration-700 ease-editorial group-hover:scale-[1.05]"
        />

        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

        <span
          className={`pointer-events-none absolute bottom-3 left-3 flex items-center justify-center rounded-full bg-black/55 text-ink backdrop-blur-sm transition-all duration-300 ease-editorial group-hover:scale-110 group-hover:bg-accent group-hover:text-paper group-focus-visible:bg-accent group-focus-visible:text-paper ${
            isFeatured ? "h-11 w-11" : "h-9 w-9"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`ml-0.5 ${
              isFeatured ? "h-4 w-4" : "h-3.5 w-3.5"
            }`}
            fill="currentColor"
          >
            <path d="M8 5.5v13l11-6.5-11-6.5z" />
          </svg>
        </span>
      </div>

      <div className="mt-3 flex flex-col items-start gap-1.5">
        <h3
          className={`font-display break-words font-semibold tracking-[-0.01em] text-ink ${
            isFeatured ? "text-base sm:text-lg" : "text-sm"
          }`}
        >
          {project.title}
        </h3>

        <span
          className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 ${
            isFeatured
              ? "text-xs text-accent"
              : "text-[11px] text-muted"
          }`}
        >
          <span>{project.workflow ?? project.category}</span>
          {project.metric && (
            <span className="whitespace-nowrap font-semibold text-accent">
              {project.metric}
            </span>
          )}
        </span>
      </div>
    </button>
  );
}
