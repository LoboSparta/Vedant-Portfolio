
"use client";

import { useMemo, useState } from "react";
import CategoryFilter from "./CategoryFilter";
import LongFormCollection from "./LongFormCollection";
import ProjectCard from "./ProjectCard";
import ProjectViewer from "./ProjectViewer";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

import {
  filterProjects,
  filters,
  getProjects,
  type Filter,
  type ResolvedProject,
} from "@/data/projects";

import { longFormCollection } from "../data/longform";

export default function ProjectGrid() {
  const allProjects = useMemo(() => getProjects(), []);

  const [activeFilter, setActiveFilter] =
    useState<Filter>("All");

  const [openIndex, setOpenIndex] =
    useState<number | null>(null);

  const visible = useMemo(
    () => filterProjects(allProjects, activeFilter),
    [allProjects, activeFilter],
  );

  const episodeCount = longFormCollection.episodes.length;

  const counts = useMemo(() => {
    const entries = filters.map((filter) => [
      filter,
      filterProjects(allProjects, filter).length,
    ]);

    const byFilter = Object.fromEntries(entries) as Record<
      Filter,
      number
    >;

    byFilter.All = allProjects.length + episodeCount;
    byFilter["Podcast Editing"] = episodeCount;

    return byFilter;
  }, [allProjects, episodeCount]);

  const shortForm = visible.filter(
    (project) => project.category === "Short-form Content",
  );

  const youtubeVideos = visible.filter(
    (project) => project.category === "YouTube Videos",
  );

  const personalProjects = visible.filter(
    (project) => project.category === "Personal Projects",
  );

  const aiVisualProjects = visible.filter(
    (project) => project.category === "AI Visual Production",
  );

  const featuredShortForm = shortForm.filter(
    (project) => project.featured,
  );

  const remainingShortForm = shortForm.filter(
    (project) => !project.featured,
  );

  const showPodcasts =
    activeFilter === "All" ||
    activeFilter === "Podcast Editing";

  const openProject = (project: ResolvedProject) =>
    setOpenIndex(
      visible.findIndex((item) => item.id === project.id),
    );

  const step = (direction: 1 | -1) =>
    setOpenIndex((current) =>
      current === null || visible.length === 0
        ? null
        : (current + direction + visible.length) %
          visible.length,
    );

  const handleFilterChange = (filter: Filter) => {
    setActiveFilter(filter);
    setOpenIndex(null);
  };

  return (
    <section
      id="work"
      className="shell scroll-mt-24 py-16 md:py-24"
    >
      <SectionHeading
        title="Selected Work"
        description="A collection of YouTube videos, short-form content, podcast editing, AI-assisted visuals and motion graphics."
        aside={
          <CategoryFilter
            active={activeFilter}
            onChange={handleFilterChange}
            counts={counts}
          />
        }
      />

      <div key={activeFilter} className="fade-in">

        {/* SHORT-FORM CONTENT */}

        {shortForm.length > 0 && (
          <div className="mt-10 md:mt-14">
            <Reveal>
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Short-form Content
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Reels, promotional advertisements,
                  motion graphics and AI-assisted videos
                  produced for clients and professional projects.
                </p>
              </div>
            </Reveal>

            {featuredShortForm.length > 0 && (
              <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
                {featuredShortForm.map((project, index) => (
                  <Reveal
                    key={project.id}
                    delay={Math.min(index, 3) * 70}
                    className={
                      index % 3 === 1 ? "md:mt-16" : ""
                    }
                  >
                    <ProjectCard
                      project={project}
                      onOpen={openProject}
                      variant="featured"
                    />
                  </Reveal>
                ))}
              </div>
            )}

            {remainingShortForm.length > 0 && (
              <>
                <div className="mt-12 flex items-center gap-4 md:mt-16">
                  <p className="label shrink-0">
                    More short-form work
                  </p>
                  <span className="h-px w-full bg-line" />
                </div>

                <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6">
                  {remainingShortForm.map(
                    (project, index) => (
                      <Reveal
                        key={project.id}
                        delay={Math.min(index, 4) * 50}
                      >
                        <ProjectCard
                          project={project}
                          onOpen={openProject}
                        />
                      </Reveal>
                    ),
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* YOUTUBE VIDEOS */}

        {youtubeVideos.length > 0 && (
          <div
            id="youtube-videos"
            className={activeFilter === "All" ? "mt-20 scroll-mt-24 md:mt-28" : "mt-10 scroll-mt-24 md:mt-14"}
          >
            <Reveal>
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  YouTube Videos
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Selected long-form YouTube projects I edited.
                </p>
              </div>
            </Reveal>
            <div className="grid min-w-0 grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2">
              {youtubeVideos.map((project, index) => (
                <Reveal key={project.id} delay={index * 70} className="min-w-0">
                  <ProjectCard project={project} onOpen={openProject} variant="featured" />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* PERSONAL PROJECTS */}

        {personalProjects.length > 0 && (
          <div
            className={
              activeFilter === "All"
                ? "mt-20 md:mt-28"
                : "mt-10 md:mt-14"
            }
          >
            <Reveal>
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Personal Projects
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Independent creative projects exploring
                  SaaS animations, AI-powered motion
                  graphics and video editing.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2">
              {personalProjects.map((project, index) => (
                <Reveal
                  key={project.id}
                  delay={Math.min(index, 3) * 70}
                >
                  <ProjectCard
                    project={project}
                    onOpen={openProject}
                    variant="featured"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* PODCAST EDITING */}

        {showPodcasts && (
          <div
            className={
              activeFilter === "All"
                ? "mt-20 md:mt-28"
                : "mt-10 md:mt-14"
            }
          >
            <Reveal>
              <LongFormCollection />
            </Reveal>
          </div>
        )}

        {/* AI VISUAL PRODUCTION */}

        {aiVisualProjects.length > 0 && (
          <div
            className={
              activeFilter === "All"
                ? "mt-20 md:mt-28"
                : "mt-10 md:mt-14"
            }
          >
            <Reveal>
              <div className="mb-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  AI Visual Production
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Generative AI visuals created for
                  professional video projects and
                  integrated into finished content.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 md:gap-x-8">
              {aiVisualProjects.map((project, index) => (
                <Reveal
                  key={project.id}
                  delay={Math.min(index, 3) * 70}
                >
                  <ProjectCard
                    project={project}
                    onOpen={openProject}
                    variant="featured"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {visible.length === 0 && !showPodcasts && (
          <p className="mt-12 text-sm text-muted">
            No projects in this category yet.
          </p>
        )}
      </div>

      <ProjectViewer
        project={
          openIndex === null
            ? null
            : visible[openIndex] ?? null
        }
        onClose={() => setOpenIndex(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </section>
  );
}
