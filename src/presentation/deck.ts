export const TOTAL_SLIDES = 10;

export type NavigationDirection = 'next' | 'prev' | 'none';

export interface SlideState {
  currentIndex: number;
  totalSlides: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  progressPercent: number;
  counterLabel: string;
}

export function clampSlideIndex(index: number, totalSlides: number = TOTAL_SLIDES): number {
  if (!Number.isFinite(index)) {
    return 0;
  }
  return Math.max(0, Math.min(totalSlides - 1, Math.trunc(index)));
}

export function getSlideState(currentIndex: number, totalSlides: number = TOTAL_SLIDES): SlideState {
  const safeIndex = clampSlideIndex(currentIndex, totalSlides);
  return {
    currentIndex: safeIndex,
    totalSlides,
    canGoPrev: safeIndex > 0,
    canGoNext: safeIndex < totalSlides - 1,
    progressPercent: Math.round(((safeIndex + 1) / totalSlides) * 100),
    counterLabel: `${safeIndex + 1} / ${totalSlides}`,
  };
}

export function stepSlide(
  currentIndex: number,
  direction: NavigationDirection,
  totalSlides: number = TOTAL_SLIDES
): number {
  const safeIndex = clampSlideIndex(currentIndex, totalSlides);
  if (direction === 'next') {
    return clampSlideIndex(safeIndex + 1, totalSlides);
  }
  if (direction === 'prev') {
    return clampSlideIndex(safeIndex - 1, totalSlides);
  }
  return safeIndex;
}

export type KeyAction = 'next' | 'prev' | 'fullscreen' | 'home' | 'end' | 'none';

export function mapKeyToAction(key: string, code?: string): KeyAction {
  if (key === 'ArrowRight' || key === 'PageDown' || key === ' ' || code === 'Space') {
    return 'next';
  }
  if (key === 'ArrowLeft' || key === 'PageUp') {
    return 'prev';
  }
  if (key === 'f' || key === 'F') {
    return 'fullscreen';
  }
  if (key === 'Home') {
    return 'home';
  }
  if (key === 'End') {
    return 'end';
  }
  return 'none';
}

export interface ChartPoint {
  year: string;
  cocaCola: number;
  pepsi: number;
}

export const GROWTH_SERIES_2024_2026: ChartPoint[] = [
  { year: '2024', cocaCola: 64, pepsi: 58 },
  { year: '2025', cocaCola: 79, pepsi: 75 },
  { year: '2026', cocaCola: 92, pepsi: 89 },
];

export function mapValueToSvgY(
  value: number,
  minValue: number,
  maxValue: number,
  topY: number,
  bottomY: number
): number {
  if (maxValue <= minValue) {
    return bottomY;
  }
  const ratio = Math.max(0, Math.min(1, (value - minValue) / (maxValue - minValue)));
  return Number((bottomY - ratio * (bottomY - topY)).toFixed(2));
}
