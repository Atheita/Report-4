import { SAR_SLIDES } from '../data/sarSlides';

export const TOTAL_SLIDES = SAR_SLIDES.length;

export interface SectionLink {
  id: 'sampul' | 'konsep' | 'metrik' | 'penutup';
  label: string;
  targetIndex: number;
  rangeStart: number;
  rangeEnd: number;
}

export const SECTION_LINKS: readonly SectionLink[] = [
  { id: 'sampul', label: 'Sampul', targetIndex: 0, rangeStart: 0, rangeEnd: 1 },
  { id: 'konsep', label: 'Konsep', targetIndex: 2, rangeStart: 2, rangeEnd: 5 },
  { id: 'metrik', label: 'Metrik & Brief', targetIndex: 6, rangeStart: 6, rangeEnd: 10 },
  { id: 'penutup', label: 'Referensi', targetIndex: 11, rangeStart: 11, rangeEnd: 12 },
] as const;

export function clampSlideIndex(index: number, total: number = TOTAL_SLIDES): number {
  if (!Number.isFinite(index) || total <= 0) return 0;
  const rounded = Math.trunc(index);
  if (rounded < 0) return 0;
  if (rounded >= total) return total - 1;
  return rounded;
}

export function getNextSlideIndex(currentIndex: number, total: number = TOTAL_SLIDES): number {
  return clampSlideIndex(clampSlideIndex(currentIndex, total) + 1, total);
}

export function getPrevSlideIndex(currentIndex: number, total: number = TOTAL_SLIDES): number {
  return clampSlideIndex(clampSlideIndex(currentIndex, total) - 1, total);
}

export function getProgressPercent(currentIndex: number, total: number = TOTAL_SLIDES): number {
  if (total <= 0) return 0;
  const clamped = clampSlideIndex(currentIndex, total);
  return Math.round(((clamped + 1) / total) * 100);
}

export function getActiveSectionId(currentIndex: number): SectionLink['id'] {
  const clamped = clampSlideIndex(currentIndex);
  for (const section of SECTION_LINKS) {
    if (clamped >= section.rangeStart && clamped <= section.rangeEnd) {
      return section.id;
    }
  }
  return 'sampul';
}

export type SlideKeyAction =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'first' }
  | { type: 'last' }
  | { type: 'exit-presentation' }
  | { type: 'none' };

export function resolveSlideKeyAction(
  key: string,
  options: { isPresenting: boolean; isOverviewOpen: boolean }
): SlideKeyAction {
  if (key === 'Escape') {
    if (options.isOverviewOpen || options.isPresenting) {
      return { type: 'exit-presentation' };
    }
    return { type: 'none' };
  }

  if (options.isOverviewOpen) {
    return { type: 'none' };
  }

  if (key === 'ArrowRight' || key === 'PageDown' || (options.isPresenting && key === ' ')) {
    return { type: 'next' };
  }

  if (key === 'ArrowLeft' || key === 'PageUp') {
    return { type: 'prev' };
  }

  if (key === 'Home') {
    return { type: 'first' };
  }

  if (key === 'End') {
    return { type: 'last' };
  }

  return { type: 'none' };
}
