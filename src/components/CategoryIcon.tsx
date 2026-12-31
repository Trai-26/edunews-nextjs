import {
  BookOpen,
  Cpu,
  Globe,
  GraduationCap,
  Landmark,
  Lightbulb,
  Newspaper,
} from "lucide-react";

interface Props {
  name: string;
  className?: string;
}

export function CategoryIcon({ name, className = "h-4 w-4" }: Props) {
  switch (name) {
    case "graduation-cap":
      return <GraduationCap className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "lightbulb":
      return <Lightbulb className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "book-open":
      return <BookOpen className={className} />;
    default:
      return <Newspaper className={className} />;
  }
}
