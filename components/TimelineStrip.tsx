
"use client";

import { useEffect, useRef } from "react";
import VideoThumbnail from "./VideoThumbnail";
import { getProjects } from "@/data/projects";
import { longFormCollection } from "@/data/longform";

type Clip = {
  kind: "tall" | "wide";
  youtubeId?: string;
  thumbnail?: string;
};

/* AUDIO WAVEFORM */

const WAVE_BARS = 300;
const WAVE_STEP = 5;
const WAVE_HEIGHT = 40;

function wavePath(): string {
  const mid = WAVE_HEIGHT / 2;
  let d = "";

  for (let i = 0; i < WAVE_BARS; i += 1) {
    const envelope = Math.abs(
      Math.sin(i * 0.19) * Math.cos(i * 0.043 + 1)
    );

    const texture = ((i * 7) % 5) / 4;
    const half = 2 + Math.round(envelope * 13 + texture * 4);
    const x = i * WAVE_STEP + 2;

    d += `M${x} ${mid - half}V${mid + half}`;
  }

  return d;
}

function Waveform() {
  const width = WAVE_BARS * WAVE_STEP;

  return (
    <svg
      preserveAspectRatio="none"
      className="wave"
      width={width}
      height={WAVE_HEIGHT}
      viewBox={`0 0 ${width} ${WAVE_HEIGHT}`}
      aria-hidden="true"
    >
      <path
        d={wavePath()}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ANIMATED PORTFOLIO TIMELINE */

const GAP = 12;
const CYCLE_MS = 90_000;

const projects = getProjects().filter(
  (project) => project.featured || project.shape === "landscape",
);

const podcasts = longFormCollection.episodes.slice(0, 2).map((episode) => episode.id);

const clips: Clip[] = [];
projects.forEach((project, index) => {
  clips.push({
    kind: project.shape === "landscape" ? "wide" : "tall",
    youtubeId: project.youtubeId,
    thumbnail: project.thumbnail,
  });
  const podcastIndex = Math.floor(index / 2);
  if (index % 2 === 1 && podcasts[podcastIndex]) {
    clips.push({ kind: "wide", youtubeId: podcasts[podcastIndex] });
  }
});

const ratio = (clip: Clip) => clip.kind === "tall" ? 9 / 16 : 16 / 9;
const periodRatio = clips.reduce((sum, clip) => sum + ratio(clip), 0);
const periodGap = clips.length * GAP;

// Calculate a static initial layout too: the filmstrip is visible before
// hydration, when motion is reduced, and even if animation never starts.
const copies = [0, 1, 2, 3];
const cells = copies.flatMap((copy) => {
  let widthRatio = copy * periodRatio;
  let gap = copy * periodGap;
  return clips.map((clip, index) => {
    const cell = { clip, key: `${copy}-${index}`, widthRatio, gap };
    widthRatio += ratio(clip);
    gap += GAP;
    return cell;
  });
});

function VideoTrack() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    const tiles = Array.from(
      rail.querySelectorAll<HTMLElement>(".video-clip"),
      (element, index) => ({
        element,
        cell: cells[index],
        baseLeft: 0,
        tileWidth: 0,
        near: null as boolean | null,
      }),
    );
    if (!tiles.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const started = performance.now();
    let height = 0;
    let width = 0;
    let period = 0;
    let frame = 0;
    let inView = false;

    // Move ordinary positioned DOM tiles, never a wide transform/composited
    // layer. Offscreen tiles stay clipped in a viewport-sized container.
    // WebKit can discard large animated surfaces while the page is scrolled.
    const paint = (now: number) => {
      if (period <= 0) return;
      const phase = reduced.matches
        ? 0
        : (Math.max(0, now - started) % CYCLE_MS) / CYCLE_MS;
      const offset = phase * period;
      for (const tile of tiles) {
        const left = tile.baseLeft - offset;
        // Only reposition tiles in or near the viewport. Geometry is cached
        // on resize; visibility is written only when a tile enters or exits.
        const near = left + tile.tileWidth >= -430 && left <= width + 430;
        if (near) {
          tile.element.style.left = `${left.toFixed(3)}px`;
        }
        if (near !== tile.near) {
          tile.element.style.visibility = near ? "visible" : "hidden";
          tile.near = near;
        }
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (!inView || document.hidden || reduced.matches) return;
      // Follow the display refresh cadence rather than rounding it down to
      // 30 fps. A 33 ms threshold can accidentally skip two 60 Hz frames,
      // producing alternating holds and jumps even on a fast phone.
      paint(now);
      frame = window.requestAnimationFrame(tick);
    };

    const syncViewport = () => {
      const rect = rail.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      const resumed = visible && !inView;
      inView = visible;
      if (!inView || document.hidden || reduced.matches) {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        if (reduced.matches) paint(performance.now());
        return;
      }
      // Force an actual paint immediately after scrolling back; never rely
      // on the browser retaining an animated layer while the track is away.
      if (resumed || !frame) paint(performance.now());
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const measure = () => {
      height = tiles[0].element.getBoundingClientRect().height;
      width = rail.clientWidth;
      period = periodRatio * height + periodGap;
      for (const tile of tiles) {
        tile.baseLeft = tile.cell.widthRatio * height + tile.cell.gap;
        tile.tileWidth = ratio(tile.cell.clip) * height;
      }
      paint(performance.now());
      syncViewport();
    };

    measure();
    const observer = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(measure)
      : null;
    observer?.observe(rail);
    window.addEventListener("scroll", syncViewport, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("pageshow", measure);
    document.addEventListener("visibilitychange", measure);
    if (reduced.addEventListener) reduced.addEventListener("change", measure);
    else reduced.addListener(measure);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", syncViewport);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", measure);
      document.removeEventListener("visibilitychange", measure);
      if (reduced.removeEventListener) reduced.removeEventListener("change", measure);
      else reduced.removeListener(measure);
    };
  }, []);

  return (
    <div ref={track} className="video-track">
      {cells.map(({ clip, key, widthRatio, gap }) => (
        <div
          key={key}
          className={`clip video-clip ${clip.kind === "tall" ? "clip-tall" : "clip-wide"}`}
          style={{ left: `calc(var(--clip-h) * ${widthRatio} + ${gap}px)` }}
        >
          <VideoThumbnail
            youtubeId={clip.youtubeId}
            thumbnail={clip.thumbnail}
            alt=""
            loading="eager"
            compact
            shape={clip.kind === "tall" ? "vertical" : "landscape"}
          />
        </div>
      ))}
    </div>
  );
}

export default function TimelineStrip() {
  return (
    <div className="strip" aria-hidden="true">
      {/* VIDEO TRACK */}
      <div className="strip-row">
        <span className="strip-gutter">V1</span>
        <div className="playhead" />
        <VideoTrack />
      </div>

      {/* AUDIO TRACK */}
      <div className="strip-row border-t border-line">
        <span className="strip-gutter">A1</span>
        <div className="track track-slow py-2">
          {copies.map((copy) => (
            <div key={copy} className="track-segment shrink-0">
              <Waveform />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
