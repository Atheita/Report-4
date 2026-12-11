export interface TextRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  superscript?: boolean;
}

export type DiagramId =
  | 'radar-clutter'
  | 'noise-vs-clutter'
  | 'clutter-types'
  | 'texture-comparison'
  | 'signal-levels'
  | 'brief-flowchart'
  | 'paper-logic'
  | 'simulation-threshold'
  | 'summary-checklist';

export type SlideLayoutKind =
  | 'cover'
  | 'agenda'
  | 'content-diagram'
  | 'references'
  | 'closing';

export interface SarSlide {
  slideNumber: number;
  kind: SlideLayoutKind;
  title: string;
  subtitle?: string;
  author?: string;
  affiliationLines?: string[];
  date?: string;
  agendaItems?: string[];
  paragraphs?: TextRun[][];
  diagram?: DiagramId;
  leadIn?: string;
  bullets?: TextRun[][];
}

export const BEAMER_FOOTER = {
  left: 'Ahkram Fatih Dehirtan (Telkom University)',
  center: 'Report 4: Clutter dalam SAR',
  date: 'Desember 2026',
} as const;

export const SAR_SLIDES: readonly SarSlide[] = [
  {
    slideNumber: 1,
    kind: 'cover',
    title: 'Report 4: Memahami Clutter dalam SAR',
    subtitle: 'Landasan Teori Clutter dan Relevansinya dalam Pemilihan Waveform SAR',
    author: 'Ahkram Fatih Dehirtan',
    affiliationLines: [
      'S1 Teknik Telekomunikasi International Class',
      'Telkom University',
    ],
    date: 'Desember 2026',
  },
  {
    slideNumber: 2,
    kind: 'agenda',
    title: 'Agenda Pembahasan',
    agendaItems: [
      'Apa itu Clutter?',
      'Perbedaan Clutter dan Noise',
      'Jenis-jenis Clutter',
      'Sifat Clutter: Homogen vs Heterogen',
      'Cara Mengukur Tingkat Clutter',
      'Relevansi Clutter dalam Brief',
      'Hubungan dengan Judul Paper',
      'Catatan Kritis dan Kesimpulan',
    ],
  },
  {
    slideNumber: 3,
    kind: 'content-diagram',
    title: 'Apa itu Clutter?',
    diagram: 'radar-clutter',
    paragraphs: [
      [
        { text: 'Clutter adalah pantulan radar dari objek atau area yang ' },
        { text: 'bukan sasaran pengamatan', bold: true },
        { text: ', sehingga berpotensi menyamarkan target utama.' },
      ],
      [
        {
          text: 'Sebagai contoh, saat radar mencari kapal, pantulan dari ombak adalah clutter; saat memetakan kota, pantulan dari atap rumah dan pohon adalah clutter. Intinya, clutter bertindak sebagai “gangguan latar belakang” yang membuat target sulit terlihat jelas.',
        },
      ],
    ],
  },
  {
    slideNumber: 4,
    kind: 'content-diagram',
    title: 'Clutter vs. Noise',
    diagram: 'noise-vs-clutter',
    paragraphs: [
      [
        {
          text: 'Clutter dan noise sering tertukar, padahal keduanya sangat berbeda. Noise adalah gangguan internal alat yang selalu ada, ibarat dengung kipas angin di ruangan yang tidak pernah mati. Sebaliknya, clutter berasal dari pantulan sinyal radar itu sendiri ke lingkungan dan hanya muncul saat radar memancar, ibarat suara orang mengobrol di kafe yang mengganggu saat kita mencoba mendengar teman bicara.',
        },
      ],
    ],
  },
  {
    slideNumber: 5,
    kind: 'content-diagram',
    title: 'Jenis-jenis Clutter',
    diagram: 'clutter-types',
    paragraphs: [
      [
        { text: 'Berdasarkan asalnya, clutter dibagi menjadi tiga jenis utama. Pertama, clutter permukaan (' },
        { text: 'surface', italic: true },
        { text: ') seperti pantulan dari tanah atau ombak laut. Kedua, clutter volume yang berasal dari sesuatu yang mengisi ruang, seperti hujan lebat atau kanopi hutan. Ketiga, clutter titik (' },
        { text: 'discrete', italic: true },
        { text: ') yang merupakan pantulan dari objek tunggal yang menonjol, seperti menara listrik di tengah sawah.' },
      ],
    ],
  },
  {
    slideNumber: 6,
    kind: 'content-diagram',
    title: 'Sifat Clutter: Homogen vs Heterogen',
    diagram: 'texture-comparison',
    paragraphs: [
      [
        {
          text: 'Karena bersifat acak, clutter memiliki dua sifat utama. Clutter homogen memiliki pantulan yang relatif seragam, seperti laut tenang, sehingga latar belakang citra SAR terlihat rata. Sebaliknya, clutter heterogen sangat bervariasi, seperti di hutan lebat atau kota padat, yang menghasilkan “bintik-bintik terang” acak (',
        },
        { text: 'spiky clutter', italic: true },
        {
          text: '). Clutter heterogen ini lebih “jahat” karena pantulan tiba-tiba yang kuat sangat berpotensi menutupi target kecil.',
        },
      ],
    ],
  },
  {
    slideNumber: 7,
    kind: 'content-diagram',
    title: 'Cara Mengukur Tingkat Clutter',
    diagram: 'signal-levels',
    paragraphs: [
      [
        { text: 'Karena nilainya acak, tingkat keparahan clutter diukur melalui perbandingan kekuatan sinyal. Kita menggunakan σ' },
        { text: '0', superscript: true },
        { text: ' (Sigma Nought) untuk kekuatan pantulan per satuan luas, SCR (' },
        { text: 'Signal-to-Clutter Ratio', italic: true },
        { text: ') untuk membandingkan target dengan clutter, dan CNR (' },
        { text: 'Clutter-to-Noise Ratio', italic: true },
        { text: ') untuk membandingkan clutter dengan noise internal. Jika CNR besar dan SCR rendah, artinya sistem sedang “berperang” melawan clutter, bukan noise.' },
      ],
    ],
  },
  {
    slideNumber: 8,
    kind: 'content-diagram',
    title: 'Relevansi Clutter dalam Brief',
    diagram: 'brief-flowchart',
    paragraphs: [
      [
        {
          text: 'Dalam brief penelitian, tingkat clutter bukan sekadar gangguan, melainkan menjadi variabel dasar pengambilan keputusan. Logikanya sederhana: pada clutter rendah, kita bisa menggunakan LFM karena lebih simpel dan efisien. Namun, pada clutter tinggi, sistem harus beralih ke NLFM yang lebih canggih dalam menekan gangguan ',
        },
        { text: 'sidelobe', italic: true },
        {
          text: '. Tanpa memahami clutter, strategi pemilihan waveform ini tidak akan memiliki dasar yang kuat.',
        },
      ],
    ],
  },
  {
    slideNumber: 9,
    kind: 'content-diagram',
    title: 'Hubungan dengan Judul Paper',
    diagram: 'paper-logic',
    paragraphs: [
      [
        { text: 'Judul penelitian kita memiliki alur logika yang sangat jelas. “Clutter-Level-Based” berperan sebagai ' },
        { text: 'input', italic: true },
        { text: ' atau kondisi lingkungan. “Selection of LFM and NLFM” adalah keputusan yang diambil sistem berdasarkan input tersebut. Akhirnya, “Improved SAR Image Contrast” adalah ' },
        { text: 'output', italic: true },
        { text: ' yang ingin dicapai, yaitu citra SAR yang lebih jelas dan target yang lebih mudah dibedakan dari latar belakangnya.' },
      ],
    ],
  },
  {
    slideNumber: 10,
    kind: 'content-diagram',
    title: 'Catatan Kritis untuk Simulasi',
    diagram: 'simulation-threshold',
    paragraphs: [
      [
        {
          text: 'Saat ini, brief belum menetapkan batasan angka pasti untuk kategori clutter rendah, sedang, atau tinggi. Pertanyaannya adalah, berapa nilai SCR yang disebut rendah? Berapa CNR yang disebut tinggi?',
        },
      ],
      [
        { text: 'Inilah yang menjadi ruang eksplorasi kita. Penentuan batas ambang (' },
        { text: 'threshold', italic: true },
        { text: ') numerik ini akan menjadi bagian penting dari validasi dan pencarian jawaban pada tahap simulasi MATLAB selanjutnya.' },
      ],
    ],
  },
  {
    slideNumber: 11,
    kind: 'content-diagram',
    title: 'Kesimpulan',
    diagram: 'summary-checklist',
    paragraphs: [
      [
        {
          text: 'Sebagai penutup, clutter adalah pantulan lingkungan yang mengganggu, berbeda dengan noise internal alat. Clutter bisa bersifat homogen atau heterogen, dan tingkat keparahannya diukur menggunakan σ',
        },
        { text: '0', superscript: true },
        {
          text: ', SCR, dan CNR. Pemahaman mendalam tentang metrik ini menjadi fondasi wajib untuk strategi seleksi adaptif waveform, yang pada akhirnya bertujuan meningkatkan kontras citra SAR secara signifikan.',
        },
      ],
    ],
  },
  {
    slideNumber: 12,
    kind: 'references',
    title: 'Referensi yang Akan Dicari',
    leadIn: 'Untuk melengkapi landasan teori ini, akan dicari 2–3 jurnal ilmiah dengan kata kunci:',
    bullets: [
      [{ text: '“SAR clutter statistical modeling K-distribution”', italic: true }],
      [{ text: '“Impact of clutter on SAR image contrast and PSLR”', italic: true }],
      [{ text: '“Cognitive radar waveform selection based on environment”', italic: true }],
    ],
  },
  {
    slideNumber: 13,
    kind: 'closing',
    title: 'Terima Kasih',
    subtitle: 'Ada Pertanyaan?',
    author: 'Ahkram Fatih Dehirtan',
    affiliationLines: [
      'S1 Teknik Telekomunikasi International Class',
      'Telkom University',
    ],
  },
];

export function runsToPlainText(runs: readonly TextRun[]): string {
  return runs
    .map((run) => (run.superscript && run.text === '0' ? '⁰' : run.text))
    .join('');
}
