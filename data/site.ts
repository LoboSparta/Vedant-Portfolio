
export const profile = {
  name: "Vedant Thakur",
  title: "Video Editor | AI Video Editor",
  headline:
    "Blending video editing, motion graphics and AI-powered creativity.",
  positioning:
    "YouTube & Podcast Editing · Short-form Content · AI-assisted Video Editing · Motion Graphics · Generative AI Visuals",
  location: "Mumbai, India",
  portraitAlt: "Portrait of Vedant Thakur",
} as const;

export const siteDescription =
  "Mumbai-based Video Editor and AI Video Editor specializing in YouTube videos, podcasts, short-form content, AI-assisted video editing, motion graphics, SaaS animations and generative AI visual production.";

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export interface ExperienceItem {
  company: string;
  role: string;
  type: string;
  period: string;
  summary: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "BigBrainCo",
    role: "Video Editor",
    type: "Full-time",
    period: "October 2026 – Present",
    summary:
      "Transitioned internally from BeerBiceps SkillHouse to BigBrainCo, a media agency within the BeerBiceps group. Working across client projects, long-form content, short-form videos and AI-assisted video production.",
    points: [
      "Long-form YouTube videos and educational courses",
      "Short-form content and Instagram Reels",
      "AI-assisted video editing and generative AI visuals",
      "Motion graphics and AI-powered creative workflows",
      "Leading course editing and collaborating with other editors",
      "Client-focused video editing and post-production",
    ],
  },
  {
    company: "BeerBiceps SkillHouse",
    role: "Video Editor",
    type: "Full-time",
    period: "December 2025 – September 2026",
    summary:
      "Worked across advertising, educational content and social media videos, combining conventional video editing with motion graphics and AI-assisted creative production.",
    points: [
      "Instagram Reels, YouTube Shorts and promotional advertisements",
      "AI-assisted video editing and advertising creatives",
      "AI-generated UGC and talking-head creatives",
      "Educational course editing and production",
      "Motion graphics, sound design and colour correction",
      "Masking, tracking and post-production finishing",
      "Collaboration with creative and marketing teams",
    ],
  },
  {
    company: "CreedStar Sports",
    role: "Freelance Video Editor & Content Creator",
    type: "Freelance",
    period: "March 2026 – Present",
    summary:
      "End-to-end social media content production for a cricket academy, from shooting on the ground to publishing the finished videos on Instagram.",
    points: [
      "On-location cricket content shooting",
      "Instagram Reels and training videos",
      "Promotional sports content",
      "Video editing and post-production",
      "Content publishing on Instagram",
    ],
  },
];

export interface ClientItem {
  name: string;
  role: string;
  description: string;
}

export const selectedClients = {
  title: "Selected Client Experience",
  intro:
    "Selected client projects handled as part of my role at BigBrainCo.",
  clients: [
    {
      name: "Forrest Galante",
      role: "Short-form Video Editor",
      description:
        "Edited Instagram Reels, focusing on pacing, visual storytelling and audience engagement.",
    },
    {
      name: "Dr. Divya Cures",
      role: "Lead Video Editor — Educational Course",
      description:
        "Led the course editing process while editing content and coordinating work alongside other editors.",
    },
    {
      name: "PhonePe",
      role: "AI Visual Production",
      description:
        "Created AI-generated visuals using Higgsfield and integrated them into the final YouTube video.",
    },
  ] as ClientItem[],
};

export interface CourseItem {
  name: string;
  detail?: string;
}

export const courseWork = {
  intro:
    "Educational course production and editing experience at BeerBiceps SkillHouse.",
  courses: [
    {
      name: "Content Creation for Business",
    },
    {
      name: "Premiere Pro Basics",
      detail: "Intro slate design and bonus module production.",
    },
  ] as CourseItem[],
};

export const about = {
  paragraphs: [
    "I'm a Mumbai-based Video Editor and AI Video Editor with over two years of hands-on editing experience, including more than a year of professional experience within the BeerBiceps group of companies.",

    "My journey started with editing social media videos on my phone and creating my own YouTube vlogs. That interest developed into a professional career spanning short-form content, advertising, educational courses and long-form video editing.",

    "I specialize in combining traditional video editing workflows with AI-powered creative tools. My work includes AI-assisted video editing, generative AI visuals, motion graphics, SaaS-style animations and advertising creatives. I use tools such as Claude, Higgsfield and ChatGPT to develop visual concepts, generate creative assets and integrate them into finished videos.",

    "I started my professional career at BeerBiceps SkillHouse in December 2025 and transitioned internally to BigBrainCo in October 2026. My work now includes client projects, YouTube videos, educational courses, short-form content and AI-assisted visual production. I've also worked on long-form podcast editing for The Ranveer Show.",

    "I approach AI as an extension of my editing skills rather than a replacement for them. My focus remains on storytelling, pacing, visual consistency and creative execution, while using AI to explore new production techniques and expand creative possibilities.",

    "Alongside my full-time role, I freelance with CreedStar Sports, handling content production from shooting and editing to publishing.",
  ],
};

export const tools = {
  software: [
    "Adobe Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "Photoshop",
    "Canva",
  ],
  ai: [
    "Claude",
    "ChatGPT",
    "Higgsfield",
    "Flow AI",
    "ElevenLabs",
  ],
};

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export const contact: ContactLink[] = [
  {
    label: "Email",
    value: "vedantrthakur27@gmail.com",
    href: "mailto:vedantrthakur27@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/vedant-thakur-027d",
    href: "https://www.linkedin.com/in/vedant-thakur-027d",
  },
  {
    label: "Phone",
    value: "+91 93729 13003",
    href: "tel:+919372913003",
  },
];

export const siteUrl =
  "https://vedant-portfolio-sigma.vercel.app/";
