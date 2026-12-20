type Project = Readonly<{
  title: string;
  description?: string;
  status?: string;
}>;

export const projects: readonly Project[] = [
  {
    title: "Lucent",
    description: "Interactive mathematical visualization and learning platform",
    status: "Planned",
  },
  { title: "Machine Learning Experiments", status: "Ongoing exploration" },
  { title: "Shelf Sync" },
  { title: "AI Companion" },
  { title: "Original Game", status: "Future project" },
];
