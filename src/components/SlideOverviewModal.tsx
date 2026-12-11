import React from 'react';
import { X } from 'lucide-react';
import { SAR_SLIDES, runsToPlainText } from '../data/sarSlides';

interface SlideOverviewModalProps {
  isOpen: boolean;
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  isOpen,
  currentIndex,
  onSelectSlide,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[86vh] bg-white rounded-xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2
              id="overview-dialog-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              Daftar Seluruh Slide (13 Slide)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Pilih slide untuk melompat langsung ke materi yang dituju.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar slide"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SAR_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            const previewText =
              slide.subtitle ??
              (slide.agendaItems
                ? slide.agendaItems.slice(0, 3).join(' • ')
                : slide.paragraphs?.[0]
                  ? runsToPlainText(slide.paragraphs[0])
                  : slide.leadIn ?? '');

            return (
              <button
                key={slide.slideNumber}
                type="button"
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                className={`text-left rounded-lg border transition-all overflow-hidden flex flex-col cursor-pointer ${
                  isActive
                    ? 'border-[#1B498A] ring-2 ring-[#1B498A]/25 bg-blue-50/40'
                    : 'border-slate-200 bg-white hover:border-slate-400 hover:shadow-sm'
                }`}
              >
                <div className="bg-[#1B498A] text-white px-3.5 py-2 flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold truncate">
                    {slide.title}
                  </span>
                  <span className="tabular-nums text-[11px] font-semibold bg-white/15 px-1.5 py-0.5 rounded shrink-0">
                    {slide.slideNumber}
                  </span>
                </div>
                <div className="p-3.5 flex-1">
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {previewText}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
