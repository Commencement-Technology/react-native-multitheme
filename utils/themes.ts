import { Theme as AppTheme } from "@/providers/theme-provider";

export const themes: {
  name: AppTheme;
  label: string;
  colorClass: string;
  borderColorClass: string;
}[] = [
  {
    name: "default",
    label: "Default Abyss",
    colorClass: "bg-AbyssalDepths-500",
    borderColorClass: "border-AbyssalDepths-500",
  },
  {
    name: "ember",
    label: "Fiery Ember",
    colorClass: "bg-EmberGlow-500",
    borderColorClass: "border-EmberGlow-500",
  },
  {
    name: "moss",
    label: "Malignant Moss",
    colorClass: "bg-MalignantMoss-500",
    borderColorClass: "border-MalignantMoss-500",
  },
  {
    name: "crimson",
    label: "Crimson Bloom",
    colorClass: "bg-CrimsonBloom-500",
    borderColorClass: "border-CrimsonBloom-500",
  },
  {
    name: "golden",
    label: "Golden Hour",
    colorClass: "bg-GoldenHour-500",
    borderColorClass: "border-GoldenHour-500",
  },
];
