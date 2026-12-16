import { cn } from "@/lib/utils";

interface IconProps {
  /** Material Symbols ligature name, e.g. "spa". */
  name: string;
  className?: string;
  /** Use the filled glyph variant. */
  filled?: boolean;
}

export default function Icon({ name, className, filled }: IconProps) {
  return (
    <span
      className={cn("material-symbols-outlined", className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  );
}
