import React from 'react';

export const SimulationThresholdVisual: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 350"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm"
        role="img"
        aria-label="Eksplorasi batas ambang numerik SCR dan CNR untuk tahap simulasi MATLAB"
      >
        <rect x="0" y="0" width="960" height="350" fill="#F8FAFC" />

        <text
          x="480"
          y="34"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="16.5"
          fontWeight="800"
          fill="#0F294A"
        >
          RUANG EKSPLORASI BATAS AMBANG (THRESHOLD) SIMULASI MATLAB
        </text>
        <text x="480" y="54" textAnchor="middle" fontSize="12" fill="#475569">
          Penentuan Nilai Numerik Pasti untuk Kategori Clutter Rendah, Sedang, dan Tinggi
        </text>

        {/* Spectrum Bar with unknown thresholds */}
        <g transform="translate(54, 86)">
          <rect x="0" y="28" width="276" height="58" rx="6" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.8" />
          <text x="138" y="53" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E40AF">
            Clutter Rendah
          </text>
          <text x="138" y="72" textAnchor="middle" fontSize="11" fill="#1D4ED8">
            Kandidat LFM
          </text>

          <rect x="288" y="28" width="276" height="58" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="426" y="53" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400E">
            Clutter Sedang
          </text>
          <text x="426" y="72" textAnchor="middle" fontSize="11" fill="#B45309">
            Zona Transisi
          </text>

          <rect x="576" y="28" width="276" height="58" rx="6" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.8" />
          <text x="714" y="53" textAnchor="middle" fontSize="14" fontWeight="800" fill="#991B1B">
            Clutter Tinggi
          </text>
          <text x="714" y="72" textAnchor="middle" fontSize="11" fill="#B91C1C">
            Kandidat NLFM
          </text>

          {/* Threshold Question Markers */}
          <g transform="translate(282, 0)">
            <line x1="0" y1="22" x2="0" y2="96" stroke="#0F294A" strokeWidth="2.5" strokeDasharray="5 3" />
            <rect x="-26" y="-8" width="52" height="26" rx="5" fill="#0F294A" />
            <text x="0" y="10" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FDE047">
              ? dB
            </text>
          </g>

          <g transform="translate(570, 0)">
            <line x1="0" y1="22" x2="0" y2="96" stroke="#0F294A" strokeWidth="2.5" strokeDasharray="5 3" />
            <rect x="-26" y="-8" width="52" height="26" rx="5" fill="#0F294A" />
            <text x="0" y="10" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FDE047">
              ? dB
            </text>
          </g>
        </g>

        {/* Two Question Cards + MATLAB Validation Box */}
        <g transform="translate(54, 206)">
          <rect x="0" y="0" width="268" height="84" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="14" y="14" width="28" height="28" rx="5" fill="#1D4ED8" />
          <text x="28" y="34" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">
            ?
          </text>
          <text x="54" y="28" fontSize="12.5" fontWeight="800" fill="#0F294A">
            Berapa nilai SCR rendah?
          </text>
          <text x="54" y="48" fontSize="11" fill="#475569">
            Batas numerik saat target mulai
          </text>
          <text x="54" y="64" fontSize="11" fill="#475569">
            tertutup gangguan clutter.
          </text>
        </g>

        <g transform="translate(346, 206)">
          <rect x="0" y="0" width="268" height="84" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="14" y="14" width="28" height="28" rx="5" fill="#B45309" />
          <text x="28" y="34" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">
            ?
          </text>
          <text x="54" y="28" fontSize="12.5" fontWeight="800" fill="#0F294A">
            Berapa nilai CNR tinggi?
          </text>
          <text x="54" y="48" fontSize="11" fill="#475569">
            Titik saat clutter dominan jauh
          </text>
          <text x="54" y="64" fontSize="11" fill="#475569">
            di atas noise internal sistem.
          </text>
        </g>

        <g transform="translate(638, 206)">
          <rect x="0" y="0" width="268" height="84" rx="6" fill="#0F294A" />
          <rect x="14" y="14" width="28" height="28" rx="5" fill="#10B981" />
          <path d="M 21 28 L 26 33 L 35 22" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="54" y="28" fontSize="12.5" fontWeight="800" fill="#FFFFFF">
            Simulasi MATLAB
          </text>
          <text x="54" y="48" fontSize="11" fill="#CBD5E1">
            Validasi empiris &amp; penentuan
          </text>
          <text x="54" y="64" fontSize="11" fill="#CBD5E1">
            ambang batas (threshold) pasti.
          </text>
        </g>

        {/* Bottom strip */}
        <rect x="54" y="306" width="852" height="30" rx="5" fill="#E2E8F0" />
        <text x="480" y="325" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E293B">
          Pertanyaan Terbuka Brief  →  Eksplorasi Batas Ambang (Threshold)  →  Validasi Tahap Simulasi MATLAB
        </text>
      </svg>
    </figure>
  );
};
