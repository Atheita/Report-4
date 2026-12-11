import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { SAR_SLIDES } from './data/sarSlides';
import { SarSlideCanvas } from './components/SarSlideCanvas';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { exportSarDeckToPptx } from './utils/pptxExport';
import {
  SECTION_LINKS,
  TOTAL_SLIDES,
  clampSlideIndex,
  getActiveSectionId,
  getNextSlideIndex,
  getPrevSlideIndex,
  getProgressPercent,
  resolveSlideKeyAction,
} from './utils/presentationState';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const currentSlide = SAR_SLIDES[currentIndex];
  const activeSectionId = getActiveSectionId(currentIndex);
  const progressPercent = getProgressPercent(currentIndex);

  const goToSlide = useCallback((idx: number) => {
    setCurrentIndex(clampSlideIndex(idx));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => getNextSlideIndex(prev));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => getPrevSlideIndex(prev));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      const action = resolveSlideKeyAction(event.key, {
        isPresenting,
        isOverviewOpen,
      });

      if (action.type === 'none') return;

      if (action.type === 'exit-presentation') {
        event.preventDefault();
        setIsOverviewOpen(false);
        setIsPresenting(false);
      } else if (action.type === 'next') {
        event.preventDefault();
        goNext();
      } else if (action.type === 'prev') {
        event.preventDefault();
        goPrev();
      } else if (action.type === 'first') {
        event.preventDefault();
        goToSlide(0);
      } else if (action.type === 'last') {
        event.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSlide, isOverviewOpen, isPresenting]);

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await exportSarDeckToPptx();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF2F7] text-slate-900">
      {/* Top 3-zone Presentation Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="font-display text-sm sm:text-base font-bold text-[#1B498A] tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            Report 4 · SAR Clutter
          </button>

          {/* Zone 2: Section Jump Links */}
          <nav
            aria-label="Navigasi bagian materi"
            className="hidden md:flex items-center gap-1.5"
          >
            {SECTION_LINKS.map((sec) => {
              const isCurrent = sec.id === activeSectionId;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => goToSlide(sec.targetIndex)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#1B498A] text-white'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Daftar Slide</span>
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => setIsPresenting(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B498A] hover:bg-[#153A6E] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 shadow-xs transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Mode Presentasi</span>
          </button>
        </div>
      </header>

      {/* Main Presentation Stage */}
      <main className="flex-1 flex flex-col items-center justify-center px-3 py-4 sm:px-6 sm:py-5">
        <div className="w-full max-w-[1040px]">
          <SarSlideCanvas slide={currentSlide} />
        </div>

        {/* Bottom Deck Controls & Slide Strip */}
        <section
          aria-label="Kontrol navigasi slide"
          className="w-full max-w-[1040px] mt-3.5 bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 sm:px-5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Prev / Next + Counter */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                aria-label="Slide sebelumnya"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Sebelumnya</span>
              </button>

              <div
                aria-live="polite"
                className="px-2.5 text-xs sm:text-sm font-semibold text-slate-800 tabular-nums whitespace-nowrap"
              >
                Slide {currentSlide.slideNumber} / {TOTAL_SLIDES}
              </div>

              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex === TOTAL_SLIDES - 1}
                aria-label="Slide berikutnya"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* 1..13 Numbered Slide Strip */}
            <div
              role="group"
              aria-label="Lompat ke nomor slide"
              className="hidden lg:flex items-center gap-1"
            >
              {SAR_SLIDES.map((s, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={s.slideNumber}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Slide ${s.slideNumber}: ${s.title}`}
                    aria-pressed={active}
                    className={`w-7 h-7 rounded text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1B498A] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {s.slideNumber}
                  </button>
                );
              })}
            </div>

            {/* Mobile Overview + PPTX Export */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsOverviewOpen(true)}
                aria-label="Buka daftar semua slide"
                className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Daftar</span>
              </button>

              <button
                type="button"
                onClick={handleExport}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 whitespace-nowrap disabled:opacity-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isExporting ? 'Menyiapkan...' : 'Unduh PPTX'}</span>
              </button>
            </div>
          </div>

          {/* Slim Slide Progress Bar */}
          <div className="mt-2 h-1 w-full rounded bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-[#1B498A] transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </section>
      </main>

      {/* Slide Overview Modal */}
      <SlideOverviewModal
        isOpen={isOverviewOpen}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />

      {/* Fullscreen Presentation Overlay */}
      {isPresenting && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mode presentasi layar penuh"
          className="fixed inset-0 z-50 bg-[#0B1220] flex flex-col items-center justify-center p-3 sm:p-6"
        >
          <div className="w-full flex-1 min-h-0 flex items-center justify-center">
            <SarSlideCanvas slide={currentSlide} fullscreen />
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-900/95 border border-slate-700 px-4 py-2 text-slate-100">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              aria-label="Slide sebelumnya"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-xs font-bold tabular-nums px-2 text-blue-200">
              {currentSlide.slideNumber} / {TOTAL_SLIDES}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === TOTAL_SLIDES - 1}
              aria-label="Slide berikutnya"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-slate-700" />

            <button
              type="button"
              onClick={() => setIsPresenting(false)}
              aria-label="Keluar dari mode presentasi"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Keluar (Esc)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
