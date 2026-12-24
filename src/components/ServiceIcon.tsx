import {
  Home,
  GraduationCap,
  Building2,
  Sprout,
  Landmark,
} from "lucide-react";
import type { LoanIconKey } from "@/types";

interface ServiceIconProps {
  icon: LoanIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = "w-6 h-6" }: ServiceIconProps) {
  switch (icon) {
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "sprout":
      return <Sprout className={className} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={className} aria-hidden="true" />;
  }
}
