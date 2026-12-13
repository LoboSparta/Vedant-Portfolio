
export type Category =
  | "Short-form Content"
  | "Personal Projects"
  | "AI Visual Production";

export type Priority = "featured" | "good" | "secondary";

export type VideoShape = "vertical" | "landscape";

export interface Project {
  id: string;
  title: string;
  category: Category;
  youtubeId: string;
  shape?: VideoShape;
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

export const filters = [
  "All",
  "Short-form Content",
  "Personal Projects",
  "Podcast Editing",
  "AI Visual Production",
] as const;

export type Filter = (typeof filters)[number];

const categoryDefaults: Record<
  Category,
  { description: string; role: string[]; skills: string[] }
> = {
  "Short-form Content": {
    description:
      "Short-form content produced as part of BeerBiceps SkillHouse.",
    role: ["Video Editing", "Post-Production"],
    skills: ["Editing", "Motion Graphics", "Sound Design"],
  },
  "Personal Projects": {
    description:
      "Independent creative projects exploring video editing, motion graphics and AI-powered production.",
    role: ["Creative Production", "Motion Graphics"],
    skills: ["Motion Graphics", "Visual Storytelling"],
  },
  "AI Visual Production": {
    description:
      "Generative AI visuals created and integrated into video content.",
    role: ["AI Visual Production"],
    skills: ["Generative AI", "Visual Storytelling"],
  },
};

export const projects: Project[] = [
  // SHORT-FORM CONTENT

  {
    id: "skillhouse-reel-01",
    title: "Three Levels of Mentorship",
    category: "Short-form Content",
    youtubeId: "G2hLTxG-Cak",
    shape: "vertical",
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
    category: "Short-form Content",
    youtubeId: "TqxdCpAV--o",
    shape: "vertical",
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
    category: "Short-form Content",
    youtubeId: "bay16F71V1Y",
    shape: "vertical",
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
    category: "Short-form Content",
    youtubeId: "atyl-ero9is",
    shape: "vertical",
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
    category: "Short-form Content",
    youtubeId: "dgGBpukQhmw",
    shape: "vertical",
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
    category: "Short-form Content",
    youtubeId: "-552kHvDo_U",
    shape: "vertical",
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
    category: "Short-form Content",
    youtubeId: "T_XluHKHT-4",
    shape: "vertical",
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

  // PERSONAL PROJECTS

  {
    id: "personal-spotify",
    title: "Spotify — SaaS Animation",
    category: "Personal Projects",
    youtubeId: "p8YpLJrnhyo",
    shape: "landscape",
    priority: "featured",
    description:
      "An independent SaaS-style motion graphics project showcasing Spotify's music-listening experience, interface and features using Claude and Fable.",
    role: [
      "Creative Direction",
      "AI-assisted Production",
      "Motion Graphics",
    ],
    skills: [
      "Claude",
      "Fable",
      "SaaS Animation",
      "UI Animation",
    ],
  },
  {
    id: "personal-amazon",
    title: "Amazon — SaaS Animation",
    category: "Personal Projects",
    youtubeId: "aukrskljD6A",
    shape: "landscape",
    priority: "featured",
    description:
      "An independent SaaS-style animation showcasing the Amazon shopping experience and application interface, created using Claude Sonnet.",
    role: [
      "Creative Direction",
      "AI-assisted Production",
      "Motion Graphics",
    ],
    skills: [
      "Claude Sonnet",
      "SaaS Animation",
      "UI Animation",
      "Motion Graphics",
    ],
  },
  {
    id: "personal-youtube-intro",
    title: "YouTube Video Intro / Trailer",
    category: "Personal Projects",
    youtubeId: "uN-NH5z7A94",
    shape: "landscape",
    priority: "good",
    description:
      "A YouTube video intro designed to establish the tone of the content through editing, pacing and visual storytelling.",
    role: ["Video Editing", "Post-Production"],
    skills: [
      "Video Editing",
      "Visual Storytelling",
      "Pacing",
    ],
  },

  // AI VISUAL PRODUCTION

  {
    id: "bigbrain-phonepe",
    title: "PhonePe — AI Visual Production",
    category: "AI Visual Production",
    youtubeId: "HVbe4RgjhS8",
    shape: "vertical",
    priority: "featured",
    brand: "PhonePe",
    description:
      "A showcase of AI-generated visuals created using Higgsfield for a PhonePe YouTube video as part of my role at BigBrainCo. These visuals were integrated into the final video.",
    role: [
      "AI Visual Production",
      "Visual Integration",
    ],
    skills: [
      "Higgsfield",
      "Generative AI",
      "AI-assisted Video Editing",
      "Visual Storytelling",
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
        shape: project.shape ?? "vertical",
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
  if (filter === "Podcast Editing") return [];
  return allProjects.filter(
    (project) => project.category === filter,
  );
}
