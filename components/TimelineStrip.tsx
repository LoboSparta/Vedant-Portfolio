
import VideoThumbnail from "./VideoThumbnail";
import { getProjects } from "@/data/projects";
import { longFormCollection } from "@/data/longform";

type Clip =
  | { kind: "tall"; id: string }
  | { kind: "wide"; id: string };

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

export default function TimelineStrip() {
  const projects = getProjects().filter(
    (project) =>
      project.featured || project.shape === "landscape"
  );

  const podcasts = longFormCollection.episodes
    .slice(0, 2)
    .map((episode) => episode.id);

  const clips: Clip[] = [];

  projects.forEach((project, index) => {
    clips.push({
      kind:
        project.shape === "landscape" ? "wide" : "tall",
      id: project.youtubeId,
    });

    const podcastIndex = Math.floor(index / 2);

    if (index % 2 === 1 && podcasts[podcastIndex]) {
      clips.push({
        kind: "wide",
        id: podcasts[podcastIndex],
      });
    }
  });

  const copies = [0, 1, 2, 3];

  return (
    <div className="strip" aria-hidden="true">
      {/* VIDEO TRACK */}

      <div className="strip-row">
        <span className="strip-gutter">V1</span>

        <div className="playhead" />

        <div className="track py-3">
          {copies.map((copy) => (
            <div key={copy} className="track-segment flex shrink-0">
              {clips.map((clip, index) => (
                <div
                  key={`${copy}-${clip.id}-${index}`}
                  className={`clip ${
                    clip.kind === "tall"
                      ? "clip-tall"
                      : "clip-wide"
                  }`}
                >
                  <VideoThumbnail
                    youtubeId={clip.id}
                    alt=""
                    loading="eager"
                    shape={
                      clip.kind === "tall"
                        ? "vertical"
                        : "landscape"
                    }
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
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
