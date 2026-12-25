import {
  AppWindow,
  AudioLines,
  Blocks,
  ChartNoAxesCombined,
  DatabaseZap,
  FileLock2,
  Gamepad2,
  Glasses,
  MessagesSquare,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon as IconName } from "@/lib/content";

const icons: Record<IconName, LucideIcon> = {
  mobile: Smartphone,
  web: AppWindow,
  game: Gamepad2,
  avai: AudioLines,
  chat: MessagesSquare,
  analytics: ChartNoAxesCombined,
  engineering: DatabaseZap,
  blockchain: Blocks,
  arvr: Glasses,
  pdf: FileLock2,
};

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden strokeWidth={1.6} className={className} />;
}
