
export interface LongFormEpisode {
  id: string;
  title?: string;
}

export const longFormCollection = {
  title: "The Ranveer Show — Podcast Editing",
  description:
    "Edited full-length podcast conversations for The Ranveer Show as part of the BeerBiceps team, focusing on pacing, continuity, storytelling and a polished viewing experience.",

  episodes: [
    { id: "_L2cqQayZSo" },
    { id: "GRvShUB2XBc" },
    { id: "ZMg5MbaXmcw" },
    { id: "Q_BzkN397aA" },
  ] as LongFormEpisode[],
};

export function episodeLabel(
  episode: LongFormEpisode,
  index: number,
): string {
  return episode.title ?? `Episode ${index + 1}`;
}
