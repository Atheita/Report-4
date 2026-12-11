import test from 'node:test';
import assert from 'node:assert/strict';
import { SAR_SLIDES, runsToPlainText } from '../data/sarSlides';
import {
  TOTAL_SLIDES,
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  getProgressPercent,
  getActiveSectionId,
  resolveSlideKeyAction,
} from './presentationState';

test('deck contains all 13 verbatim slides from Report_4.pdf', () => {
  assert.equal(TOTAL_SLIDES, 13);
  assert.equal(SAR_SLIDES[0]?.title, 'Report 4: Memahami Clutter dalam SAR');
  assert.equal(SAR_SLIDES[1]?.title, 'Agenda Pembahasan');
  assert.equal(SAR_SLIDES[1]?.agendaItems?.length, 8);
  assert.equal(SAR_SLIDES[12]?.title, 'Terima Kasih');
  assert.equal(SAR_SLIDES[12]?.subtitle, 'Ada Pertanyaan?');
});

test('verbatim bold, italic, and Sigma Nought superscript formatting preserved', () => {
  const slide3 = SAR_SLIDES[2];
  assert.equal(slide3.paragraphs?.[0]?.[1]?.text, 'bukan sasaran pengamatan');
  assert.equal(slide3.paragraphs?.[0]?.[1]?.bold, true);

  const slide7Text = runsToPlainText(SAR_SLIDES[6]?.paragraphs?.[0] ?? []);
  assert.ok(slide7Text.includes('σ⁰ (Sigma Nought)'));
  assert.ok(slide7Text.includes('Signal-to-Clutter Ratio'));
  assert.ok(slide7Text.includes('Clutter-to-Noise Ratio'));

  const slide11Text = runsToPlainText(SAR_SLIDES[10]?.paragraphs?.[0] ?? []);
  assert.ok(slide11Text.includes('σ⁰, SCR, dan CNR'));
});

test('clamp, next, and previous index bounds behave cleanly', () => {
  assert.equal(clampSlideIndex(-4), 0);
  assert.equal(clampSlideIndex(99), 12);
  assert.equal(clampSlideIndex(NaN), 0);

  assert.equal(getPrevSlideIndex(0), 0);
  assert.equal(getPrevSlideIndex(5), 4);
  assert.equal(getNextSlideIndex(12), 12);
  assert.equal(getNextSlideIndex(5), 6);
});

test('progress percentage and active section track 13 slides', () => {
  assert.equal(getProgressPercent(0), 8);
  assert.equal(getProgressPercent(12), 100);
  assert.equal(getActiveSectionId(0), 'sampul');
  assert.equal(getActiveSectionId(1), 'sampul');
  assert.equal(getActiveSectionId(2), 'konsep');
  assert.equal(getActiveSectionId(5), 'konsep');
  assert.equal(getActiveSectionId(6), 'metrik');
  assert.equal(getActiveSectionId(10), 'metrik');
  assert.equal(getActiveSectionId(11), 'penutup');
  assert.equal(getActiveSectionId(12), 'penutup');
});

test('keyboard action resolution respects modal and presentation states', () => {
  assert.deepEqual(
    resolveSlideKeyAction('ArrowRight', { isPresenting: false, isOverviewOpen: false }),
    { type: 'next' }
  );
  assert.deepEqual(
    resolveSlideKeyAction(' ', { isPresenting: false, isOverviewOpen: false }),
    { type: 'none' }
  );
  assert.deepEqual(
    resolveSlideKeyAction(' ', { isPresenting: true, isOverviewOpen: false }),
    { type: 'next' }
  );
  assert.deepEqual(
    resolveSlideKeyAction('ArrowRight', { isPresenting: false, isOverviewOpen: true }),
    { type: 'none' }
  );
  assert.deepEqual(
    resolveSlideKeyAction('Escape', { isPresenting: true, isOverviewOpen: false }),
    { type: 'exit-presentation' }
  );
});
