import React from 'react';
import { BEAMER_FOOTER, SarSlide, TextRun } from '../data/sarSlides';
import { TOTAL_SLIDES } from '../utils/presentationState';
import { SlideDiagramRouter } from './diagrams/SlideDiagramRouter';

interface SarSlideCanvasProps {
  slide: SarSlide;
  fullscreen?: boolean;
}

function renderRuns(runs: readonly TextRun[]) {
  return runs.map((run, idx) => {
    if (run.superscript) {
      return (
        <sup key={idx} className="text-[0.72em] font-semibold leading-none align-super">
          {run.text}
        </sup>
      );
    }
    if (run.bold && run.italic) {
      return (
        <strong key={idx} className="font-bold italic text-slate-950">
          {run.text}
        </strong>
      );
    }
    if (run.bold) {
      return (
        <strong key={idx} className="font-bold text-slate-950">
          {run.text}
        </strong>
      );
    }
    if (run.italic) {
      return (
        <em key={idx} className="italic">
          {run.text}
        </em>
      );
    }
    return <React.Fragment key={idx}>{run.text}</React.Fragment>;
  });
}

export const SarSlideCanvas: React.FC<SarSlideCanvasProps> = ({ slide, fullscreen = false }) => {
  const isCoverOrClosing = slide.kind === 'cover' || slide.kind === 'closing';

  return (
    <article
      aria-label={`Slide ${slide.slideNumber} dari ${TOTAL_SLIDES}: ${slide.title}`}
      data-testid="sar-slide-stage"
      data-slide-number={slide.slideNumber}
      className={`w-full bg-white text-slate-900 rounded-xl border border-slate-300/80 shadow-[0_18px_45px_-18px_rgba(15,23,42,0.22)] overflow-hidden flex flex-col justify-between ${
        fullscreen
          ? 'max-w-[1220px] md:aspect-[16/9]'
          : 'md:aspect-[16/9]'
      }`}
    >
      {/* COVER SLIDE (Slide 1) */}
      {slide.kind === 'cover' && (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 sm:px-14 text-center bg-gradient-to-b from-white to-slate-50">
          <div className="w-full max-w-3xl rounded-xl bg-[#1B498A] text-white px-7 py-7 sm:px-10 sm:py-9 shadow-md">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight tracking-tight">
              {slide.title}
            </h1>
            {slide.subtitle && (
              <p className="mt-3 text-sm sm:text-base lg:text-[17px] text-blue-100 leading-relaxed font-normal">
                {slide.subtitle}
              </p>
            )}
          </div>

          <div className="mt-8 sm:mt-10 space-y-1.5">
            <p className="font-display text-lg sm:text-xl font-semibold text-slate-900">
              {slide.author}
            </p>
            {slide.affiliationLines?.map((line, i) => (
              <p key={i} className="text-sm sm:text-[15px] text-slate-600">
                {line}
              </p>
            ))}
          </div>

          {slide.date && (
            <p className="mt-6 text-sm sm:text-[15px] font-medium text-slate-700">
              {slide.date}
            </p>
          )}
        </div>
      )}

      {/* CLOSING SLIDE (Slide 13) */}
      {slide.kind === 'closing' && (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 sm:px-14 text-center bg-gradient-to-b from-white to-slate-50">
          <div className="w-full max-w-xl rounded-xl bg-[#1B498A] text-white px-8 py-8 sm:py-10 shadow-md">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {slide.title}
            </h1>
            {slide.subtitle && (
              <p className="mt-2.5 text-lg sm:text-xl text-blue-100 font-medium">
                {slide.subtitle}
              </p>
            )}
          </div>

          <div className="mt-8 sm:mt-10 space-y-1.5">
            <p className="font-display text-lg sm:text-xl font-semibold text-slate-900">
              {slide.author}
            </p>
            {slide.affiliationLines?.map((line, i) => (
              <p key={i} className="text-sm sm:text-[15px] text-slate-600">
                {line}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* STANDARD BEAMER HEADER SLIDES (Slides 2 - 12) */}
      {!isCoverOrClosing && (
        <>
          <header className="bg-[#1B498A] px-5 py-3 sm:px-8 sm:py-3.5 shrink-0">
            <h1 className="font-display text-lg sm:text-2xl font-bold text-white tracking-tight">
              {slide.title}
            </h1>
          </header>

          {/* AGENDA (Slide 2) */}
          {slide.kind === 'agenda' && (
            <div className="flex-1 flex items-center px-6 py-6 sm:px-12 sm:py-8">
              <ol className="w-full max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
                {slide.agendaItems?.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3.5 text-base sm:text-lg text-slate-800"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#1B498A] text-white font-display text-sm font-bold shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="font-medium leading-snug">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* REFERENCES (Slide 12) */}
          {slide.kind === 'references' && (
            <div className="flex-1 flex flex-col justify-center px-6 py-8 sm:px-12">
              <div className="max-w-3xl mx-auto w-full space-y-6">
                <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                  {slide.leadIn}
                </p>
                <ul className="space-y-4">
                  {slide.bullets?.map((runs, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 text-base sm:text-lg text-slate-800 leading-relaxed"
                    >
                      <span className="inline-flex items-center justify-center w-6 h-6 mt-0.5 rounded bg-[#1B498A] text-white font-display text-xs font-bold shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{renderRuns(runs)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* CONTENT + DIAGRAM (Slides 3 - 11) */}
          {slide.kind === 'content-diagram' && (
            <div className="flex-1 min-h-0 flex flex-col px-5 pt-3.5 pb-3 sm:px-8 sm:pt-4 sm:pb-3.5 gap-3">
              <div className="space-y-2 shrink-0">
                {slide.paragraphs?.map((runs, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[13.5px] sm:text-[15px] lg:text-[15.5px] leading-[1.55] text-slate-800 text-pretty"
                  >
                    {renderRuns(runs)}
                  </p>
                ))}
              </div>

              {slide.diagram && (
                <div className="flex-1 min-h-0 flex items-center justify-center">
                  <div className="w-full h-full max-w-[820px] flex items-center justify-center">
                    <SlideDiagramRouter diagram={slide.diagram} />
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* BEAMER 3-SEGMENT FOOTER */}
      <footer className="grid grid-cols-1 sm:grid-cols-3 text-[11px] sm:text-xs font-medium shrink-0 border-t border-slate-200">
        <div className="bg-[#0F2C59] text-blue-100 px-3 py-1.5 sm:text-center truncate">
          {BEAMER_FOOTER.left}
        </div>
        <div className="bg-[#163D78] text-white px-3 py-1.5 sm:text-center truncate">
          {BEAMER_FOOTER.center}
        </div>
        <div className="bg-[#1B498A] text-blue-50 px-3 py-1.5 flex items-center justify-between sm:justify-center sm:gap-4">
          <span>{BEAMER_FOOTER.date}</span>
          <span className="tabular-nums font-bold text-white">
            {slide.slideNumber} / {TOTAL_SLIDES}
          </span>
        </div>
      </footer>
    </article>
  );
};
