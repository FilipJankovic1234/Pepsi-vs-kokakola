import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOTAL_SLIDES,
  clampSlideIndex,
  getSlideState,
  stepSlide,
  mapKeyToAction,
  mapValueToSvgY,
  GROWTH_SERIES_2024_2026,
} from './deck';

test('deck enforces exact 10 slide boundaries', () => {
  assert.equal(TOTAL_SLIDES, 10);
  assert.equal(clampSlideIndex(-4), 0);
  assert.equal(clampSlideIndex(0), 0);
  assert.equal(clampSlideIndex(9), 9);
  assert.equal(clampSlideIndex(15), 9);
});

test('getSlideState computes counter, progress, and button availability', () => {
  const first = getSlideState(0);
  assert.equal(first.counterLabel, '1 / 10');
  assert.equal(first.canGoPrev, false);
  assert.equal(first.canGoNext, true);
  assert.equal(first.progressPercent, 10);

  const last = getSlideState(9);
  assert.equal(last.counterLabel, '10 / 10');
  assert.equal(last.canGoPrev, true);
  assert.equal(last.canGoNext, false);
  assert.equal(last.progressPercent, 100);
});

test('stepSlide moves forward and backward without overflowing bounds', () => {
  assert.equal(stepSlide(0, 'prev'), 0);
  assert.equal(stepSlide(0, 'next'), 1);
  assert.equal(stepSlide(9, 'next'), 9);
  assert.equal(stepSlide(9, 'prev'), 8);
});

test('mapKeyToAction supports projector keyboard shortcuts', () => {
  assert.equal(mapKeyToAction('ArrowRight'), 'next');
  assert.equal(mapKeyToAction('PageDown'), 'next');
  assert.equal(mapKeyToAction(' ', 'Space'), 'next');
  assert.equal(mapKeyToAction('ArrowLeft'), 'prev');
  assert.equal(mapKeyToAction('PageUp'), 'prev');
  assert.equal(mapKeyToAction('f'), 'fullscreen');
  assert.equal(mapKeyToAction('F'), 'fullscreen');
  assert.equal(mapKeyToAction('Enter'), 'none');
});

test('mapValueToSvgY maps 0-100 growth values accurately into SVG coordinates', () => {
  assert.equal(mapValueToSvgY(0, 0, 100, 20, 180), 180);
  assert.equal(mapValueToSvgY(100, 0, 100, 20, 180), 20);
  assert.equal(mapValueToSvgY(50, 0, 100, 20, 180), 100);
  assert.equal(GROWTH_SERIES_2024_2026.length, 3);
});
