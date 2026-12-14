import type { Dictionary } from '../i18n';
import { site } from './site';

export interface StatItem {
  key: keyof Dictionary['stats'];
  value: number;
  suffix: string;
  label: string;
}

/** Key figures shown in the hero and "Why ALSTAR". Unconfirmed (`null`) figures are left out. */
export function visibleStats(t: Dictionary): StatItem[] {
  const { stats } = site;
  const all: { key: StatItem['key']; value: number | null; suffix: string }[] = [
    { key: 'years', value: stats.years, suffix: '+' },
    { key: 'facility', value: stats.facilityM2, suffix: '+' },
    { key: 'projects', value: stats.projects, suffix: '' },
    { key: 'team', value: stats.team, suffix: '+' },
  ];
  return all
    .filter((s): s is typeof s & { value: number } => s.value !== null)
    .map((s) => ({ ...s, label: t.stats[s.key] }));
}

/** "Why ALSTAR" shows the shared figures followed by its own extra ones. */
export function whyStats(t: Dictionary): StatItem[] {
  const { stats } = site;
  const extra: { key: StatItem['key']; value: number; suffix: string }[] = [
    { key: 'exportCountries', value: stats.exportCountries, suffix: '+' },
    { key: 'completedObjects', value: stats.completedObjects, suffix: '+' },
    { key: 'warranty', value: stats.warrantyYears, suffix: '+' },
    { key: 'colors', value: stats.colors, suffix: '+' },
  ];
  return [...visibleStats(t), ...extra.map((s) => ({ ...s, label: t.stats[s.key] }))];
}
