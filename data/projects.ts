
export type Category = "Reels" | "AI Ads";

export type Priority = "featured" | "good" | "secondary";

export interface Project {
  id: string;
  title: string;
  category: Category;
  youtubeId: string;
  featured?: boolean;
  priority?: Priority;
  brand?: string;
  description?: string;
  role?: string[];
  skills?: string[];
}

export interface ResolvedProject
  extends Required<Omit<Project, "featured" | "brand">> {
  featured: boolean;
  brand?: string;
}

export const filters = ["All", "Reels", "AI Ads", "Long-Form"] as const;

export type Filter = (typeof filters)[number];

const categoryDefaults: Record<
  Category,
  { description: string; role: string[]; skills: string[] }
> = {
  Reels: {
    description:
      "Short-form vertical edit produced at BeerBiceps SkillHouse for Instagram Reels and YouTube Shorts.",
    role: ["Video Editing", "Post-Production"],
    skills: ["Editing", "Subtitles", "Sound Design", "Color Correction"],
  },
  "AI Ads": {
    description:
      "Advertising creative produced at BeerBiceps SkillHouse, combining AI-assisted visuals with editing and motion graphics.",
    role: ["Video Editing", "Motion Graphics", "AI-assisted Creative"],
    skills: [
      "Editing",
      "Motion Graphics",
      "AI-assisted Visuals",
      "Sound Design",
    ],
  },
};

export const projects: Project[] = [
  {
    id: "skillhouse-reel-01",
    title: "Three Levels of Mentorship",
    category: "Reels",
    youtubeId: "G2hLTxG-Cak",
    priority: "featured",
    brand: "BeerBiceps SkillHouse",
    description:
      "An educational short-form video explaining three levels of mentorship through motion graphics and visual storytelling.",
    role: ["Video Editing", "Motion Graphics"],
    skills: [
      "Motion Graphics",
      "Visual Storytelling",
      "Short-form Editing",
    ],
  },
  {
    id: "skillhouse-ad-01",
    title: "Content Empire — Promotional Ad",
    category: "AI Ads",
    youtubeId: "TqxdCpAV--o",
    priority: "featured",
    brand: "BeerBiceps SkillHouse",
    description:
      "A promotional video for the Content Empire program, combining motion graphics with AI-assisted visuals.",
    role: [
      "Video Editing",
      "Motion Graphics",
      "AI Visual Production",
    ],
    skills: [
      "Advertising",
      "Motion Graphics",
      "AI-assisted Visuals",
    ],
  },
  {
    id: "skillhouse-ad-02",
    title: "Multi-Style AI Ad",
    category: "AI Ads",
    youtubeId: "bay16F71V1Y",
    priority: "featured",
    brand: "BeerBiceps SkillHouse",
    description:
      "An advertisement combining AI-assisted visuals across multiple artistic styles.",
    role: ["Video Editing", "AI Visual Production"],
    skills: [
      "Advertising",
      "AI-assisted Visuals",
      "Visual Storytelling",
    ],
  },
  {
    id: "skillhouse-reel-02",
    title: "TAU Robotics",
    category: "Reels",
    youtubeId: "atyl-ero9is",
    priority: "good",
    brand: "Dhaanessh.ai",
    description:
      "A technology-focused short-form video featuring TAU Robotics, combining motion graphics and AI-assisted visuals. Produced as part of BeerBiceps SkillHouse.",
    role: [
      "Video Editing",
      "Motion Graphics",
      "AI Visual Production",
    ],
    skills: [
      "Short-form Editing",
      "Motion Graphics",
      "AI-assisted Visuals",
    ],
  },
  {
    id: "skillhouse-ad-03",
    title: "Claude Workshop — Promotional Ad",
    category: "AI Ads",
    youtubeId: "dgGBpukQhmw",
    priority: "good",
    brand: "Dhaanessh.ai",
    description:
      "A promotional advertisement for a Claude workshop, combining motion graphics and AI-assisted visuals. Produced as part of BeerBiceps SkillHouse.",
    role: [
      "Video Editing",
      "Motion Graphics",
      "AI Visual Production",
    ],
    skills: [
      "Advertising",
      "Motion Graphics",
      "AI-assisted Visuals",
    ],
  },
  {
    id: "skillhouse-ad-04",
    title: "AI-Assisted Promotional Ad",
    category: "AI Ads",
    youtubeId: "-552kHvDo_U",
    priority: "good",
    brand: "BeerBiceps SkillHouse",
    description:
      "A promotional advertisement incorporating AI-assisted visuals.",
    role: ["Video Editing", "AI Visual Production"],
    skills: ["Advertising", "AI-assisted Visuals"],
  },
  {
    id: "skillhouse-reel-03",
    title: "AI-Generated Motion Graphics Reel",
    category: "Reels",
    youtubeId: "T_XluHKHT-4",
    priority: "featured",
    brand: "BeerBiceps SkillHouse",
    description:
      "A short-form video created entirely using Claude, primarily featuring motion graphics generated with provided creative resources.",
    role: ["AI-assisted Production", "Motion Graphics"],
    skills: [
      "Claude AI",
      "Motion Graphics",
      "AI-assisted Production",
    ],
  },
];

const priorityRank: Record<Priority, number> = {
  featured: 0,
  good: 1,
  secondary: 2,
};

export function getProjects(): ResolvedProject[] {
  return projects
    .map((project) => {
      const defaults = categoryDefaults[project.category];
      const priority = project.priority ?? "good";

      return {
        ...project,
        priority,
        featured: project.featured ?? priority === "featured",
        description: project.description ?? defaults.description,
        role: project.role ?? defaults.role,
        skills: project.skills ?? defaults.skills,
      };
    })
    .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority]);
}

export function filterProjects(
  allProjects: ResolvedProject[],
  filter: Filter,
): ResolvedProject[] {
  if (filter === "All") return allProjects;
  if (filter === "Long-Form") return [];
  return allProjects.filter((project) => project.category === filter);
}
