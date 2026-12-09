import {
  Bot,
  Camera,
  Cloud,
  Database,
  Globe,
  Layers,
  Palette,
  PenTool,
  Share2,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";
import { cn } from "@/lib/cn";

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  globe: Globe,
  "share-2": Share2,
  bot: Bot,
  "trending-up": TrendingUp,
  database: Database,
  "shopping-bag": ShoppingBag,
  palette: Palette,
  layers: Layers,
  "pen-tool": PenTool,
  smartphone: Smartphone,
  cloud: Cloud,
  camera: Camera,
};

export interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

/**
 * Renders the Lucide icon corresponding to a service discipline key.
 */
export function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon aria-hidden="true" className={cn("size-5 shrink-0", className)} />;
}
