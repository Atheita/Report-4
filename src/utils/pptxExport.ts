import PptxGenJS from 'pptxgenjs';
import { BEAMER_FOOTER, SAR_SLIDES, TextRun, runsToPlainText } from '../data/sarSlides';
import { TOTAL_SLIDES } from './presentationState';

const BEAMER_BLUE = '1B498A';
const BEAMER_DARK = '0F2C59';
const BEAMER_MID = '163D78';
const SLATE_INK = '1E293B';
const MUTED_INK = '475569';

function toPptxTextProps(runs: readonly TextRun[]) {
  return runs.map((run) => ({
    text: run.text,
    options: {
      bold: Boolean(run.bold),
      italic: Boolean(run.italic),
      superscript: Boolean(run.superscript),
      color: run.bold ? '0F172A' : SLATE_INK,
    },
  }));
}

function addBeamerFooter(slide: PptxGenJS.Slide, slideNumber: number) {
  const y = 7.12;
  const h = 0.38;

  slide.addShape('rect', { x: 0, y, w: 4.45, h, fill: { color: BEAMER_DARK } });
  slide.addShape('rect', { x: 4.45, y, w: 4.45, h, fill: { color: BEAMER_MID } });
  slide.addShape('rect', { x: 8.9, y, w: 4.433, h, fill: { color: BEAMER_BLUE } });

  slide.addText(BEAMER_FOOTER.left, {
    x: 0.12,
    y,
    w: 4.2,
    h,
    fontSize: 9.5,
    color: 'DBEAFE',
    align: 'center',
    valign: 'middle',
    fontFace: 'Calibri',
  });

  slide.addText(BEAMER_FOOTER.center, {
    x: 4.55,
    y,
    w: 4.25,
    h,
    fontSize: 9.5,
    color: 'FFFFFF',
    align: 'center',
    valign: 'middle',
    fontFace: 'Calibri',
  });

  slide.addText(`${BEAMER_FOOTER.date}     ${slideNumber} / ${TOTAL_SLIDES}`, {
    x: 9.0,
    y,
    w: 4.2,
    h,
    fontSize: 9.5,
    bold: true,
    color: 'FFFFFF',
    align: 'center',
    valign: 'middle',
    fontFace: 'Calibri',
  });
}

export async function exportSarDeckToPptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.title = 'Report 4: Memahami Clutter dalam SAR';
  pptx.author = 'Ahkram Fatih Dehirtan';
  pptx.subject = 'Landasan Teori Clutter dan Relevansinya dalam Pemilihan Waveform SAR';

  for (const s of SAR_SLIDES) {
    const slide = pptx.addSlide();
    slide.background = { color: 'FFFFFF' };

    if (s.kind === 'cover') {
      slide.addShape('roundRect', {
        x: 1.4,
        y: 1.25,
        w: 10.53,
        h: 2.05,
        fill: { color: BEAMER_BLUE },
        rectRadius: 0.08,
      });
      slide.addText(s.title, {
        x: 1.7,
        y: 1.48,
        w: 9.93,
        h: 0.72,
        fontSize: 28,
        bold: true,
        color: 'FFFFFF',
        align: 'center',
        fontFace: 'Calibri',
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 1.8,
          y: 2.28,
          w: 9.73,
          h: 0.75,
          fontSize: 16,
          color: 'DBEAFE',
          align: 'center',
          fontFace: 'Calibri',
        });
      }
      slide.addText(s.author ?? '', {
        x: 1.5,
        y: 3.9,
        w: 10.33,
        h: 0.45,
        fontSize: 18,
        bold: true,
        color: '0F172A',
        align: 'center',
      });
      slide.addText((s.affiliationLines ?? []).join('\n'), {
        x: 1.5,
        y: 4.42,
        w: 10.33,
        h: 0.8,
        fontSize: 14,
        color: MUTED_INK,
        align: 'center',
      });
      slide.addText(s.date ?? '', {
        x: 1.5,
        y: 5.55,
        w: 10.33,
        h: 0.4,
        fontSize: 14,
        color: SLATE_INK,
        align: 'center',
      });
      addBeamerFooter(slide, s.slideNumber);
      continue;
    }

    if (s.kind === 'closing') {
      slide.addShape('roundRect', {
        x: 2.4,
        y: 1.45,
        w: 8.53,
        h: 2.0,
        fill: { color: BEAMER_BLUE },
        rectRadius: 0.08,
      });
      slide.addText(s.title, {
        x: 2.6,
        y: 1.78,
        w: 8.13,
        h: 0.72,
        fontSize: 32,
        bold: true,
        color: 'FFFFFF',
        align: 'center',
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 2.6,
          y: 2.55,
          w: 8.13,
          h: 0.55,
          fontSize: 18,
          color: 'DBEAFE',
          align: 'center',
        });
      }
      slide.addText(s.author ?? '', {
        x: 1.5,
        y: 4.05,
        w: 10.33,
        h: 0.45,
        fontSize: 18,
        bold: true,
        color: '0F172A',
        align: 'center',
      });
      slide.addText((s.affiliationLines ?? []).join('\n'), {
        x: 1.5,
        y: 4.55,
        w: 10.33,
        h: 0.8,
        fontSize: 14,
        color: MUTED_INK,
        align: 'center',
      });
      addBeamerFooter(slide, s.slideNumber);
      continue;
    }

    // Standard Beamer Top Header Bar
    slide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.92, fill: { color: BEAMER_BLUE } });
    slide.addText(s.title, {
      x: 0.6,
      y: 0.14,
      w: 12.1,
      h: 0.65,
      fontSize: 22,
      bold: true,
      color: 'FFFFFF',
      valign: 'middle',
      fontFace: 'Calibri',
    });

    if (s.kind === 'agenda' && s.agendaItems) {
      const agendaText = s.agendaItems.map((item, i) => `${i + 1}.  ${item}`).join('\n');
      slide.addText(agendaText, {
        x: 1.4,
        y: 1.45,
        w: 10.5,
        h: 4.9,
        fontSize: 18,
        color: SLATE_INK,
        lineSpacingMultiple: 1.45,
      });
    } else if (s.kind === 'references') {
      slide.addText(s.leadIn ?? '', {
        x: 0.9,
        y: 1.7,
        w: 11.5,
        h: 0.6,
        fontSize: 17,
        color: SLATE_INK,
      });
      const bulletLines = (s.bullets ?? []).map((runs, i) => `${i + 1}.  ${runsToPlainText(runs)}`).join('\n');
      slide.addText(bulletLines, {
        x: 1.15,
        y: 2.5,
        w: 11.0,
        h: 2.8,
        fontSize: 16.5,
        italic: true,
        color: SLATE_INK,
        lineSpacingMultiple: 1.55,
      });
    } else if (s.paragraphs) {
      let yCursor = 1.2;
      for (const runs of s.paragraphs) {
        const plainLen = runsToPlainText(runs).length;
        const estHeight = plainLen > 260 ? 1.55 : plainLen > 140 ? 1.15 : 0.78;
        slide.addText(toPptxTextProps(runs), {
          x: 0.65,
          y: yCursor,
          w: 12.03,
          h: estHeight,
          fontSize: 15,
          valign: 'top',
          lineSpacingMultiple: 1.25,
          fontFace: 'Calibri',
        });
        yCursor += estHeight + 0.14;
      }
    }

    addBeamerFooter(slide, s.slideNumber);
  }

  await pptx.writeFile({ fileName: 'Report_4_Memahami_Clutter_dalam_SAR.pptx' });
}
