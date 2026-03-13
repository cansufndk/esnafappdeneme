import * as LucideIcons from "lucide-react";

interface CategoryIconProps {
  name: string;
  className?: string;
}

export default function CategoryIcon({ name, className }: CategoryIconProps) {
  // @ts-ignore - Lucide icon dynamic access
  const Icon = LucideIcons[name] as React.ElementType;
  
  if (!Icon) return <LucideIcons.Store className={className} />;
  
  return <Icon className={className} />;
}
