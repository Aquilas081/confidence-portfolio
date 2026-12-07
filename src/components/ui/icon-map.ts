import {
  Award,
  Bot,
  Brain,
  Briefcase,
  Building2,
  ChartLine,
  Code2,
  Database,
  GraduationCap,
  Home,
  Layers,
  Scale,
  Search,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";

/**
 * Single mapping from content-layer icon keys to real components, so content
 * files stay free of JSX imports and the tree-shaker can see every icon used.
 */
const registry: Record<string, LucideIcon> = {
  brain: Brain,
  code: Code2,
  chart: ChartLine,
  scale: Scale,
  shield: ShieldCheck,
  layers: Layers,
  terminal: Terminal,
  bot: Bot,
  database: Database,
  search: Search,
  briefcase: Briefcase,
  home: Home,
  building: Building2,
  cap: GraduationCap,
  award: Award,
};

export function getIcon(name: string): LucideIcon {
  return registry[name] ?? Layers;
}

export { registry as iconRegistry };
