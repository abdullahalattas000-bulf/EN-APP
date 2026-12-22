import type { IconName } from '@/components/icon';
import { Palette } from '@/constants/theme';

/** Icon and colour for each reading / listening topic, so rows are easy to tell apart. */
const STYLES: Record<string, { icon: IconName; color: string }> = {
  daily: { icon: 'sun', color: Palette.yellow },
  travel: { icon: 'plane', color: Palette.sky },
  work: { icon: 'briefcase', color: Palette.orange },
  health: { icon: 'heart-pulse', color: Palette.coral },
  culture: { icon: 'landmark', color: Palette.lavender },
  tech: { icon: 'cpu', color: Palette.lime },
  voa: { icon: 'newspaper', color: Palette.sky },
  mine: { icon: 'clipboard-paste', color: Palette.lavender },
};

export function categoryStyle(category: string) {
  return STYLES[category] ?? { icon: 'text' as IconName, color: Palette.lavender };
}
