import Image from "next/image";
import {
  Award,
  BookOpen,
  Gem,
  GraduationCap,
  Landmark,
  Medal,
  Sparkles,
  Star,
  Target,
  Trophy,
} from "lucide-react";

export const COURSE_ICON_OPTIONS = [
  { value: "medal", label: "Medal (Elite)", defaultColor: "#c2410c" },
  { value: "gem", label: "Diamond / Gem (Gems)", defaultColor: "#eab308" },
  { value: "trophy", label: "Trophy (Champion)", defaultColor: "#c2410c" },
  { value: "star", label: "Star (Explorer / Foundation)", defaultColor: "#eab308" },
  { value: "landmark", label: "Pillars / Landmark (CA)", defaultColor: "#c2410c" },
  { value: "award", label: "Award Ribbon", defaultColor: "#c2410c" },
  { value: "graduation-cap", label: "Graduation Cap", defaultColor: "#c2410c" },
  { value: "book-open", label: "Book Open", defaultColor: "#a16207" },
  { value: "sparkles", label: "Sparkles", defaultColor: "#eab308" },
  { value: "target", label: "Target", defaultColor: "#c2410c" },
] as const;

export function inferCourseIcon(slug?: string | null, iconName?: string | null): string {
  if (iconName && iconName !== "star") return iconName;
  const s = (slug || "").toLowerCase();
  if (s.includes("elite")) return "medal";
  if (s.includes("gem")) return "gem";
  if (s.includes("champion")) return "trophy";
  if (s.includes("ca-foundation")) return "landmark";
  return iconName || "star";
}

export function inferCourseIconColor(icon: string, badgeColor?: string | null): string {
  if (icon === "gem" || icon === "star" || icon === "sparkles") return "#f5b800";
  return badgeColor || "#c2410c";
}

export function CourseIcon({
  logoUrl,
  iconName,
  slug,
  color,
  alt,
  size = 48,
}: {
  logoUrl?: string | null;
  iconName?: string | null;
  slug?: string | null;
  color?: string | null;
  alt: string;
  size?: number;
}) {
  if (logoUrl) {
    return (
      <div
        className="relative mx-auto flex items-center justify-center overflow-hidden rounded-xl"
        style={{ width: size + 8, height: size + 8 }}
      >
        <Image
          src={logoUrl}
          alt={alt}
          width={size + 8}
          height={size + 8}
          className="h-full w-full object-contain"
          unoptimized={logoUrl.startsWith("http")}
        />
      </div>
    );
  }

  const resolved = inferCourseIcon(slug, iconName);
  const strokeColor = inferCourseIconColor(resolved, color);
  const commonProps = {
    size,
    strokeWidth: 2,
    style: { color: strokeColor },
    "aria-hidden": true as const,
  };

  switch (resolved) {
    case "medal":
      return <Medal {...commonProps} fill="rgba(194,65,12,0.12)" />;
    case "gem":
      return <Gem {...commonProps} fill="rgba(245,184,0,0.22)" />;
    case "trophy":
      return <Trophy {...commonProps} fill="rgba(194,65,12,0.14)" />;
    case "award":
      return <Award {...commonProps} fill="rgba(194,65,12,0.12)" />;
    case "graduation-cap":
      return <GraduationCap {...commonProps} />;
    case "book-open":
      return <BookOpen {...commonProps} />;
    case "sparkles":
      return <Sparkles {...commonProps} fill="rgba(245,184,0,0.2)" />;
    case "target":
      return <Target {...commonProps} />;
    case "landmark":
      return <Landmark {...commonProps} fill="rgba(194,65,12,0.10)" />;
    case "star":
    default:
      return <Star {...commonProps} fill="#f5b800" />;
  }
}
