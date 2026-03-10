import { icons } from "lucide-react";

type IconName = keyof typeof icons;

export function CategoryIcon({ name }: { name: IconName }) {
  const Icon = icons[name];

  if (!Icon) return null;

  return <Icon className="size-5" />;
}